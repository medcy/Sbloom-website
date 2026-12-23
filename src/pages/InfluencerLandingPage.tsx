import React from 'react';
import { Link } from 'react-router';
import {
  ArrowRight,
  ShieldCheck,
  Building2,
  Users,
  Handshake,
  FileText,
  CheckCircle2,
  BarChart3,
  Compass,
  FileCheck2,
  Eye,
  TrendingUp,
  Lock,
  Check,
  Layers,
} from 'lucide-react';
import './InfluencerLandingPage.css';

const FEATURES = [
  {
    icon: FileText,
    title: 'Post a Campaign',
    desc: 'Businesses share what they want to promote, what posts or videos they need, and their fixed budget.',
  },
  {
    icon: Compass,
    title: 'Find the Right Influencers',
    desc: 'Browse verified influencers by topic, audience, and past work to find the best match.',
  },
  {
    icon: FileCheck2,
    title: 'Fixed-Price Applications',
    desc: 'Influencers apply with a clear price and content idea so businesses can easily compare and choose.',
  },
  {
    icon: Handshake,
    title: 'Clear Written Agreements',
    desc: 'Both sides agree on the price and work upfront before starting—with no surprises.',
  },
  {
    icon: Eye,
    title: 'Review Before Posting',
    desc: 'Influencers upload draft posts or videos first so businesses can check and approve them before going live.',
  },
  {
    icon: BarChart3,
    title: 'Simple Results Tracking',
    desc: 'See views, clicks, and enquiries from every campaign in one clear dashboard.',
  },
];

const WORKFLOW_STEPS = [
  { num: 1, tag: 'Post', title: 'Post a Campaign', desc: 'Share what you want promoted, the posts needed, and your fixed budget.' },
  { num: 2, tag: 'Apply', title: 'Influencers Apply', desc: 'Verified influencers find your campaign and apply with their price.' },
  { num: 3, tag: 'Select', title: 'Pick Your Match', desc: 'Review applicants and choose the influencer who fits your business best.' },
  { num: 4, tag: 'Lock', title: 'Confirm Terms', desc: 'Both sides accept the price and work details before starting.' },
  { num: 5, tag: 'Review', title: 'Approve Content', desc: 'Check and approve draft posts or videos before they are shared online.' },
  { num: 6, tag: 'Results', title: 'See Your Results', desc: 'Track views, clicks, and customer interest in one clear dashboard.' },
];

const BUSINESS_POINTS = [
  'Post campaigns with your fixed budget.',
  'Find verified influencers for your business.',
  'Review applications and pick who you want.',
  'Approve draft posts and videos before publishing.',
  'See views, clicks, and campaign results.',
];

const INFLUENCER_POINTS = [
  'Find real paid brand opportunities.',
  'Apply with a clear, fixed price.',
  'Work under a written agreement upfront.',
  'Upload drafts and handle feedback smoothly.',
  'Track your views and earnings easily.',
];

const CONSOLE_METRICS = [
  { label: 'Progress', value: 'Step 4 of 6', sub: 'Reviewing Content', tone: 'blue' },
  { label: 'Agreement', value: '₹45,000 INR', sub: 'Fixed Price Agreed', tone: 'mono' },
  { label: 'Approvals', value: '1 of 2 Signed', sub: 'Draft 1 Approved', tone: 'emerald' },
  { label: 'Content', value: 'Short Video Reel', sub: 'Ready for Review', tone: 'slate' },
  { label: 'Results', value: '245K+ Views', sub: 'Total Reach', tone: 'blue-mono' },
];

