import { GameEngine } from './components/GameEngine';
import { scenarioData } from './data/scenarios';

export default function App() {
  return <GameEngine scenarioData={scenarioData} />;
}
