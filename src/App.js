import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import StopWatch from './components/StopWatch/StopWatch';
import Accordion from './components/Accordion/Accordion';
import ContactForm from './components/ContactForm/ContactForm';
import HolyGrailLayout from './components/HolyGrailLayout/HolyGrailLayout';
import MortgageCalculator from './components/MortgageCalculator/MortgageCalculator';
import ProgressBar from './components/ProgressBar/ProgressBar';
import Tabs from './components/Tabs/Tabs';
import TicTacToe from './components/TicTacToe/TickTacToe';
import TrafficLights from './components/TrafficLights/TrafficLights';
import './App.css';

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <div className="app">
          <Routes>
            <Route path="/" element={<h1>Welcome to Home</h1>} />
            <Route path="/accordion" element={<Accordion />} />
            <Route path="/contact-form" element={<ContactForm />} />
            <Route path="/holy-grail-layout" element={<HolyGrailLayout />} />
            <Route path="/calculator" element={<MortgageCalculator />} />
            <Route path="/progress-bar" element={<ProgressBar />} />
            <Route path="/stopwatch" element={<StopWatch />} />
            <Route path="/tabs" element={<Tabs />} />
            <Route path="/tic-tac-toe" element={<TicTacToe />} />
            <Route path="/traffic-lights" element={<TrafficLights />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
