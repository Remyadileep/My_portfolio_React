import './Skills.css';

const skills = [
  { name: 'Python', percent: 90 },
  { name: 'Software Testing', percent: 80 },
  { name: 'SQL', percent: 75 },
  { name: 'Java', percent: 65 },
];

function Skills() {
  return (
    <div className="page-container">
      <h2>SKILLS</h2>
      <div className="skills-list">
        {skills.map(skill => (
          <div key={skill.name} className="skill-item">
            <div className="skill-label">
              <span>{skill.name}</span>
              <span>{skill.percent}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress" style={{ width: `${skill.percent}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills; 