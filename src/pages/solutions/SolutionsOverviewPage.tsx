import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  MapPin, 
  ShieldCheck, 
  Target, 
  Users, 
  ArrowRight,
  ArrowLeft,
  Volume2,
  VolumeX,
  Play,
  Pause,
  UserCheck,
  CheckCircle2,
  Sparkles,
  Award,
  type LucideIcon
} from 'lucide-react';
import { ScrollReveal } from '../../components/ScrollReveal';
import { PROVIDER_PORTAL_URL } from '../../data/contentData';
import './SolutionsPage.css';

interface SolutionsPageProps {
  initialSection?: string;
}

export type StageId = 'digital' | 'advisors' | 'influencers' | 'fsm';

interface StageData {
  id: StageId;
  num: string;
  label: string;
  shortLabel: string;
  category: string;
  headline: string;
  lead: string;
  ctaText: string;
  ctaLink: string;
  bullets: Array<{
    title: string;
    text: string;
    icon: LucideIcon;
  }>;
  summaryBadge: string;
  keyFeatures: string[];
  takeaway: string;
}

const ALIAS_MAP: Record<string, number> = {
  digital: 0,
  build: 0,
  website: 0,
  gbp: 0,
  advisors: 1,
  advisor: 1,
  affiliate: 1,
  affiliates: 1,
  'affiliate-marketing': 1,
  influencers: 2,
  influencer: 2,
  create: 2,
  promote: 2,
  fsm: 3,
  field: 3,
  'field-sales': 3,
  grow: 3,
};

