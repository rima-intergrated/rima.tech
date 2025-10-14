import React, { useState, useRef } from 'react';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import Team from '../../Components/Team/Team';
import Careers from '../../Components/Team/Careers';
import './TeamPage.css';

const TeamPage = () => {
  const [activeTab, setActiveTab] = useState('team');
  const teamRef = useRef(null);
  const careersRef = useRef(null);
  return (
    <div className="team-page-container">
      <section className="team-hero">
        <div className="team-hero-content">
          <h1 className="team-hero-title">Our Team</h1>
          <p className="team-hero-desc">Meet the passionate people driving our mission and discover opportunities to join us.</p>
        </div>
      </section>
      <div className="team-tabs">
        <button
          className={`team-tab-btn${activeTab === 'team' ? ' active' : ''}`}
          onClick={() => setActiveTab('team')}
        >
          Meet Our Team
        </button>
        <button
          className={`team-tab-btn${activeTab === 'careers' ? ' active' : ''}`}
          onClick={() => setActiveTab('careers')}
        >
          Join Our Team
        </button>
      </div>
      <SwitchTransition mode="out-in">
        <CSSTransition
          key={activeTab}
          timeout={350}
          classNames="fade"
          nodeRef={activeTab === 'team' ? teamRef : careersRef}
        >
          <div ref={activeTab === 'team' ? teamRef : careersRef}>
            {activeTab === 'team' ? <Team /> : <Careers />}
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
};

export default TeamPage;
