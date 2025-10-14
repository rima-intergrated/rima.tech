import React, { useState } from 'react';
import './Team.css';

const teamMembers = [
  {
    name: 'Edwin Laisi',
    title: 'Chief Executive & Product Officer',
    bio: `Edwin Laisi is an accomplished Electronics and Telecommunications Engineer, holding a degree from the University of Malawi, The Polytechnic. He brings a wealth of experience from his tenure at Malawi Telecommunications Limited, where he served in multiple strategic and technical roles—including Core Network Engineer, Service and Strategy Engineer, and Transmission and Network Operations Center specialist, with additional responsibilities in the Power Department.

    Prior to transitioning into the tech entrepreneurship space, Edwin founded and led Dreamlight, a multimedia production and digital marketing brand. His multidisciplinary background reflects a strong blend of engineering expertise, strategic thinking, and creative innovation, positioning him to build impactful technology ventures across Africa and beyond.`,
    image: '/src/assets/cpo_profile.jpg',
  },
  {
    name: 'Jamilla Sulemani',
    title: 'Chief Finance Officer',
    bio: 'Expert in financial management and strategic planning for tech companies.',
    image: '/src/assets/cfo_profile.jpg',
  },
  {
    name: 'Billy Mangani',
    title: 'Chief Operations & Sales Officer',
    bio: 'Passionate about user experience, operations, and product strategy.',
    image: '/src/assets/coo_profile.jpg',
  },
  {
    name: 'Hallowed Kaunde',
    title: 'Chief Marketing Officer',
    bio: 'Hallowed Kaunde is a dynamic marketing leader with a sharp instinct for aligning user experience, operational excellence, and product strategy to drive sustainable growth. As Chief Marketing Officer, he brings a rare blend of creative vision and analytical rigor—crafting brand narratives that resonate deeply while ensuring every touchpoint delivers measurable impact.',
    image: '/src/assets/cmo_profile.jpg',
  },
];

const Team = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeMember, setActiveMember] = useState(null);

  const openModal = (member) => {
    setActiveMember(member);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setActiveMember(null);
  };

  return (
    <section className="team-section">
      <h2 className="team-title">Corporate Executive Leadership</h2>
      <div className="team-grid">
        {teamMembers.map((member, idx) => (
          <div className="team-card" key={idx} onClick={() => openModal(member)} style={{cursor: 'pointer'}}>
            <div className="team-photo-wrapper">
              <img src={member.image} alt={member.name} className="team-photo-square" />
              <div className="team-photo-overlay">
                <h3 className="team-overlay-name">{member.name}</h3>
                <p className="team-overlay-role">{member.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {modalOpen && activeMember && (
        <div className="team-modal-overlay" onClick={closeModal}>
          <div className="team-modal" onClick={e => e.stopPropagation()}>
            <button className="team-modal-close" onClick={closeModal}>&times;</button>
            <img src={activeMember.image} alt={activeMember.name} className="team-modal-photo" />
            <h3 className="team-modal-name">{activeMember.name}</h3>
            <p className="team-modal-role">{activeMember.title}</p>
            <p className="team-modal-bio">{activeMember.bio}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Team;
