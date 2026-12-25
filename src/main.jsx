
import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <div className="app">
      <header>
        <div className="brand">
          <span className="logo">LW</span>
          <div>
            <h2>Little Wonder</h2>
            <p>Publishing Assistant</p>
          </div>
        </div>
        <span className="version">VERSION 1.0</span>
      </header>

      <main>
        <section className="welcome">
          <p className="eyebrow">YOUR PUBLISHING PARTNER</p>
          <h1>Turn your book idea<br />into a published reality.</h1>
          <p>Everything you need to research, create and publish your next book.</p>
        </section>

        <section className="dashboard">
          <div className="section-heading">
            <div>
              <h2>Start a new book</h2>
              <p>Tell us about your publishing project.</p>
            </div>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Your book project details have been entered. AI generation will be connected in a later step.');
          }}>
            <label>Book title or working title</label>
            <input placeholder="Enter your book title..." />

            <label>What is your book about?</label>
            <textarea placeholder="Describe your book idea..." rows="4" />

            <div className="form-grid">
              <div>
                <label>Target audience</label>
                <select>
                  <option>General readers</option>
                  <option>Children</option>
                  <option>Young adults</option>
                  <option>Adults</option>
                  <option>Professionals</option>
                </select>
              </div>
              <div>
                <label>Book category</label>
                <select>
                  <option>Non-fiction</option>
                  <option>Fiction</option>
                  <option>Children's books</option>
                  <option>Educational</option>
                  <option>Activity books</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <label>Publishing platform</label>
            <select>
              <option>Amazon KDP</option>
              <option>IngramSpark</option>
              <option>Other platform</option>
              <option>Multiple platforms</option>
              <option>Not decided yet</option>
            </select>

            <button type="submit">Start my publishing project →</button>
          </form>
        </section>
      </main>

      <footer>BIG DREAMS. BETTER BOOKS. LITTLE WONDER.</footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
