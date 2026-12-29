import { Link } from "react-router";
import './App.css'

function App() {

  return (
    <div class="main-container">
      <h2>Pokedex Counter App</h2>
      <p>Track what pokemon you have collected for those trying to complete a pokedex for the Pokemon TCG.</p>
      <Link to="/pokedex">Click here</Link>
    </div>
  )
}

export default App
