/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameProvider } from './context/GameContext';
import GameManager from './GameManager';

export default function App() {
  return (
    <GameProvider>
      <GameManager />
    </GameProvider>
  );
}
