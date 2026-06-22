import React from 'react';

export default function PersonCard({ person }) {
  return (
    <div style={styles.card}>
      <img src={person.imageUrl} alt={person.name} style={styles.img} />
      <div style={styles.info}>
        <span style={styles.tag}>{person.title}</span>
        <h2 style={styles.name}>{person.name}</h2>
        <p style={styles.desc}>{person.desc}</p>
        
        <div style={styles.videoWrapper}>
          <iframe 
            src={person.videoUrl} 
            title={person.name} 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            style={styles.iframe}
          ></iframe>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: 'rgba(30, 41, 59, 0.7)',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.05)',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
  },
  img: { width: '100%', height: '220px', objectFit: 'cover' },
  info: { padding: '20px' },
  tag: { background: 'rgba(168, 85, 247, 0.2)', color: '#c084fc', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' },
  name: { fontSize: '24px', margin: '15px 0 10px 0', color: '#fff' },
  desc: { color: '#94a3b8', fontSize: '15px', lineHeight: '1.6', marginBottom: '20px' },
  videoWrapper: { position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '8px' },
  iframe: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }
};
