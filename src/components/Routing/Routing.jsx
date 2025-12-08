import { useNavigate } from 'react-router-dom';

export default function Routing() {
  const navigate = useNavigate();

  return (
    <>
      <h1>Welcome to Routing Component</h1>
      <button onClick={() => navigate('Japan')}> Japan </button>
      <br />
      <button onClick={() => navigate('India')}>India</button>
      <br />
      <button onClick={() => navigate('USA')}>USA </button>
    </>
  );
}
