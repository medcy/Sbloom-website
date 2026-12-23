import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Car,
  Coffee,
  Cpu,
  Eye,
  GraduationCap,
  Globe,
  Handshake,
  HardHat,
  Heart,
  Briefcase,
  Factory,
  Landmark,
  Layers,
  Magnet,
  MapPin,
  Megaphone,
  Rocket,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import './AboutPage.css';

interface IndustryItem {
  name: string;
  image: string;
  alt: string;
  icon: LucideIcon;
}

const INDUSTRY_GROUPS: IndustryItem[][] = [
  [
    {
      name: 'Healthcare',
      image: '/about-industries/healthcare.jpg',
      alt: 'Healthcare clinic and doctor consultation supported by sBLOOM',
      icon: Heart,
    },
    {
      name: 'Education',
      image: '/about-industries/education.jpg',
      alt: 'Education institution and classroom growth supported by sBLOOM',
      icon: GraduationCap,
    },
    {
      name: 'Real Estate',
      image: '/about-industries/real-estate.jpg',
      alt: 'Real estate property advisory showcase supported by sBLOOM',
      icon: Building2,
    },
  ],
  [
    {
      name: 'E-commerce',
      image: '/about-industries/ecommerce.jpg',
      alt: 'D2C e-commerce store and brand growth supported by sBLOOM',
      icon: ShoppingCart,
    },
    {
      name: 'Retail',
      image: '/about-industries/retail.jpg',
      alt: 'Modern retail showroom customer experience supported by sBLOOM',
      icon: ShoppingBag,
    },
    {
      name: 'Hospitality',
      image: '/about-industries/hospitality.jpg',
      alt: 'Hospitality and hotel guest services supported by sBLOOM',
      icon: UtensilsCrossed,
    },
  ],
  [
    {
      name: 'Manufacturing',
      image: '/about-industries/manufacturing.jpg',
      alt: 'Modern manufacturing operations supported by sBLOOM',
      icon: Factory,
    },
    {
      name: 'Technology & IT',
      image: '/about-industries/technology.jpg',
      alt: 'Technology and IT team collaboration supported by sBLOOM',
      icon: Cpu,
    },
    {
      name: 'Finance',
      image: '/about-industries/finance.jpg',
      alt: 'Financial services and wealth advisory supported by sBLOOM',
      icon: Landmark,
    },
  ],
  [
    {
      name: 'Automotive',
      image: '/about-industries/automotive.jpg',
      alt: 'Automotive dealership and showroom supported by sBLOOM',
      icon: Car,
    },
    {
      name: 'Beauty & Wellness',
      image: '/about-industries/beauty-wellness.jpg',
      alt: 'Beauty and wellness studio growth supported by sBLOOM',
      icon: Sparkles,
    },
    {
      name: 'Professional Services',
      image: '/about-industries/professional-services.jpg',
      alt: 'Professional services consulting team supported by sBLOOM',
      icon: Briefcase,
    },
  ],
  [
    {
      name: 'Construction',
      image: '/about-industries/construction.jpg',
      alt: 'Construction and architecture team supported by sBLOOM',
      icon: HardHat,
    },
    {
      name: 'Food & Beverages',
      image: '/about-industries/food-beverages.jpg',
      alt: 'Food and beverages hospitality business supported by sBLOOM',
      icon: Coffee,
    },
    {
      name: 'Startups & Local Businesses',
      image: '/about-industries/startups-local.jpg',
      alt: 'Startups and local business founders supported by sBLOOM',
      icon: Rocket,
    },
  ],
];

const GROWTH_OUTCOMES = [
  {
    title: 'Brand Visibility',
    description: 'Make your business discoverable and build a strong digital presence.',
    icon: Eye,
  },
  {
    title: 'Targeted Reach',
    description: 'Connect with the right audience through tailored marketing strategies.',
    icon: Target,
  },
  {
    title: 'Qualified Lead Generation',
    description: 'Attract potential customers who are genuinely interested in your products or services.',
    icon: Magnet,
  },
  {
    title: 'Business Growth',
    description: 'Turn enquiries into opportunities and build lasting customer relationships.',
    icon: TrendingUp,
  },
];

const SBLOOM_SERVICES = [
  {
    title: 'Website Design & Development',
    description:
      'High-performing, mobile-responsive websites built to clearly present your value and convert visitors into qualified business enquiries.',
    icon: Globe,
    link: '/solutions#digital',
  },
  {
    title: 'Google Business Profile & SEO',
    description:
      'Local Google Maps optimisation and search visibility so high-intent customers actively searching for your offerings discover your business first.',
    icon: MapPin,
    link: '/solutions#digital',
  },
  {
    title: 'Social Media & Creative Content',
    description:
      'Strategic digital storytelling, impactful design, and consistent social presence that build credibility and nurture audience interest into leads.',
    icon: Layers,
    link: '/solutions#digital',
  },
  {
    title: 'Affiliate & Referral Marketing',
    description:
      'Curated partner networks of trusted community connectors introducing pre-warmed, high-intent clients tracked through our Provider Portal.',
    icon: Handshake,
    link: '/solutions#advisors',
  },
  {
    title: 'Influencer Collaborations',
    description:
      'Verified local and niche creators producing brand-approved content with tracked links that guide interested audiences directly to your enquiry desk.',
    icon: Megaphone,
    link: '/solutions#influencers',
  },
  {
    title: 'Field Sales Support (FSM)',
    description:
      'Practical pitch coaching, structured daily outreach playbooks, and objection-handling frameworks that help your team close more on-ground deals.',
    icon: Briefcase,
    link: '/solutions#fsm',
  },
];

