import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../icons/Icon';
import { BRAND } from '../icons/icons';
import { FadeIn } from '../components/common/FadeIn';

const FEATURES = [
  {
    icon: 'privacy' as const,
    title: 'Private & Distraction-Free',
    description:
      'A quiet, personal sanctuary designed so you can write openly without noise or clutter.',
  },
  {
    icon: 'leaf' as const,
    title: 'Mood & Reflection',
    description:
      'Capture how each day feels and gently notice patterns in your wellbeing over time.',
  },
  {
    icon: 'calendar' as const,
    title: 'Calendar & Reminders',
    description:
      'Revisit past memories by date and receive thoughtful reminders for upcoming moments.',
  },
  {
    icon: 'streak' as const,
    title: 'Mindful Daily Habits',
    description:
      'Stay consistent with daily writing streaks, favorite entries, and personal milestones.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Create Your Space',
    description: 'Set up your private journal in moments and personalize your theme.',
  },
  {
    number: '02',
    title: 'Write & Tag Moods',
    description: 'Record daily thoughts, attach photos, and mark how you felt.',
  },
  {
    number: '03',
    title: 'Reflect & Grow',
    description: 'Browse your calendar, revisit favorites, and view meaningful insights.',
  },
];

export const LandingPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="landing-hero">
        <FadeIn className="landing-hero-copy" delay={50}>
          <div className="landing-pill">
            <Icon name="sparkle" size={15} color={BRAND.primary} aria-hidden="true" />
            <span>Your Private Sanctuary for Daily Reflection</span>
          </div>

          <h1 className="landing-title">
            A quiet place for your thoughts and memories.
          </h1>

          <p className="landing-subtitle">
            MyDiary helps you slow down, write freely, and build a meaningful daily
            journaling habit—designed to feel calm, simple, and deeply personal.
          </p>

          <div className="landing-cta-row">
            {user ? (
              <Link to="/dashboard" className="btn btn-primary pressable landing-btn-lg">
                <span>Open My Journal</span>
                <Icon name="next" size={18} color="#ffffff" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary pressable landing-btn-lg">
                  <span>Get Started Free</span>
                  <Icon name="next" size={18} color="#ffffff" aria-hidden="true" />
                </Link>
                <Link to="/login" className="btn btn-outline pressable landing-btn-lg">
                  <span>Sign In</span>
                </Link>
              </>
            )}
          </div>

          <div className="landing-trust-row">
            <span className="landing-trust-item">
              <Icon name="lock" size={15} color="var(--primary)" aria-hidden="true" />
              Private by design
            </span>
            <span className="landing-trust-dot" aria-hidden="true">·</span>
            <span className="landing-trust-item">
              <Icon name="notifications" size={15} color="var(--primary)" aria-hidden="true" />
              Thoughtful reminders
            </span>
            <span className="landing-trust-dot" aria-hidden="true">·</span>
            <span className="landing-trust-item">
              <Icon name="stats" size={15} color="var(--primary)" aria-hidden="true" />
              Mood &amp; habit insights
            </span>
          </div>
        </FadeIn>

        {/* Minimalist Journal Preview Card */}
        <FadeIn className="landing-preview-wrap" delay={150}>
          <div className="landing-preview-card" aria-label="Sample journal entry preview">
            <div className="landing-preview-header">
              <div className="landing-preview-date">
                <Icon name="calendar" size={15} color="var(--primary)" aria-hidden="true" />
                <span>Today · 8:30 PM</span>
              </div>
              <span className="landing-preview-streak">
                <Icon name="streak" size={14} color="var(--primary)" aria-hidden="true" />
                7-day streak
              </span>
            </div>

            <h2 className="landing-preview-title">Quiet evening reflection</h2>

            <p className="landing-preview-body">
              Took a slow walk after work and left my phone in my pocket. Noticed how
              clear my head feels when I take ten minutes to write things down before the
              day ends.
            </p>

            <div className="landing-preview-footer">
              <span className="landing-mood-chip">
                <Icon name="leaf" size={14} color="#8FA78A" aria-hidden="true" />
                Calm
              </span>
              <div className="landing-tag-group">
                <span className="landing-tag">#gratitude</span>
                <span className="landing-tag">#evening</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Features Section */}
      <section className="landing-section">
        <FadeIn className="landing-section-header" reveal>
          <h2>Designed for clarity and peace of mind</h2>
          <p>
            Everything you need to preserve your everyday moments—without unnecessary
            complexity.
          </p>
        </FadeIn>

        <div className="landing-features-grid">
          {FEATURES.map((feature, index) => (
            <FadeIn
              key={feature.title}
              className="landing-feature-card"
              delay={index * 70}
              reveal
            >
              <div className="landing-feature-icon">
                <Icon name={feature.icon} size={22} color="var(--primary)" aria-hidden="true" />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="landing-section">
        <FadeIn className="landing-steps-box" reveal>
          <div className="landing-section-header" style={{ marginBottom: '2rem' }}>
            <h2>Simple from your very first entry</h2>
            <p>Start writing in seconds and turn quiet moments into lasting memories.</p>
          </div>

          <div className="landing-steps-grid">
            {STEPS.map((step) => (
              <div key={step.number} className="landing-step-item">
                <span className="landing-step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Closing CTA Section */}
      <section className="landing-section">
        <FadeIn className="landing-cta-banner" reveal>
          <div>
            <h2>Begin your journaling habit today.</h2>
            <p>
              Keep your thoughts, moods, and memories organized in one calm space.
            </p>
          </div>
          <Link
            to={user ? '/dashboard' : '/register'}
            className="btn btn-primary pressable landing-btn-lg"
          >
            <span>{user ? 'Go to Dashboard' : 'Create Your Journal'}</span>
            <Icon name="next" size={18} color="#ffffff" aria-hidden="true" />
          </Link>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <Icon name="diary" size={18} color="var(--primary)" aria-hidden="true" />
          <span>MyDiary</span>
        </div>
        <p className="landing-footer-copy">
          © {new Date().getFullYear()} MyDiary. Your private sanctuary for thoughts and memories.
        </p>
        <div className="landing-footer-links">
          {user ? (
            <Link to="/dashboard">Dashboard</Link>
          ) : (
            <>
              <Link to="/login">Sign In</Link>
              <Link to="/register">Get Started</Link>
            </>
          )}
        </div>
      </footer>
    </div>
  );
};
