import React, { useState, useEffect } from 'react';
import { MdCheck, MdDeleteForever } from 'react-icons/md';

export const Todo = () => {
  const [inputValue, setInputValue] = useState('');
  const [task, setTask] = useState([]);
  const [currentDate, setCurrentDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');

  const handleInputChange = (e) => setInputValue(e.target.value);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const value = inputValue.trim();
    if (!value) return;
    if (task.includes(value)) {
      setInputValue('');
      return;
    }
    setTask((prevTasks) => [...prevTasks, value]);
    setInputValue('');
  };

  useEffect(() => {
    const interval = setInterval(()=>{
      const now = new Date();
      setCurrentDate(now.toLocaleDateString());
      setCurrentTime(now.toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="todo-container">
      <header>
        <h1>My Todo List</h1>
        <h2>{`${currentDate} - ${currentTime}`}</h2>

        <h1>dd</h1>
      </header>

      <section className="form">
        <form onSubmit={handleFormSubmit}>
          <div>
            <input
              className="todo-input"
              value={inputValue}
              onChange={handleInputChange}
              autoComplete="off"
            />
          </div>
          <div>
            <button className="todo-button" type="submit">
              Add task
            </button>
          </div>
        </form>
      </section>

      <section className="task-list">
        <ul>
          {task.map((taskItem, index) => (
            <li key={index}>
              <span>{taskItem}</span>
              <div className="task-actions">
                <button>
                  <MdCheck />
                </button>
                <button>
                  <MdDeleteForever />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
};