const STAGES: StageData[] = [
  {
    id: 'digital',
    num: '01',
    label: 'WEBSITE & GOOGLE',
    shortLabel: 'Website & Google',
    category: 'Digital · Internal Conversion Assets',
    headline: 'Turn people searching for you into paying customers.',
    lead: 'A high-converting website and Google Maps (GBP) Top 3 ranking engineered to capture every high-intent local search inquiry.',
    ctaText: 'Inquire for Website & GBP',
    ctaLink: '/contact?service=digital',
    bullets: [
      {
        title: 'High-Conversion Website',
        text: 'Fast, clean, mobile-first design built specifically to guide visitors to your enquiry and consultation forms.',
        icon: Globe,
      },
      {
        title: 'Google Maps Top 3 (GBP)',
        text: 'Rank in the top 3 on Google Maps when high-intent local customers search for your services.',
        icon: MapPin,
      },
      {
        title: 'Simple Enquiry & Booking Forms',
        text: 'Clear online forms and booking flows routing interested buyers straight to your team.',
        icon: ShieldCheck,
      },
    ],
    summaryBadge: 'INBOUND LOCAL DOMINANCE',
    keyFeatures: [
      'Fast Mobile-First Website',
      'Google Maps Top 3 Ranking',
      'Simple Online Enquiry Forms',
      'Review & Reputation Proof',
    ],
    takeaway: 'Capture customers actively searching for your service right now before they choose a competitor.',
  },
  {
    id: 'advisors',
    num: '02',
    label: 'AFFILIATE MARKETING',
    shortLabel: 'Affiliate Marketing',
    category: 'In-Person & Referral · Affiliate Network',
    headline: 'Trusted community leaders sending you warm paying clients.',
    lead: 'A curated network of respected doctors, educators, and community connectors who introduce warm referrals from their network on a commission model.',
    ctaText: 'Go to Affiliate Provider Portal',
    ctaLink: PROVIDER_PORTAL_URL,
    bullets: [
      {
        title: 'Respected Local Connectors',
        text: 'Doctors, professors, and executives who interact with your target buyers every single day.',
        icon: UserCheck,
      },
      {
        title: 'Zero Technical Pitching Burden',
        text: 'Affiliates make warm introductions based on personal trust; your team closes the deal.',
        icon: Sparkles,
      },
      {
        title: 'Pay Strictly on Closed Revenue',
        text: 'Transparent tracking via our Provider Portal. You only disburse commissions when a sale closes.',
        icon: Award,
      },
    ],
    summaryBadge: 'AFFILIATE REFERRAL ENGINE',
    keyFeatures: [
      'Respected Doctor & Educator Connectors',
      '100% Warm Introductions',
      'Zero Cold Calling',
      'Provider Portal Payout Tracking',
    ],
    takeaway: 'Leverage established community trust. Connectors make the warm introduction; you welcome the customer.',
  },
  {
    id: 'influencers',
    num: '03',
    label: 'INFLUENCER REACH',
    shortLabel: 'Influencer Reach',
    category: 'Digital · External Creator Amplification',
    headline: 'Trusted domain voices telling their audience to choose you.',
    lead: 'Targeted domain and local creators sharing authentic recommendations and walkthroughs that direct pre-warmed followers straight to your desk.',
    ctaText: 'Join as an Influencer',
    ctaLink: '/influencer',
    bullets: [
      {
        title: 'Matching Domain Creators',
        text: 'Vetted local creators whose follower base matches your exact ideal customer profile.',
        icon: Users,
      },
      {
        title: 'Authentic Video Walkthroughs',
        text: 'Genuine experience storytelling and reviews instead of scripted, unconvincing ad banners.',
        icon: Sparkles,
      },
      {
        title: 'Direct Booking Funnels',
        text: 'Followers are guided straight from video view to your registration desk via tracked links.',
        icon: Target,
      },
    ],
    summaryBadge: 'CREATOR AMPLIFICATION',
    keyFeatures: [
      'Niche Domain Match',
      'Real Video Walkthroughs',
      'Pre-Warmed Qualified Buyers',
      'Tracked Consultation Links',
    ],
    takeaway: 'Gain immediate credibility through respected creators who show their followers why they should choose you.',
  },
  {
    id: 'fsm',
    num: '04',
    label: 'FIELD SALES (FSM)',
    shortLabel: 'Field Sales',
    category: 'In-Person · Internal Team Support',
    headline: 'Train and equip your team to close more on-ground deals.',
    lead: 'We embed with your internal sales and field staff, giving them pitch coaching, objection-handling scripts, and structured outreach routines to bring in paying clients.',
    ctaText: 'Inquire for Field Sales Support',
    ctaLink: '/contact?service=fsm',
    bullets: [
      {
        title: 'Sales Team Pitch Coaching',
        text: 'Battle-tested presentation decks and live coaching so your reps pitch with confidence.',
        icon: Users,
      },
      {
        title: 'Daily Outreach Playbooks',
        text: 'Target territory mapping and daily visit schedules so staff know exactly who to visit.',
        icon: Target,
      },
      {
        title: 'Objection-Handling Scripts',
        text: 'Proven answers to tough buyer doubts, pricing questions, and trust hurdles.',
        icon: ShieldCheck,
      },
    ],
    summaryBadge: 'IN-PERSON SALES ENGINE',
    keyFeatures: [
      'Battle-Tested Pitch Decks',
      'Daily Target Visit Routines',
      'Objection Handling Scripts',
      'Performance Commission Tiers',
    ],
    takeaway: 'We train your internal team until on-ground visits convert into predictable, closed revenue.',
  },
];

interface StageVideoCardProps {
  src: string;
  badgeText: string;
  portrait?: boolean;
}

function formatVideoTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Reusable video card for Solutions right-column visual panels.
 */
