import './About.css';
import myPhoto from '../assets/remyadilee.jpg';

function About() {
  return (
    <div className="page-container about-page">
      <div className="about-content">
        <div className="about-text">
          <h2>About Me</h2>
          <p>Hello! I am an enthusiastic B.Tech CSE graduate passionate about creating beautiful and functional websites. I have a clear idea about the software development lifecycle and I'm passionate about writing code and developing high-quality software that meets the needs of my clients. My strong background in computer science, coupled with my commitment to using the best programming practices and tools available, makes me a valuable asset to any software development team.</p>
        </div>
        <div className="about-photo">
          <img src={myPhoto} alt="Remya Dilee" className="profile-photo" />
        </div>
      </div>
    </div>
  );
}

export default About; 