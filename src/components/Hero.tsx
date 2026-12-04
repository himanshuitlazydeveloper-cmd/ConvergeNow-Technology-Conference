/**
 * Hero Section - Introduction
 * Displays the main headline, description, and CSS Grid illustration
 */

'use client';

import { useEffect, useRef } from 'react';

interface HeroProps {
  onStartPracticing: () => void;
}

export default function Hero({ onStartPracticing }: HeroProps) {
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.hero-content > *');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-content">
        <h1 id="hero-title" className="hero-title">
          Master <span className="grad-text">CSS Grid</span> Through Practice
        </h1>
        <p className="hero-subtitle">
          Learn CSS Grid through three practical exercises. Explore examples, understand layouts and record
          your practice progress.
        </p>
        <p className="hero-description">
          CSS Grid is a powerful 2-dimensional layout system that makes complex layouts simple. These three
          exercises cover the fundamental patterns you&#39;ll use every day.
        </p>
        <button
          onClick={onStartPracticing}
          className="btn btn-primary hero-cta"
          aria-label="Start practicing CSS Grid exercises"
        >
          Start Practicing
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>

        <div className="hero-illustration" aria-hidden="true">
          <div className="hero-grid-demo">
            <div className="hero-grid-cell" style={{ gridColumn: 'span 2' }}>
              grid-column: 1 / -1
            </div>
            <div className="hero-grid-cell">Item 2</div>
            <div className="hero-grid-cell">Item 3</div>
            <div className="hero-grid-cell">Item 4</div>
            <div className="hero-grid-cell">Item 5</div>
            <div className="hero-grid-cell">Item 6</div>
          </div>
        </div>

        <div className="hero-scroll-indicator" ref={scrollIndicatorRef} aria-hidden="true">
          <span>Scroll to explore</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}