export const InfluencerLandingPage: React.FC = () => {
  return (
    <div className="inf-landing-page">
      {/* =====================================================================
          1. HERO SECTION (Ambient Glow, Floating Collaboration Preview Card)
          ===================================================================== */}
      <section className="inf-hero-section">
        <div className="inf-hero-glow-center" aria-hidden="true" />
        <div className="inf-hero-glow-left" aria-hidden="true" />
        <div className="inf-hero-glow-right" aria-hidden="true" />

        <div className="inf-container inf-relative">
          <div className="inf-hero-header">
            <div>
              <div className="inf-live-pill">
                <span className="inf-live-dot-wrap" aria-hidden="true">
                  <span className="inf-live-dot-ping" />
                  <span className="inf-live-dot-solid" />
                </span>
                <span>Influencer Collaboration Platform</span>
              </div>
            </div>

            <h1 className="inf-hero-title">
              Where Businesses Meet Influencers.{' '}
              <span className="inf-hero-title-accent">Where Collaborations Come to Life.</span>
            </h1>

            <p className="inf-hero-subtitle">
              Find the right influencers, post campaigns, approve posts before they go live, and see clear results — all in one place.
            </p>

            <div className="inf-hero-cta-row">
              <Link to="/auth/login?role=client" className="inf-btn inf-btn-primary">
                <span>Business Login</span>
                <ArrowRight className="inf-btn-arrow" size={18} />
              </Link>
              <Link to="/auth/login?role=influencer" className="inf-btn inf-btn-outline">
                <span>Influencer Login</span>
                <ArrowRight className="inf-btn-arrow inf-btn-arrow-muted" size={18} />
              </Link>
            </div>
          </div>

          {/* Hero Visual: Floating Collaboration Preview Card */}
          <div className="inf-preview-wrap">
            <div className="inf-preview-card">
              <div className="inf-preview-grid">
                {/* Business Side Card */}
                <div className="inf-preview-side inf-preview-business">
                  <div className="inf-preview-side-top">
                    <span className="inf-side-badge inf-badge-blue">
                      <Building2 size={14} />
                      <span>Business Campaign</span>
                    </span>
                    <span className="inf-status-chip inf-chip-emerald">Active</span>
                  </div>
                  <div>
                    <div className="inf-side-title">Product Launch Campaign</div>
                    <div className="inf-side-sub">2 Videos • Fixed Price Agreed</div>
                  </div>
                  <div className="inf-side-footer">
                    <span className="inf-side-footer-label">Agreed Budget:</span>
                    <span className="inf-side-budget">₹45,000 INR</span>
                  </div>
                </div>

                {/* Central Bridge (Pulsing Handshake) */}
                <div className="inf-preview-bridge">
                  <div className="inf-bridge-circle">
                    <Handshake size={18} />
                  </div>
                  <span className="inf-bridge-label">Agreed</span>
                </div>

                {/* Influencer Side Card */}
                <div className="inf-preview-side inf-preview-influencer">
                  <div className="inf-preview-side-top">
                    <span className="inf-side-badge inf-badge-indigo">
                      <Users size={14} />
                      <span>Influencer</span>
                    </span>
                    <span className="inf-status-chip inf-chip-blue">Verified</span>
                  </div>
                  <div>
                    <div className="inf-side-title">Verified Influencer</div>
                    <div className="inf-side-sub inf-mono">Niche Category • Content Posts</div>
                  </div>
                  <div className="inf-side-footer">
                    <span className="inf-side-footer-label">Post Status:</span>
                    <span className="inf-status-chip inf-chip-emerald">Draft Approved</span>
                  </div>
                </div>
              </div>

              {/* Bottom Strip */}
              <div className="inf-preview-strip">
                <span className="inf-strip-item">
                  <CheckCircle2 size={16} className="inf-strip-icon" />
                  <span>Clear Campaign Scope</span>
                </span>
                <span className="inf-strip-item">
                  <Lock size={16} className="inf-strip-icon" />
                  <span>Agreed Price Upfront</span>
                </span>
                <span className="inf-strip-item">
                  <TrendingUp size={16} className="inf-strip-icon" />
                  <span>Simple Views &amp; Clicks</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PLATFORM FEATURES
          ===================================================================== */}
      <section className="inf-section inf-section-white">
        <div className="inf-container">
          <div className="inf-section-header">
            <span className="inf-section-eyebrow">Platform Features</span>
            <h2 className="inf-section-title">Everything You Need to Manage Collaborations</h2>
            <p className="inf-section-desc">
              Simple tools that help businesses and influencers work together smoothly—from first post to final results.
            </p>
          </div>

          <div className="inf-features-grid">
            {FEATURES.map((feature) => {
              const IconComp = feature.icon;
              return (
                <div key={feature.title} className="inf-feature-card">
                  <div className="inf-feature-icon-box">
                    <IconComp size={20} className="inf-feature-icon" />
                  </div>
                  <h3 className="inf-feature-title">{feature.title}</h3>
                  <p className="inf-feature-desc">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. HOW IT WORKS (Connected Pipeline)
          ===================================================================== */}
      <section className="inf-section inf-section-slate">
        <div className="inf-container">
          <div className="inf-section-header inf-section-header-wide">
            <span className="inf-section-eyebrow">Workflow Steps</span>
            <h2 className="inf-section-title">How It Works</h2>
            <p className="inf-section-desc">
              Six simple steps from posting a campaign to seeing your results.
            </p>
          </div>

          {/* Desktop Horizontal Connected Timeline */}
          <div className="inf-timeline-desktop">
            <div className="inf-timeline-shimmer-line" aria-hidden="true" />
            <div className="inf-timeline-grid">
              {WORKFLOW_STEPS.map((step) => (
                <div key={step.num} className="inf-step-card">
                  <div className="inf-step-top">
                    <span className="inf-step-num">{step.num}</span>
                    <span className="inf-step-tag">{step.tag}</span>
                  </div>
                  <h4 className="inf-step-title">{step.title}</h4>
                  <p className="inf-step-desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Responsive Flow */}
          <div className="inf-timeline-mobile">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.num} className="inf-step-mobile-card">
                <div className="inf-step-mobile-head">
                  <span className="inf-step-num">{step.num}</span>
                  <h4 className="inf-step-mobile-title">{step.title}</h4>
                </div>
                <p className="inf-step-mobile-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. TWO DEDICATED PORTALS
          ===================================================================== */}
      <section className="inf-section inf-section-white">
        <div className="inf-container">
          <div className="inf-section-header">
            <span className="inf-section-eyebrow">For Both Sides</span>
            <h2 className="inf-section-title">One Platform. Two Simple Experiences.</h2>
            <p className="inf-section-desc">
              Simple tools built separately for businesses looking for customers and influencers looking for paid work.
            </p>
          </div>

          <div className="inf-portals-grid">
            {/* Card 1: For Businesses */}
            <div className="inf-portal-card inf-portal-business">
              <div className="inf-portal-body">
                <div className="inf-portal-top">
                  <span className="inf-side-badge inf-badge-blue inf-badge-lg">
                    <Building2 size={14} />
                    <span>For Businesses</span>
                  </span>
                  <span className="inf-portal-label">Business Portal</span>
                </div>

                <div>
                  <h3 className="inf-portal-title inf-portal-title-blue">
                    Grow Your Business with the Right Influencers
                  </h3>
                  <p className="inf-portal-desc">
                    Post campaigns, compare influencer applications, and approve every post before it goes live.
                  </p>
                </div>

                <ul className="inf-portal-list">
                  {BUSINESS_POINTS.map((item) => (
                    <li key={item} className="inf-portal-list-item">
                      <Check size={16} className="inf-check-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inf-portal-cta-wrap">
                <Link to="/auth/register?role=client" className="inf-portal-btn inf-portal-btn-blue">
                  <span>Join as a Business</span>
                  <ArrowRight size={16} className="inf-btn-arrow" />
                </Link>
              </div>
            </div>

            {/* Card 2: For Influencers */}
            <div className="inf-portal-card inf-portal-influencer">
              <div className="inf-portal-body">
                <div className="inf-portal-top">
                  <span className="inf-side-badge inf-badge-indigo inf-badge-lg">
                    <Users size={14} />
                    <span>For Influencers</span>
                  </span>
                  <span className="inf-portal-label">Influencer Portal</span>
                </div>

                <div>
                  <h3 className="inf-portal-title inf-portal-title-indigo">
                    Discover Exciting Collaboration Opportunities
                  </h3>
                  <p className="inf-portal-desc">
                    Work with trusted businesses under clear terms, fixed prices, and fair feedback limits.
                  </p>
                </div>

                <ul className="inf-portal-list">
                  {INFLUENCER_POINTS.map((item) => (
                    <li key={item} className="inf-portal-list-item">
                      <Check size={16} className="inf-check-dark" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inf-portal-cta-wrap">
                <Link to="/auth/register?role=influencer" className="inf-portal-btn inf-portal-btn-dark">
                  <span>Join as an Influencer</span>
                  <ArrowRight size={16} className="inf-btn-arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. COLLABORATION & PERFORMANCE (Unified Workspace Console)
          ===================================================================== */}
      <section className="inf-section inf-section-slate">
        <div className="inf-container">
          <div className="inf-section-header">
            <span className="inf-section-eyebrow">Workspace Overview</span>
            <h2 className="inf-section-title">Every Collaboration. One Organized Workspace.</h2>
            <p className="inf-section-desc">
              Track campaign progress, written agreements, post approvals, and results together in one place.
            </p>
          </div>

          <div className="inf-console-card">
            <div className="inf-console-header">
              <div className="inf-console-title-group">
                <div className="inf-console-icon-box">
                  <Layers size={18} />
                </div>
                <div>
                  <div className="inf-console-title">Campaign Execution Console</div>
                  <div className="inf-console-sub">Collaboration overview between Business &amp; Influencer</div>
                </div>
              </div>
              <span className="inf-locked-pill">
                <span className="inf-locked-dot" aria-hidden="true" />
                <span>Agreement Locked</span>
              </span>
            </div>

            <div className="inf-console-grid">
              {CONSOLE_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`inf-metric-tile ${idx === 4 ? 'inf-metric-span' : ''}`}
                >
                  <span className="inf-metric-label">{item.label}</span>
                  <div className="inf-metric-value">{item.value}</div>
                  <div className={`inf-metric-sub inf-tone-${item.tone}`}>{item.sub}</div>
                </div>
              ))}
            </div>

            <div className="inf-console-footer">
              <span className="inf-console-trust">
                <ShieldCheck size={16} className="inf-strip-icon" />
                <span>Clear terms upfront • Direct agreement between both sides • No hidden fees</span>
              </span>
              <span className="inf-console-badge">Confidential Workspace</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. FINAL CTA
          ===================================================================== */}
      <section className="inf-final-cta">
        <div className="inf-final-glow" aria-hidden="true" />
        <div className="inf-container inf-relative">
          <div className="inf-final-content">
            <h2 className="inf-final-title">Ready to Simplify Your Collaborations?</h2>
            <p className="inf-final-desc">
              Join businesses and influencers working together on clear, agreement-based campaigns.
            </p>
            <div className="inf-final-cta-row">
              <Link to="/auth/login?role=client" className="inf-btn inf-btn-primary inf-btn-final">
                <span>Business Login</span>
                <ArrowRight size={16} className="inf-btn-arrow" />
              </Link>
              <Link to="/auth/login?role=influencer" className="inf-btn inf-btn-white inf-btn-final">
                <span>Influencer Login</span>
                <ArrowRight size={16} className="inf-btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InfluencerLandingPage;
