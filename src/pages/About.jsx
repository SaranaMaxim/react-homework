import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>О нас</h1>

      <p>
        Наша компания занимается разработкой современных
        решений и стремится предоставлять качественные услуги.
        Мы ценим каждого клиента, постоянно развиваемся
        и стараемся сделать нашу работу максимально удобной
        и эффективной.
      </p>

      <button onClick={() => navigate('/')}>
        На главную
      </button>
    </div>
  );
}

export default About;