const StageVideoCard: React.FC<StageVideoCardProps> = ({ src, badgeText, portrait = false }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [videoAspectRatio, setVideoAspectRatio] = useState<string | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (Number.isFinite(v.duration) && v.duration > 0) {
      setDuration(v.duration);
    }
    if (v.videoWidth > 0 && v.videoHeight > 0) {
      setVideoAspectRatio(`${v.videoWidth} / ${v.videoHeight}`);
    }
    setIsPlaying(!v.paused);
  }, [src]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = parseFloat(e.target.value);
    setCurrentTime(nextTime);
    if (videoRef.current && Number.isFinite(nextTime)) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="sol-clean-visual-card sol-cv-video-card">
      <div
        className={`sol-promote-video-box ${portrait ? 'is-portrait' : ''} ${!isPlaying ? 'is-paused' : ''}`}
        onClick={togglePlay}
        title={isPlaying ? 'Click to pause' : 'Click to play'}
        style={{
          cursor: 'pointer',
          ...(portrait && videoAspectRatio ? { aspectRatio: videoAspectRatio } : {}),
        }}
      >
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            setDuration(el.duration || 0);
            if (el.videoWidth > 0 && el.videoHeight > 0) {
              setVideoAspectRatio(`${el.videoWidth} / ${el.videoHeight}`);
            }
          }}
          onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="sol-promote-video-element"
        />

        <div className="sol-video-top-overlay">
          <div className="sol-video-live-badge">
            <span className="sol-video-rec-dot" />
            <span>{badgeText}</span>
          </div>
          <div className="sol-video-controls-group">
            <button
              type="button"
              onClick={togglePlay}
              className="sol-video-mini-btn"
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              className="sol-video-mini-btn"
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            </button>
          </div>
        </div>

        {/* YouTube-style bottom length & seek bar (always shown when paused, and on hover) */}
        <div
          className="sol-video-bottom-bar"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={Math.min(currentTime, duration || 1)}
            onChange={handleSeek}
            aria-label="Video timeline"
            className="sol-video-range"
            style={{
              background: `linear-gradient(to right, #E7BD62 0%, #E7BD62 ${progressPct}%, rgba(255, 255, 255, 0.28) ${progressPct}%, rgba(255, 255, 255, 0.28) 100%)`,
            }}
          />
          <div className="sol-video-bottom-controls">
            <div className="sol-video-bottom-left">
              <button
                type="button"
                onClick={togglePlay}
                className="sol-video-bar-btn"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="sol-video-bar-btn"
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
            </div>
            <span className="sol-video-time">
              {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
            </span>
          </div>
        </div>

        {/* Slim ambient progress bar along bottom edge while playing */}
        {isPlaying && (
          <div className="sol-video-ambient-progress" aria-hidden="true">
            <div
              className="sol-video-ambient-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export const SolutionsOverviewPage: React.FC<SolutionsPageProps> = ({ initialSection }) => {
  const location = useLocation();
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeStage = STAGES[activeIdx];

  // Switch to a specific stage directly without scrolling
  const goToStage = (newIdx: number) => {
    if (newIdx < 0 || newIdx >= STAGES.length) return;
    setDirection(newIdx > activeIdx ? 1 : -1);
    setActiveIdx(newIdx);

    // Update URL hash smoothly
    const stageId = STAGES[newIdx].id;
    if (window.location.hash !== `#${stageId}`) {
      window.history.replaceState(null, '', `#${stageId}`);
    }
  };

  // Sync with URL hash or initialSection prop
  useEffect(() => {
    const raw = (initialSection || location.hash.replace('#', '')).toLowerCase();
    if (ALIAS_MAP[raw] !== undefined) {
      goToStage(ALIAS_MAP[raw]);
    } else {
      const foundIdx = STAGES.findIndex((s) => s.id === raw);
      if (foundIdx !== -1) {
        goToStage(foundIdx);
      }
    }
  }, [initialSection, location.hash]);

  // Smooth micro-transition between stages
  const pageVariants = {
    enter: (dir: number) => ({
      y: dir > 0 ? 14 : -14,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.28,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
    exit: (dir: number) => ({
      y: dir > 0 ? -14 : 14,
      opacity: 0,
      transition: {
        duration: 0.18,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    }),
  };

  return (
    <div className="sol-page">
      {/* Background ambient warmth */}
      <div className="sol-bg-mesh" aria-hidden="true" />

      {/* =================================================================
         1. HERO INTRO — SIMPLE & DIRECT
         ================================================================= */}
      <section className="sol-hero-intro">
        <div className="sol-container">
          <ScrollReveal delay={0}>
            <div className="sol-eyebrow-wrap">
              <span className="sol-eyebrow-line" />
              <span className="sol-eyebrow">LEAD GENERATION AGENCY</span>
              <span className="sol-eyebrow-line" />
            </div>
            <h1 className="sol-hero-title">
              Simple services built to{' '}
              <span className="sol-title-accent">generate more revenue.</span>
            </h1>
            <p className="sol-hero-desc">
              We bring real, paying customers to your business through on-ground field sales, affiliate referral networks, Google Maps search dominance, and creator partnerships. Choose any single service or combine all four.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* =================================================================
         2. SOLUTIONS PRESENTATION SECTION
         ================================================================= */}
      <div className="sol-presentation-wrap">
        <div className="sol-viewport">
          <div className="sol-container">
            {/* 3. PILL SWITCHER NAV */}
            <div className="sol-pill-nav-wrap">
              <div className="sol-pill-nav" role="tablist" aria-label="Revenue Services">
                {STAGES.map((stg, idx) => {
                  const isActive = activeIdx === idx;

                  return (
                    <button
                      key={stg.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`sol-pill-tab-btn ${isActive ? 'active' : ''}`}
                      onClick={() => goToStage(idx)}
                    >
                      {isActive && (
                        <div className="sol-pill-sprout" aria-hidden="true">
                          <svg viewBox="0 0 34 26" fill="none" className="sol-sprout-svg">
                            <path
                              d="M10 22 C9 13 3 10 1 13 C-1 16 2 20 8 19 C10 19 10 21 10 22 Z"
                              fill="#4D9B77"
                            />
                            <path
                              d="M13 22 C13 10 18 3 26 4 C29 5 28 11 22 13 C17 15 14 18 13 22 Z"
                              fill="#66BC94"
                            />
                            <path
                              d="M11 22 C10 13 8 2 15 1 C19 1 19 6 16 12 C14 17 12 20 11 22 Z"
                              fill="#3B8160"
                            />
                          </svg>
                        </div>
                      )}
                      <span>{stg.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. THE PRESENTATION CARD */}
            <div className="sol-page-card-wrapper">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeStage.id}
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className={`sol-page-card sol-card-${activeStage.id}`}
                >
                  <div className="sol-card-top-bar" aria-hidden="true" />
                  
                  <div className="sol-card-grid">
                    {/* Left Column: Headline, Lead, 3 Simple Points, CTA */}
                    <div className="sol-card-content">
                      <div className="sol-card-badge-row">
                        <div className="sol-card-step-num">{String(activeIdx + 1).padStart(2, '0')}</div>
                        <span className="sol-card-tag">{activeStage.label}</span>
                        <span className="sol-badge-dash" />
                        <span className="sol-category-text">{activeStage.category}</span>
                      </div>
                      
                      <h2 className="sol-card-headline">
                        {activeStage.headline}
                      </h2>
                      <p className="sol-card-lead">{activeStage.lead}</p>

                      <div className="sol-service-list">
                        {activeStage.bullets.map((bullet, i) => {
                          const IconComp = bullet.icon;
                          return (
                            <div key={i} className="sol-service-item">
                              <div className="sol-service-icon-box">
                                <IconComp size={16} strokeWidth={2.1} />
                              </div>
                              <div className="sol-service-text-wrap">
                                <h3 className="sol-service-title">{bullet.title}</h3>
                                <p className="sol-service-desc">{bullet.text}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="sol-card-cta-row">
                        {activeStage.ctaLink.startsWith('http') ? (
                          <a
                            href={activeStage.ctaLink}
                            className="sol-card-cta-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span>{activeStage.ctaText}</span>
                            <ArrowRight size={16} strokeWidth={2.4} />
                          </a>
                        ) : (
                          <Link to={activeStage.ctaLink} className="sol-card-cta-btn">
                            <span>{activeStage.ctaText}</span>
                            <ArrowRight size={16} strokeWidth={2.4} />
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Clean, Light Visual Outcome Panels */}
                    <div className="sol-card-visual-wrap">
                      {/* SERVICE 01 — FIELD SALES (FSM) */}
                      {activeStage.id === 'fsm' && (
                        <StageVideoCard
                          src="/sbloom-fsm.mp4"
                          badgeText="FIELD SALES (FSM)"
                          portrait
                        />
                      )}

                      {/* SERVICE 02 — AFFILIATE MARKETING */}
                      {activeStage.id === 'advisors' && (
                        <StageVideoCard
                          src="/sbloom-affiliate.mp4"
                          badgeText="AFFILIATE MARKETING"
                          portrait
                        />
                      )}

                      {/* SERVICE 03 — WEBSITE & GOOGLE */}
                      {activeStage.id === 'digital' && (
                        <div className="sol-clean-visual-card">
                          <div className="sol-cv-badge">{activeStage.summaryBadge}</div>
                          
                          <div className="sol-cv-gbp-box">
                            <div className="sol-cv-gbp-stars">★★★★★</div>
                            <div className="sol-cv-gbp-rating">4.9 Google Maps Rating</div>
                            <div className="sol-cv-gbp-sub">Ranked in Top 3 Local Map Pack</div>
                          </div>

                          <div className="sol-cv-pill-list">
                            {activeStage.keyFeatures.map((feat, idx) => (
                              <span key={idx} className="sol-cv-pill">
                                <CheckCircle2 size={13} className="sol-cv-check" />
                                <span>{feat}</span>
                              </span>
                            ))}
                          </div>

                          <div className="sol-cv-footer">
                            <span className="sol-cv-highlight">↗ Active Local Inbound</span>
                            <span className="sol-cv-subtext">Capture Qualified Enquiries</span>
                          </div>
                        </div>
                      )}

                      {/* SERVICE 04 — INFLUENCER REACH */}
                      {activeStage.id === 'influencers' && (
                        <StageVideoCard
                          src="/IMG_3694.mp4"
                          badgeText="CREATOR AMPLIFICATION"
                        />
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 5. PAGE CONTROLS BAR */}
            <div className="sol-page-controls-bar">
              <div className="sol-page-indicator">
                <span>Service <strong>{activeIdx + 1}</strong> of <strong>4</strong>:</span>
                <span className="sol-indicator-label">{activeStage.shortLabel}</span>
              </div>

              <div className="sol-page-arrows">
                <button
                  type="button"
                  className="sol-page-arrow-btn"
                  onClick={() => goToStage(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  aria-label="Previous Service"
                >
                  <ArrowLeft size={15} />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  className="sol-page-arrow-btn"
                  onClick={() => goToStage(activeIdx + 1)}
                  disabled={activeIdx === STAGES.length - 1}
                  aria-label="Next Service"
                >
                  <span>Next</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
         6. CLEAN, SIMPLE CALLOUT BANNER (LIGHTWEIGHT, ZERO REPETITIVE GRIDS)
         ================================================================= */}
      <section className="sol-modular-freedom-sec">
        <div className="sol-container">
          <ScrollReveal delay={0}>
            <div className="sol-simple-callout">
              <div className="sol-simple-callout-text">
                <span className="sol-eyebrow">MODULAR FREEDOM</span>
                <h2 className="sol-simple-callout-title">
                  Choose Any 1 Service. <span className="sol-title-accent">Or Combine All 4.</span>
                </h2>
                <p className="sol-simple-callout-desc">
                  Start with the single channel that solves your biggest bottleneck today. Expand only when revenue justifies it—no forced bundles, no locked contracts, and zero bloated agency retainers.
                </p>
              </div>
              <Link to="/contact" className="sol-simple-callout-btn">
                <span>Talk to sBLOOM</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default SolutionsOverviewPage;
