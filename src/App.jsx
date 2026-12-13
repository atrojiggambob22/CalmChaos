import Calm_Chaos from './Calm_Chaos'
import './App.css'
import Peek from "./Peek";
import { Motion } from "./motion";

function App() {
  return (
  <Motion>
    <Peek />
    <Calm_Chaos/>
  </Motion>
  )
}

export default App
