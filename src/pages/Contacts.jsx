import { useNavigate } from 'react-router-dom';

function Contacts() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Контакты</h1>

      <p>Email: example@mail.com</p>
      <p>Телефон: +7 (900) 123-45-67</p>

      <p>
        <a href="https://vk.com" target="_blank">
          ВКонтакте
        </a>
      </p>

      <p>
        <a href="https://t.me" target="_blank">
          Telegram
        </a>
      </p>

      <button onClick={() => navigate('/')}>
        На главную
      </button>
    </div>
  );
}

export default Contacts;