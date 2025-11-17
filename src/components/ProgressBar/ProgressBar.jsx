import { useState, useEffect } from 'react';

function Bar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const intervalTime = 10;
    const step = 100 / (duration / intervalTime);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(interval);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ width: '100%', margin: '10px 0' }}>
      <div
        style={{
          height: '20px',
          width: '100%',
          background: 'pink',
          borderRadius: '10px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            background: 'red',
          }}
        />
      </div>
    </div>
  );
}

export default function ProgressBar() {
  const [bars, setBars] = useState([]);

  const addProgressBar = () => {
    setBars((prev) => [...prev, {}]);
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={addProgressBar}>Add</button>

      {bars.map((_, index) => (
        <Bar key={index} />
      ))}
    </div>
  );
}
