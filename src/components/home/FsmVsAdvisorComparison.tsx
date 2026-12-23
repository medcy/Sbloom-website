import React from 'react';
import { Link } from 'react-router';
import { 
  Users2, 
  Handshake, 
  CheckCircle2, 
  ArrowRight, 
  Coins, 
  BookOpen, 
  Award, 
  Sparkles 
} from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';
import { PROVIDER_PORTAL_URL } from '../../data/contentData';
import './FsmVsAdvisorComparison.css';

export const FsmVsAdvisorComparison: React.FC = () => {
  return (
    <section className="fsm-adv-section" aria-label="In-Person Lead Generation Comparison">
      <div className="container">
        {/* Header */}
        <ScrollReveal delay={0}>
          <div className="fsm-adv-header">
            <div className="fsm-adv-eyebrow-wrap">
              <span className="fsm-adv-eyebrow-line" aria-hidden="true" />
              <span className="fsm-adv-eyebrow">✦ IN-PERSON CUSTOMER GROWTH</span>
              <span className="fsm-adv-eyebrow-line" aria-hidden="true" />
            </div>

            <h2 className="fsm-adv-title">
              Two Simple Ways to Bring Paying Customers In Person
            </h2>
            <p className="fsm-adv-subtitle">
              Grow offline by helping your own team close more deals, or by letting trusted local partners refer customers to you.
            </p>
          </div>
        </ScrollReveal>

        {/* 2 Comparison Cards Grid */}
        <div className="fsm-adv-grid">
          {/* Card 1: Internal FSM */}
          <ScrollReveal delay={100}>
            <div className="fsm-adv-card card-fsm">
              <div className="fsm-card-badge-wrap">
                <span className="fsm-badge-pill badge-internal">YOUR OWN TEAM</span>
                <span className="fsm-badge-number">01</span>
              </div>

              <div className="fsm-card-header">
                <div className="fsm-icon-wrap icon-fsm">
                  <Users2 size={26} strokeWidth={2} />
                </div>
                <div>
                  <h3 className="fsm-card-name">Field Sales Marketing (FSM)</h3>
                  <p className="fsm-card-sub">Helping Your Staff Win More Customers</p>
                </div>
              </div>

              <p className="fsm-card-description">
                We train your sales team with clear pitches and daily outreach routines so they turn in-person meetings into real bookings.
              </p>

              <hr className="fsm-card-divider" />

              <div className="fsm-points-list">
                <div className="fsm-point-item">
                  <div className="point-icon-box">
                    <BookOpen size={17} />
                  </div>
                  <div>
                    <span className="point-title">Clear Service Knowledge</span>
                    <p className="point-desc">Your team learns how to explain what you offer and answer customer questions with confidence.</p>
                  </div>
                </div>

                <div className="fsm-point-item">
                  <div className="point-icon-box">
                    <Award size={17} />
                  </div>
                  <div>
                    <span className="point-title">Active Local Outreach</span>
                    <p className="point-desc">Visiting nearby businesses, running local drives, and closing face-to-face enquiries.</p>
                  </div>
                </div>

                <div className="fsm-point-item">
                  <div className="point-icon-box">
                    <Coins size={17} />
                  </div>
                  <div>
                    <span className="point-title">Target-Based Rewards</span>
                    <p className="point-desc">Simple goals and incentives that motivate your staff to bring in more customers.</p>
                  </div>
                </div>
              </div>

              <div className="fsm-card-footer">
                <Link to="/contact?service=fsm" className="btn-fsm-link">
                  <span>Inquire for FSM Training</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: External Advisor */}
          <ScrollReveal delay={200}>
            <div className="fsm-adv-card card-advisor">
              <div className="fsm-card-badge-wrap">
                <span className="fsm-badge-pill badge-external">LOCAL PARTNERS</span>
                <span className="fsm-badge-number">02</span>
              </div>

              <div className="fsm-card-header">
                <div className="fsm-icon-wrap icon-advisor">
                  <Handshake size={26} strokeWidth={2} />
                </div>
                <div>
                  <h3 className="fsm-card-name">Affiliate Marketing</h3>
                  <p className="fsm-card-sub">Trusted People Sending Customers Your Way</p>
                </div>
              </div>

              <p className="fsm-card-description">
                Respected doctors, teachers, and community partners recommend your business to people they know—and earn a commission for every paying customer.
              </p>

              <hr className="fsm-card-divider" />

              <div className="fsm-points-list">
                <div className="fsm-point-item">
                  <div className="point-icon-box">
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <span className="point-title">Built on Personal Trust</span>
                    <p className="point-desc">Partners simply make warm introductions without needing deep technical training.</p>
                  </div>
                </div>

                <div className="fsm-point-item">
                  <div className="point-icon-box">
                    <Award size={17} />
                  </div>
                  <div>
                    <span className="point-title">Warm Word-of-Mouth Leads</span>
                    <p className="point-desc">Customers come to you ready to enquire because someone they respect recommended you.</p>
                  </div>
                </div>

                <div className="fsm-point-item">
                  <div className="point-icon-box">
                    <Coins size={17} />
                  </div>
                  <div>
                    <span className="point-title">Pay Only for Results</span>
                    <p className="point-desc">Track every referral in the Provider Portal and pay commission only on paying customers.</p>
                  </div>
                </div>
              </div>

              <div className="fsm-card-footer">
                <a 
                  href={PROVIDER_PORTAL_URL} 
                  className="btn-fsm-link"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <span>Join Affiliate Program & Earn Commission</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default FsmVsAdvisorComparison;

