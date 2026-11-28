import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Главная страница</h1>

      <p>Добро пожаловать на наш сайт!</p>

      <button onClick={() => navigate('/about')}>
        Узнать о нас
      </button>

      <br /><br />

      <button onClick={() => navigate('/')}>
        На главную
      </button>
    </div>
  );
}

export default Home;