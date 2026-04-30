import { Link } from "react-router-dom";
import './Header.css';  // import CSS file

export default function Header() {
  return (
    <header className="header">
      <div className="logo">LEAD Technologies</div>
      <nav className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>
    </header>
  );
}