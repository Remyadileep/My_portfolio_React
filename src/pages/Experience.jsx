import './Experience.css';

function Experience() {
  return (
    <div className="page-container">
      <h2>EXPERIENCE</h2>
      <div className="experience-flex">
        <div className="experience-item">
          <h3>Techwingsys</h3>
          <p><strong>Role:</strong> Full stack developer Internship</p>
          <p>Duration: March 2024 - Dec 2024</p>
          <p>Python, ReactJs</p>
        </div>
        <div className="experience-item">
          <h3>Spectrum Softech Solutions</h3>
          <p><strong>Software Testing</strong></p>
          <p>Duration: June 2011 - August 2017</p>
          <p>Manual Testing</p>
        </div>
        <div className="experience-item">
          <h3>Sutherland Global</h3>
          <p><strong>Role:</strong> Process Associate</p>
          <p>Duration: September 2017 - Present</p>
          <p>Handled Amazon UK clients via email.</p>
        </div>
      </div>
    </div>
  );
}

export default Experience; 