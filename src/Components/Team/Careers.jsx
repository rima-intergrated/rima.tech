import React, { useState } from 'react';
import './Careers.css';

const vacancies = [
  {
    title: 'Software Engineer',
    location: 'Head Office, Lilongwe',
    description: 'Join our engineering team to build innovative solutions for education technology. You will work on scalable backend systems, collaborate with cross-functional teams, and deliver high-quality code.',
    requirements: [
      'Bachelor’s degree in Computer Science or related field',
      '3+ years experience in software development',
      'Proficiency in JavaScript/TypeScript and Node.js',
      'Experience with cloud platforms (AWS, Azure, GCP)',
      'Strong problem-solving skills'
    ],
    email: 'careers@yourdomain.com'
  },
  {
    title: 'UI/UX Designer',
    location: 'Head Office, Lilongwe',
    description: 'Design beautiful and intuitive interfaces for our web and mobile platforms. You will create wireframes, prototypes, and collaborate closely with developers and stakeholders.',
    requirements: [
      'Bachelor’s degree in Design or related field',
      '2+ years experience in UI/UX design',
      'Proficiency in Figma, Sketch, or Adobe XD',
      'Strong portfolio of design projects',
      'Excellent communication skills'
    ],
    email: 'careers@yourdomain.com'
  }
];

const Careers = () => (
  <section className="careers-section container">
    <h2 className="careers-title">Join Our Team</h2>
    <p className="careers-intro">We’re always looking for talented people to join us.<br/> Check out our current openings below:</p>
    <div className="vacancies-list">
      {vacancies.map((job, idx) => {
        const [showReqs, setShowReqs] = useState(false);
        return (
          <div className="vacancy-card" key={idx}>
            <h3 className="vacancy-title">{job.title}</h3>
            <span className="vacancy-location">{job.location}</span>
            <p className="vacancy-desc">{job.description}</p>
            <button className="vacancy-readmore" onClick={() => setShowReqs(!showReqs)}>
              {showReqs ? 'Hide Requirements' : 'Read More'}
            </button>
            {showReqs && (
              <ul className="vacancy-reqs">
                {job.requirements && job.requirements.map((req, rIdx) => (
                  <li key={rIdx} className="vacancy-req">{req}</li>
                ))}
              </ul>
            )}
            <a
              href={`mailto:${job.email}?subject=Application for ${encodeURIComponent(job.title)}`}
              className="vacancy-apply"
            >
              Apply Now
            </a>
          </div>
        );
      })}
    </div>
  </section>
);

export default Careers;
