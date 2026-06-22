import React from 'react';
import { Globe, Search, Award, BookOpen, Layers } from 'lucide-react';

export default function Navbar({ lang, setLang, search, setSearch }) {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Award color="#a855f7" />
        <span>GreatMinds</span>
      </div>

      <div style={styles.menuButtons}>
        <button style={styles.menuBtn}><BookOpen size={18}/> {lang === 'ru' ? 'Галерея' : 'Gallery'}</button>
        <button style={styles.menuBtn}><Layers size={18}/> {lang === 'ru' ? 'Эпохи' : 'Eras'}</button>
      </div>

      <div style={styles.searchBox}>
        <Search size={18} style={styles.searchIcon} />
        <input 
          type="text" 
          placeholder={lang === 'ru' ? "Поиск великих..." : "Search giants..."} 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
      </div>

      <button onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')} style={styles.langBtn}>
        <Globe size={18} />
        <span>{lang.toUpperCase()}</span>
      </button>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    background: 'rgba(15, 23, 42, 0.8)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    gap: '15px'
  },
  logo: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '22px', fontWeight: 'bold' },
  menuButtons: { display: 'flex', gap: '15px' },
  menuBtn: { background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '15px' },
  searchBox: { position: 'relative', minWidth: '200px' },
  searchIcon: { position: 'absolute', left: '10px', top: '10px', color: '#64748b' },
  input: { padding: '8px 10px 8px 35px', borderRadius: '20px', border: '1px solid #334155', background: '#1e293b', color: '#fff', width: '100%' },
  langBtn: { display: 'flex', alignItems: 'center', gap: '8px', background: '#a855f7', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: '600' }
};
