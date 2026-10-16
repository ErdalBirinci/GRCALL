import { GameStateManager, UnitState, BoardState } from './GameStateManager';

export class RedAI {
  private static getNeighborsCoords(coord: string): string[] {
    const [q, r, s] = coord.split(',').map(Number);
    const dirs = [
      [1, 0, -1], [1, -1, 0], [0, -1, 1], [-1, 0, 1], [-1, 1, 0], [0, 1, -1]
    ];
    return dirs.map(d => `${q + d[0]},${r + d[1]},${s + d[2]}`);
  }

  private static getReachableHexes(startCoord: string, range: number, board: BoardState): string[] {
    const reachable = new Set<string>();
    reachable.add(startCoord);
    
    let currentFringe = [startCoord];

    for (let k = 1; k <= range; k++) {
      const nextFringe: string[] = [];
      for (const hex of currentFringe) {
        const neighbors = this.getNeighborsCoords(hex);
        for (const n of neighbors) {
          if (!reachable.has(n) && !board[n]) {
            reachable.add(n);
            nextFringe.push(n);
          }
        }
      }
      currentFringe = nextFringe;
    }

    return Array.from(reachable);
  }

  private static evaluateHex(coord: string, board: BoardState): number {
    const [q, r, s] = coord.split(',').map(Number);
    let score = 0;

    // Highest weight: Move towards Endzone (higher r is better)
    score += r * 100;

    const neighbors = this.getNeighborsCoords(coord);
    for (const n of neighbors) {
      const target = board[n];
      if (target && target.team === 'Blue') {
        if (target.name === 'Network Engineer') {
          // Negative weight: Avoid Network Engineer barriers
          score -= 500;
        } else {
          // Medium weight: Attack weak Blue units (lower HP is better target)
          score += (1000 - target.hp);
        }
      }
    }

    return score;
  }

  public static async executeTurn(gameState: GameStateManager) {
    const state = gameState.getState();
    const board = state.boardState;
    
    const redUnits: { coord: string; unit: UnitState }[] = [];
    for (const coord in board) {
      if (board[coord] && board[coord]?.team === 'Red') {
        redUnits.push({ coord, unit: board[coord]! });
      }
    }

    for (const red of redUnits) {
      if (gameState.currentTurn !== 'Red') break;
      
      // Wait 500ms between actions
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Re-fetch board as it might have changed
      const currentBoard = gameState.getState().boardState;
      
      // Unit might have been killed somehow, but Red team doesn't have opportunity fire yet.
      // We still check if unit exists at coord
      let currentCoord = red.coord;
      let unit = currentBoard[currentCoord];
      
      if (!unit || unit.team !== 'Red') {
        // Find if it moved? No, this is one unit's turn, shouldn't have moved unless we moved it
        continue;
      }

      // Calculate best move
      const reachable = this.getReachableHexes(currentCoord, unit.movementRange, currentBoard);
      
      let bestHex = currentCoord;
      let maxScore = -Infinity;

      for (const hex of reachable) {
        const score = this.evaluateHex(hex, currentBoard);
        if (score > maxScore) {
          maxScore = score;
          bestHex = hex;
        }
      }

      if (bestHex !== currentCoord) {
        gameState.moveUnit(currentCoord, bestHex);
        currentCoord = bestHex;
      }

      // Refresh board state after potential movement
      const postMoveBoard = gameState.getState().boardState;

      // Check for adjacent Blue units to attack
      const neighbors = this.getNeighborsCoords(currentCoord);
      let bestTarget = null;
      let minHp = Infinity;

      for (const n of neighbors) {
        const target = postMoveBoard[n];
        if (target && target.team === 'Blue') {
          if (target.hp < minHp) {
            minHp = target.hp;
            bestTarget = n;
          }
        }
      }

      if (bestTarget) {
        gameState.resolveCombat(currentCoord, bestTarget);
      }
    }

    // Finished all Red actions
    gameState.nextTurn();
  }
}
