import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Todo } from './components/Todo';
import { Navbar } from './components/Navbar';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<h1>Welcome to Home</h1>} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/timer" element={<h1>Timer Component</h1>} />
          <Route path="/about" element={<h1>About Us</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;