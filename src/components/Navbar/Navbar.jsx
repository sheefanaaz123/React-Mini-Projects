import { Link } from 'react-router-dom';
import './Navbar.css';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Accordion', path: '/accordion' },
  { label: 'Contact Form', path: '/contact-form' },
  { label: 'Holy Grail Layout', path: '/holy-grail-layout' },
  { label: 'Mortgage Calculator', path: '/calculator' },
  { label: 'Progress Bar', path: '/progress-bar' },
  { label: 'Stopwatch', path: '/stopwatch' },
  { label: 'Tabs', path: '/tabs' },
  { label: 'Tic Tac Toe', path: '/tic-tac-toe' },
  { label: 'Traffic Lights', path: '/traffic-lights' },
  { label: 'Routing', path: '/Routing' },
];

const Navbar = () => {
  return (
    <nav className="nav">
      <div className="nav-logo">MyProjects</div>

      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.path}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
