"use client";

import Image from "next/image";
import { ChatAssistant } from "@/components/chat-assistant";
import { adventurePackages, destinations } from "@/lib/adventure-data";

const heroImage =
  "https://v2studio.greedyadventures.com/api/public/media/a5a2973f-250e-436b-b902-6210f75ea653";

export default function HomePage() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Greedy Adventures home">
          <span className="brand-mark">G</span>
          <span>greedy<br />adventures</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#destinations">Destinations</a>
          <a href="#why-greedy">Why Greedy</a>
          <a href="#first-jump">Your first jump</a>
        </nav>
        <button
          className="header-cta"
          onClick={() => window.dispatchEvent(new Event("open-greedy-chat"))}
          type="button"
        >
          Ask the crew <span aria-hidden="true">↗</span>
        </button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">THAILAND · INDIA · BEYOND</p>
          <h1>Find your kind of adventure.</h1>
          <p className="hero-description">
            Your first jump starts with a few good questions. Explore tandem
            skydiving, compare the experiences and let the crew help you plan
            the day.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#destinations">
              Explore destinations <span aria-hidden="true">↗</span>
            </a>
            <button
              className="button button-light"
              onClick={() => window.dispatchEvent(new Event("open-greedy-chat"))}
              type="button"
            >
              Ask the jump guide
            </button>
          </div>
          <div className="hero-note">
            <span className="note-dot" />
            No experience needed for a tandem jump
          </div>
        </div>

        <div className="hero-visual">
          <Image
            alt="Tandem skydivers leaving an aircraft above the landscape"
            className="hero-image"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 54vw"
            src={heroImage}
            unoptimized
          />
          <div className="photo-caption">
            <span>THE WORLD LOOKS DIFFERENT FROM UP HERE</span>
            <span>01 / 03</span>
          </div>
          <div className="altitude-stamp">
            <strong>13,000</strong>
            <span>FEET ABOVE THE GULF</span>
          </div>
        </div>
      </section>

      <section className="trust-strip" id="why-greedy">
        <div><span className="trust-number">01</span><strong>Vetted dropzones</strong><p>Licensed. Rated. Checked.</p></div>
        <div><span className="trust-number">02</span><strong>Pick your date</strong><p>The crew confirms your slot.</p></div>
        <div><span className="trust-number">03</span><strong>Clear pricing</strong><p>The price you see, no surprises.</p></div>
        <div><span className="trust-number">04</span><strong>Weather-aware plans</strong><p>Reschedule options when weather intervenes.</p></div>
      </section>

      <section className="destinations-section" id="destinations">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHERE DOES YOUR ADVENTURE BEGIN?</p>
            <h2>Two places. One unforgettable first jump.</h2>
          </div>
          <p>
            Start with the sea or the hills. Compare the locations and ask the
            guide which experience fits your plans.
          </p>
        </div>
        <div className="destination-grid">
          {destinations.map((destination, index) => (
            <a
              className="destination-card"
              href={destination.experienceUrl}
              key={destination.id}
              rel="noreferrer"
              target="_blank"
            >
              <div className="destination-photo">
                <Image
                  alt={destination.imageAlt}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  src={destination.image}
                  unoptimized
                />
                <span className="destination-index">0{index + 1}</span>
                <span className="destination-arrow">↗</span>
              </div>
              <div className="destination-info">
                <div>
                  <p>{destination.country}</p>
                  <h3>{destination.name}</h3>
                </div>
                <div className="destination-facts">
                  <span>{destination.altitude}</span>
                  <span>From {destination.startingPrice}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="first-jump-section" id="first-jump">
        <div className="first-jump-copy">
          <p className="eyebrow">ROOM FOR YOUR FIRST TIME</p>
          <h2>A little nervous? That is a perfectly good place to start.</h2>
          <p>
            You do not need previous skydiving experience. A tandem instructor
            guides the jump after a ground briefing. Ask about the aircraft,
            equipment, filming options or what to expect on the day.
          </p>
          <button
            className="button button-dark"
            onClick={() => window.dispatchEvent(new Event("open-greedy-chat"))}
            type="button"
          >
            Talk to the jump guide <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="first-jump-aside">
          <p className="eyebrow">A FEW EXPERIENCES TO EXPLORE</p>
          <ul>
            {adventurePackages.slice(0, 3).map((item) => (
              <li key={item.id}>
                <span>{item.location}</span>
                <strong>{item.name}</strong>
                <span>{item.displayPrice}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand brand-footer" href="#">
          <span className="brand-mark">G</span>
          <span>greedy<br />adventures</span>
        </a>
        <p>One jump changed everything. The feeling stayed.</p>
        <a href="https://greedyadventures.com" rel="noreferrer" target="_blank">
          Visit greedyadventures.com ↗
        </a>
        <small>© 2026 Greedy Adventures · Demo assistant</small>
      </footer>

      <ChatAssistant />
    </main>
  );
}
