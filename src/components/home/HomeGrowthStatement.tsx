import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { ScrollReveal } from '../ScrollReveal';
import './HomeGrowthStatement.css';

/**
 * Editorial statement section placed between ModularServicesExplorer and
 * FsmVsAdvisorComparison on the Home page, linking directly to How It Works.
 */
export const HomeGrowthStatement: React.FC = () => {
  return (
    <section className="hgs-section" aria-label="Measurable Business Growth">
      <div className="container">
        <ScrollReveal delay={0}>
          <div className="hgs-card">
            <div className="hgs-top-accent" aria-hidden="true" />
            <div className="hgs-eyebrow-wrap">
              <TrendingUp size={15} strokeWidth={2.3} className="hgs-eyebrow-icon" />
              <span className="hgs-eyebrow">RESULTS-DRIVEN PARTNERSHIP</span>
            </div>

            <h2 className="hgs-title">
              We Don&apos;t Just Market Your Business.{' '}
              <span className="hgs-title-gold">We Grow It.</span>
            </h2>

            <p className="hgs-desc">
              From getting discovered online to bringing more customers through your doors, we turn
              your business goals into measurable growth.
            </p>

            <div className="hgs-cta-wrap">
              <Link to="/how-it-works" className="hgs-cta-btn">
                <span>See How It Works</span>
                <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HomeGrowthStatement;
