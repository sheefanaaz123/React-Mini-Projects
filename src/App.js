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
import Routing from './components/Routing/Routing';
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
            <Route path="/Routing" element={<Routing />} />
            <Route
              path="/Routing/Japan"
              element={
                <img
                  src="https://plus.unsplash.com/premium_photo-1661964177687-57387c2cbd14?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              }
            />
            <Route
              path="/Routing/India"
              element={
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              }
            />
            <Route
              path="/Routing/USA"
              element={
                <img
                  src="https://plus.unsplash.com/premium_photo-1681803531285-75db948035d3?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              }
            />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
