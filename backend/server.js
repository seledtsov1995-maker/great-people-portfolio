const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const data = {
  ru: [
    {
      id: 1,
      name: "Леонардо да Винчи",
      title: "Эпоха Возрождения",
      desc: "Великий итальянский художник, учёный, изобретатель и анатом. Один из крупнейших представителей искусства Высокого Возрождения. Он опередил своё время, создав чертежи вертолёта, танка и парашюта. Его жизнь — это бесконечное стремление к познанию тайн Вселенной.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 2,
      name: "Альберт Эйнштейн",
      title: "Теоретическая физика",
      desc: "Один из основателей современной теоретической физики, лауреат Нобелевской премии. Разработчик теории относительности, которая в корне изменила понимание пространства и времени. Эйнштейн обладал потрясающим воображением и считал, что интуиция важнее сухих знаний.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 3,
      name: "Никола Тесла",
      title: "Инженерия и электротехника",
      desc: "Гениальный изобретатель, физик и инженер, опередивший свою эпоху. Создатель систем переменного тока, беспроводной передачи энергии и радиосвязи. Его эксперименты с молниями и высокочастотными токами до сих пор окутаны тайнами и вдохновляют инженеров по всему миру.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 4,
      name: "Мария Кюри",
      title: "Радиоактивность и химия",
      desc: "Первая женщина — лауреат Нобелевской премии и единственный учёный, получивший её в двух разных науках: физике и химии. Она открыла элементы радий и полоний, посвятив всю жизнь изучению радиоактивности. Её стойкость и преданность науке служат примером для миллионов.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 5,
      name: "Стив Джобс",
      title: "Технологии и дизайн",
      desc: "Американский предприниматель, пионер эры IT-технологий and сооснователь корпорации Apple. Он перевернул миры персональных компьютеров, анимации, музыки и мобильных телефонов. Джобс сочетал в себе строгий дизайн, простоту использования технологий и страсть к перфекционизму.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    }
  ],
  en: [
    {
      id: 1,
      name: "Leonardo da Vinci",
      title: "Renaissance Era",
      desc: "Great Italian polymath: painter, scientist, inventor, and anatomist. One of the greatest minds of the High Renaissance. He was ahead of his time, conceptualizing a helicopter, a tank, and a parachute. His life was an endless quest to uncover the secrets of the Universe.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 2,
      name: "Albert Einstein",
      title: "Theoretical Physics",
      desc: "One of the founders of modern theoretical physics, Nobel Prize laureate. Author of the theory of relativity, which fundamentally changed our understanding of space and time. Einstein possessed an incredible imagination and believed that intuition is more important than knowledge.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 3,
      name: "Nikola Tesla",
      title: "Engineering & Electricity",
      desc: "Genius inventor, physicist, and electrical engineer who was far ahead of his time. He designed alternating current (AC) systems, wireless power transmission, and radio. His experiments with lightning and high-frequency currents remain legendary and inspiring.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 4,
      name: "Marie Curie",
      title: "Radioactivity & Chemistry",
      desc: "The first woman to win a Nobel Prize and the only scientist to win it in two different sciences: Physics and Chemistry. She discovered radium and polonium, dedicating her life to radioactivity. Her persistence and dedication remain a premier example for researchers.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    },
    {
      id: 5,
      name: "Steve Jobs",
      title: "Technology & Design",
      desc: "American entrepreneur, industrial designer, and co-founder of Apple. He revolutionized the worlds of personal computers, animated movies, music, and phones. Jobs masterfully combined strict aesthetic design, simplicity of use, and a passion for absolute perfection.",
      videoUrl: "https://youtube.com",
      imageUrl: "https://unsplash.com"
    }
  ]
};

app.get('/api/people', (req, res) => {
  const lang = req.query.lang || 'ru';
  res.json(data[lang] || data.ru);
});

app.listen(PORT, () => console.log(`🚀 Сервер успешно запущен на порту ${PORT}`));
