import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>404</h1>

      <p>Страница не найдена</p>

      <button onClick={() => navigate('/')}>
        На главную
      </button>
    </div>
  );
}

export default NotFound;