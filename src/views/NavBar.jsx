import { Link } from "react-router";
import "./NavBar.css"

export function NavBar () {
    return (
        <div className="nav-bar__container">
            <h2 className="nav-bar__title">Pokedex Tracker</h2>
            <div className="nav-links">
                <Link to="/sets">Sets</Link>
            </div>
        </div>
    )
}