export const AboutPage: React.FC = () => {
  const [groupIdx, setGroupIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setGroupIdx((prev) => (prev + 1) % INDUSTRY_GROUPS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Preload next industry group's images for seamless crossfade transitions
  useEffect(() => {
    const nextGroup = INDUSTRY_GROUPS[(groupIdx + 1) % INDUSTRY_GROUPS.length];
    nextGroup.forEach((item) => {
      const img = new Image();
      img.src = item.image;
    });
  }, [groupIdx]);

  const activeGroup = INDUSTRY_GROUPS[groupIdx];

  return (
    <div className="about-page">
      <div className="about-bg-glow about-glow-top" aria-hidden="true" />
      <div className="about-bg-glow about-glow-bottom" aria-hidden="true" />

      <div className="about-bg-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-100 240C200 180 380 340 520 480C680 640 920 720 1200 680C1340 660 1480 580 1580 500"
            stroke="#EDE1D1"
            strokeWidth="32"
            opacity="0.4"
          />
          <path
            d="M-50 160C250 120 450 260 600 420C750 580 980 660 1280 600"
            stroke="#F5ECE0"
            strokeWidth="24"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="container about-container">
        {/* =================================================================
            1 & 2. HERO SECTION + ROTATING MULTI-INDUSTRY SHOWCASE
           ================================================================= */}
        <section className="about-hero-grid" aria-label="About sBLOOM">
          <div className="about-hero-text">
            <ScrollReveal delay={0}>
              <span className="about-eyebrow">ABOUT sBLOOM</span>
              <h1 className="about-hero-title">
                We Help Businesses Across Every Industry{' '}
                <span className="about-hero-gold">Generate Leads and Grow.</span>
              </h1>
              <p className="about-hero-desc">
                At sBLOOM, we help businesses across all industries attract the right audience,
                generate qualified leads, and turn opportunities into customers. Through strategic
                digital marketing, creative content, impactful design, and high-performing websites,
                we create tailored solutions that drive meaningful business growth.
              </p>
              <p className="about-hero-scope">
                Partnering with startups, local businesses, growing SMEs, and established enterprises
                across every sector.
              </p>
              <div className="about-hero-cta-row">
                <Link to="/contact" className="about-btn-primary">
                  <span>Let&apos;s Grow Your Business</span>
                  <ArrowRight size={16} strokeWidth={2.3} />
                </Link>
                <Link to="/solutions" className="about-btn-secondary">
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <div
            className="about-hero-visual-wrap"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <ScrollReveal delay={120}>
              <div className="about-visual-scene">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={groupIdx}
                    className="about-arches-cluster"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeGroup.map((industry, idx) => {
                      const IconComp = industry.icon;
                      const isCenter = idx === 1;
                      return (
                        <div
                          key={industry.name}
                          className={`about-arch-card ${
                            isCenter ? 'about-arch-center' : 'about-arch-side'
                          }`}
                        >
                          <div className="about-arch-img-wrap">
                            <img
                              src={industry.image}
                              alt={industry.alt}
                              className="about-arch-img"
                              loading="eager"
                            />
                            <div className="about-arch-scrim" aria-hidden="true" />
                          </div>
                          <div className="about-arch-badge">
                            <div className="about-badge-icon-box">
                              <IconComp size={13} strokeWidth={2.3} />
                            </div>
                            <span className="about-badge-text">{industry.name}</span>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>

                {/* Animated Laptop Growth Illustration positioned cleanly below the cards */}
                <div className="about-desk-foreground" aria-hidden="true">
                  <div className="about-laptop-mockup">
                    <div className="about-laptop-lid">
                      <div className="about-laptop-screen">
                        <div className="about-chart-display">
                          <TrendingUp size={20} className="about-chart-icon" strokeWidth={2.4} />
                          <div className="about-chart-bars">
                            <span className="about-bar about-bar-1" style={{ height: '38%' }} />
                            <span className="about-bar about-bar-2" style={{ height: '58%' }} />
                            <span className="about-bar about-bar-3" style={{ height: '78%' }} />
                            <span className="about-bar about-bar-4 is-active" style={{ height: '100%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="about-laptop-base" />
                  </div>
                </div>

                <div className="about-showcase-footer">
                  <p className="about-showcase-caption">
                    Every Industry. Tailored Strategies. One Goal — Growth.
                  </p>
                  <div className="about-showcase-dots" role="tablist" aria-label="Industry showcase slides">
                    {INDUSTRY_GROUPS.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Show industry set ${idx + 1}`}
                        aria-selected={idx === groupIdx}
                        className={`about-dot-btn ${idx === groupIdx ? 'is-active' : ''}`}
                        onClick={() => setGroupIdx(idx)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* =================================================================
            3 & 4. OUR APPROACH & HOW WE WORK
           ================================================================= */}
        <section className="about-pillars-section" aria-label="Our Approach and How We Work">
          <div className="about-pillars-grid">
            <ScrollReveal delay={120} className="h-full">
              <div className="about-pillar-card">
                <div className="about-pillar-icon-box">
                  <Target size={26} strokeWidth={1.8} className="about-pillar-icon" />
                </div>
                <div className="about-pillar-content">
                  <h2 className="about-pillar-title">Our Approach</h2>
                  <div className="about-pillar-underline" />
                  <p className="about-pillar-text">
                    Every business is unique. We understand your industry, target audience,
                    competitors, and business goals to develop a customised digital strategy focused
                    on attracting potential customers and generating qualified leads.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200} className="h-full">
              <div className="about-pillar-card">
                <div className="about-pillar-icon-box">
                  <Users size={26} strokeWidth={1.8} className="about-pillar-icon" />
                </div>
                <div className="about-pillar-content">
                  <h2 className="about-pillar-title">How We Work</h2>
                  <div className="about-pillar-underline" />
                  <p className="about-pillar-text">
                    Our team combines strategy, creativity, technology, and digital marketing to
                    build your online presence, reach the right audience, and convert interest into
                    genuine business enquiries.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* =================================================================
            5. WHAT WE HELP YOU ACHIEVE — "Your Growth Is Our Focus"
           ================================================================= */}
        <section className="about-outcomes-section" aria-label="Your Growth Is Our Focus">
          <ScrollReveal delay={0}>
            <div className="about-section-header">
              <span className="about-section-eyebrow">WHAT WE HELP YOU ACHIEVE</span>
              <h2 className="about-section-title">Your Growth Is Our Focus</h2>
              <p className="about-section-subtitle">
                From building brand awareness to generating qualified leads, we help businesses grow
                at every stage of their digital journey.
              </p>
            </div>
          </ScrollReveal>

          <div className="about-outcomes-grid">
            {GROWTH_OUTCOMES.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <ScrollReveal key={item.title} delay={idx * 70} className="h-full">
                  <div className="about-outcome-card">
                    <div className="about-outcome-icon-box">
                      <IconComp size={22} strokeWidth={1.8} />
                    </div>
                    <h3 className="about-outcome-title">{item.title}</h3>
                    <p className="about-outcome-desc">{item.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* =================================================================
            6. SERVICES SECTION — "One Partner for Your Digital Growth"
           ================================================================= */}
        <section className="about-services-section" aria-label="One Partner for Your Digital Growth">
          <ScrollReveal delay={0}>
            <div className="about-section-header">
              <span className="about-section-eyebrow">INTEGRATED GROWTH SOLUTIONS</span>
              <h2 className="about-section-title">One Partner for Your Digital Growth</h2>
              <p className="about-section-subtitle">
                Our integrated digital solutions are designed to help businesses across every sector
                reach, engage, and convert their ideal customers.
              </p>
            </div>
          </ScrollReveal>

          <div className="about-services-grid">
            {SBLOOM_SERVICES.map((service, idx) => {
              const IconComp = service.icon;
              return (
                <ScrollReveal key={service.title} delay={idx * 60} className="h-full">
                  <Link to={service.link} className="about-service-card">
                    <div className="about-service-top">
                      <div className="about-service-icon-box">
                        <IconComp size={20} strokeWidth={1.9} />
                      </div>
                      <ArrowRight size={16} className="about-service-arrow" />
                    </div>
                    <h3 className="about-service-title">{service.title}</h3>
                    <p className="about-service-desc">{service.description}</p>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={160}>
            <div className="about-services-cta-wrap">
              <Link to="/solutions" className="about-btn-primary">
                <span>Explore All Solutions</span>
                <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </div>
          </ScrollReveal>
        </section>

        {/* =================================================================
            7. FINAL CALL-TO-ACTION SECTION
           ================================================================= */}
        <section className="about-final-cta-section" aria-label="Get Started with sBLOOM">
          <ScrollReveal delay={0}>
            <div className="about-final-cta-card">
              <div className="about-final-cta-glow" aria-hidden="true" />
              <span className="about-final-cta-eyebrow">LET&apos;S PARTNER FOR GROWTH</span>
              <h2 className="about-final-cta-title">
                Ready to Generate More Leads for Your Business?
              </h2>
              <p className="about-final-cta-desc">
                Whatever your industry, let&apos;s build a digital strategy tailored to your business
                goals and connect you with the customers who matter.
              </p>
              <Link to="/contact" className="about-final-cta-btn">
                <span>Talk to sBLOOM</span>
                <ArrowRight size={17} strokeWidth={2.3} />
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
