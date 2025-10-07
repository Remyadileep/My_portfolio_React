import './Home.css';

// Standard, professional IT-themed background image from Unsplash
const bgImage = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80';

function Home() {
  return (
    <div className="home-bg" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="home-overlay">
        <h1>Hii everybody, I'm <span className="highlight">Remya</span>...<br/>fullstack developer.</h1>
      </div>
    </div>
  );
}

export default Home; 