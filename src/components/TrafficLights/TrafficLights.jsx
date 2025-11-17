import { useEffect, useState } from 'react';

export default function TrafficLight() {
  const [light, setLight] = useState('green');

  useEffect(() => {
    let timer;

    if (light === 'green') {
      timer = setTimeout(() => setLight('yellow'), 3000);
    } else if (light === 'yellow') {
      timer = setTimeout(() => setLight('red'), 500);
    } else if (light === 'red') {
      timer = setTimeout(() => setLight('green'), 4000);
    }

    return () => clearTimeout(timer);
  }, [light]);

  return (
    <>
      <div style={styles.container}>
        <div
          style={{
            ...styles.light,
            background: light === 'red' ? 'red' : 'grey',
          }}
        ></div>
        <div
          style={{
            ...styles.light,
            background: light === 'yellow' ? 'yellow' : 'grey',
          }}
        ></div>
        <div
          style={{
            ...styles.light,
            background: light === 'green' ? 'green' : 'grey',
          }}
        ></div>
      </div>

      <div
        style={{ ...styles.container, flexDirection: 'row', marginTop: '5px' }}
      >
        <div
          style={{
            ...styles.light,
            background: light === 'red' ? 'red' : 'grey',
          }}
        ></div>
        <div
          style={{
            ...styles.light,
            background: light === 'yellow' ? 'yellow' : 'grey',
          }}
        ></div>
        <div
          style={{
            ...styles.light,
            background: light === 'green' ? 'green' : 'grey',
          }}
        ></div>
      </div>
    </>
  );
}

const styles = {
  container: {
    width: '80px',
    padding: '20px',
    background: '#333',
    borderRadius: '10px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    alignItems: 'center',
  },
  light: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    transition: '0.3s',
  },
};
