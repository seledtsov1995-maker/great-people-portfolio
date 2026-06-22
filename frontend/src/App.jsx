import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PersonCard from './components/PersonCard';

function App() {
  const [people, setPeople] = useState([]);
  const [lang, setLang] = useState('ru');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch(`http://localhost:5000/api/people?lang=${lang}`)
      .then(res => res.json())
      .then(data => setPeople(data))
      .catch(err => console.error("Ошибка сети бэкенда:", err));
  }, [lang]);

  const filteredPeople = people.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.appContainer}>
      <Navbar lang={lang} setLang={setLang} search={search} setSearch={setSearch} />
      
      <div style={styles.adBanner}>
        <span style={styles.adBadge}>Реклама</span>
        <a href="https://github.com" target="_blank" rel="noreferrer" style={styles.adLink}>
          Ищете крутого Fullstack разработчика в команду? Посмотрите мой GitHub профиль прямо сейчас!
        </a>
      </div>

      <main style={styles.mainGrid}>
        {filteredPeople.map(person => (
          <PersonCard key={person.id} person={person} />
        ))}
      </main>
    </div>
  );
}

const styles = {
  appContainer: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)', 
    color: '#f8fafc',
    fontFamily: 'system-ui, sans-serif',
    paddingBottom: '40px'
  },
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
    gap: '30px',
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  adBanner: {
    background: 'rgba(245, 158, 11, 0.15)',
    border: '1px solid #f59e0b',
    padding: '15px',
    textAlign: 'center',
    margin: '20px auto',
    maxWidth: '1200px',
    borderRadius: '12px',
    backdropFilter: 'blur(5px)'
  },
  adBadge: {
    background: '#f59e0b',
    color: '#000',
    padding: '2px 6px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 'bold',
    marginRight: '10px'
  },
  adLink: { color: '#fbbf24', textDecoration: 'none', fontWeight: '500' }
};

export default App;
