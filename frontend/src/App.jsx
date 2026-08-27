import { useState } from "react";
import SkillForm from "./components/SkillForm";
import { analyzeCareer } from "./services/api";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async (skills) => {
    setLoading(true);
    setError("");

    try {
      const data = await analyzeCareer(skills);

      console.log("Career analysis:", data);

      setResult(data);
    } catch (error) {
      console.error("Analysis failed:", error);
      setError("Unable to analyze your skills. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* ================= NAVBAR ================= */}

      <nav className="navbar">
        <div className="logo">
          Career<span>Lens</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#how-it-works">How it works</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <main>
        {/* ================= HERO ================= */}

        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">AI-POWERED CAREER GUIDANCE</p>

            <h1>
              Find the career
              <br />
              that fits <span>you.</span>
            </h1>

            <p className="hero-description">
              Career Lens analyzes your skills and interests to discover
              suitable career paths, identify skill gaps, and create a
              personalized learning roadmap.
            </p>

            <SkillForm onAnalyze={handleAnalyze} />

            {loading && (
              <p className="loading-message">
                Analyzing your career profile...
              </p>
            )}

            {error && (
              <p className="error-message">
                {error}
              </p>
            )}
          </div>

          {/* ================= CAREER MATCH CARD ================= */}

          <div className="hero-visual">
            <div className="lens-card">
              <div className="lens-icon">◉</div>

              <h3>Career Match</h3>

              <div className="match-score">
                {result ? `${result.match_score}%` : "87%"}
              </div>

              <p>
                {result ? result.career : "Data Scientist"}
              </p>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{
                    width: `${result ? result.match_score : 87}%`,
                  }}
                ></div>
              </div>

              <small>Based on your current skills</small>
            </div>
          </div>
        </section>

        {/* ================= RESULTS ================= */}

        {result && (
          <section className="results-section">
            <div className="section-heading">
              <p className="eyebrow">YOUR SKILL GAP</p>

              <h2>What you should learn next.</h2>

              <p className="hero-description">
                Based on your current skills, Career Lens recommends{" "}
                <strong>{result.career}</strong> as your best career match.
              </p>
            </div>

            {/* ================= SKILLS ================= */}

            <div className="skills-overview">
              <div className="skills-card">
                <div className="skills-card-title">
                  <span>✓</span>
                  Skills you have
                </div>

                <div className="skill-tags">
                  {result.matched_skills.length > 0 ? (
                    result.matched_skills.map((skill) => (
                      <span
                        className="skill-tag matched"
                        key={skill}
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="no-gap">
                      No matching skills yet.
                    </span>
                  )}
                </div>
              </div>

              <div className="skills-card">
                <div className="skills-card-title">
                  <span>+</span>
                  Skills to improve
                </div>

                <div className="skill-tags">
                  {result.missing_skills.length > 0 ? (
                    result.missing_skills.map((skill) => (
                      <span
                        className="skill-tag missing"
                        key={skill}
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="no-gap">
                      You already have all the required skills!
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* ================= CAREER COMPARISON ================= */}

            {result.career_matches &&
              result.career_matches.length > 0 && (
                <div className="career-comparison">
                  <div className="roadmap-heading">
                    <p className="eyebrow">CAREER COMPARISON</p>

                    <h2>Explore your best career matches.</h2>
                  </div>

                  <div className="career-match-list">
                    {result.career_matches.map((match, index) => (
                      <div
                        className={`career-match-card ${
                          index === 0 ? "top-match" : ""
                        }`}
                        key={match.career}
                      >
                        <div className="career-match-info">
                          <span className="career-rank">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <div>
                            <h3>{match.career}</h3>

                            {index === 0 && (
                              <span className="best-match-label">
                                Best Match
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="career-match-score">
                          <strong>{match.match_score}%</strong>

                          <div className="career-progress">
                            <div
                              className="career-progress-fill"
                              style={{
                                width: `${match.match_score}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* ================= ROADMAP ================= */}

            {result.roadmap && result.roadmap.length > 0 && (
              <div className="roadmap-section">
                <div className="roadmap-heading">
                  <p className="eyebrow">PERSONALIZED ROADMAP</p>

                  <h2>
                    Your path to becoming a {result.career}.
                  </h2>
                </div>

                <div className="roadmap-list">
                  {result.roadmap.map((item, index) => (
                    <div
                      className="roadmap-card"
                      key={item.skill}
                    >
                      <div className="roadmap-number">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="roadmap-content">
                        <h3>{item.skill}</h3>

                        <p>{item.recommendation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ================= SUMMARY ================= */}

            <div className="result-summary">
              Based on your current skills, Career Lens recommends{" "}
              <strong>{result.career}</strong> as your best career match
              with a <strong>{result.match_score}%</strong> match.
            </div>
          </section>
        )}

        {/* ================= HOW IT WORKS ================= */}

        <section className="features" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">HOW IT WORKS</p>

            <h2>Your career journey, simplified.</h2>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-number">01</div>

              <h3>Analyze</h3>

              <p>
                Tell Career Lens about your skills, interests, and
                experience.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-number">02</div>

              <h3>Discover</h3>

              <p>
                Our career matching system finds career paths that
                match your profile.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-number">03</div>

              <h3>Improve</h3>

              <p>
                Discover missing skills and get a personalized
                learning path.
              </p>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}

        <section className="features" id="about">
          <div className="section-heading">
            <p className="eyebrow">ABOUT CAREER LENS</p>

            <h2>
              Turn your skills into your next opportunity.
            </h2>

            <p className="hero-description">
              Career Lens is a full-stack career recommendation
              application built with React and FastAPI. It analyzes
              a user's current skills, compares them against multiple
              career paths, identifies skill gaps, and generates a
              personalized learning roadmap.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;