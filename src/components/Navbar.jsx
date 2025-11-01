import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/todo">Todo</Link></li>
        <li><Link to="/timer">Timer</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>
    </nav>
  );
};