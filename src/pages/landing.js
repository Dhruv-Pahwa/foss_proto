import { navigate } from '../router.js';

export function renderLanding() {
    const content = document.getElementById('app');
    content.innerHTML = `
    <div class="app-landing">
      <nav class="landing-nav">
        <div class="nav-brand">
          <div class="logo-icon">⚔️</div>
          CodeArena
        </div>
        <div class="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#community">Community</a>
        </div>
        <div class="nav-actions">
          <button class="btn btn-secondary" id="login-btn">Log In</button>
          <button class="btn btn-primary" id="signup-btn">Start Learning →</button>
        </div>
      </nav>

      <section class="hero">
        <div class="hero-code">function learn() {\n  while (true) {\n    study(topic);\n    battle(opponent);\n    if (won) xp += reward;\n    streak++;\n    level = calcLevel(xp);\n  }\n}\n\nclass CodeWarrior {\n  constructor(name) {\n    this.name = name;\n    this.skills = [];\n    this.rank = 'Rookie';\n  }\n  \n  challenge(opponent) {\n    return battle(this, opponent);\n  }\n}</div>
        <div class="hero-content">
          <div class="hero-badge">🚀 The future of CS learning is here</div>
          <h1>Learn CS.<br><span class="gradient-text">Battle Friends.<br>Level Up.</span></h1>
          <p>Turn micro-lessons into competitive coding battles. Build consistency, motivation, and mastery through gamified learning.</p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" id="hero-start">⚡ Start Your Journey</button>
            <button class="btn btn-secondary btn-lg" id="hero-demo">🎮 Try a Battle</button>
          </div>
          <div class="hero-stats">
            <div class="stat"><div class="stat-value blue" data-count="10000">10K+</div><div class="stat-label">Active Learners</div></div>
            <div class="stat"><div class="stat-value green" data-count="50000">50K+</div><div class="stat-label">Battles Fought</div></div>
            <div class="stat"><div class="stat-value purple" data-count="200">200+</div><div class="stat-label">Lessons</div></div>
          </div>
        </div>
      </section>

      <section class="features-section" id="features">
        <div class="section-header">
          <h2>Why CodeArena?</h2>
          <p>Everything you need to master CS, in one platform.</p>
        </div>
        <div class="features-grid stagger">
          <div class="feature-card">
            <div class="icon" style="background:var(--accent-blue-glow)">📖</div>
            <h3>Bite-Sized Lessons</h3>
            <p>5-minute micro-lessons that break complex CS concepts into digestible chunks. Learn at your own pace, anywhere.</p>
          </div>
          <div class="feature-card">
            <div class="icon" style="background:var(--accent-green-glow)">⚔️</div>
            <h3>Real-Time Battles</h3>
            <p>Challenge friends or fight bots in timed coding duels. Apply what you learned under pressure.</p>
          </div>
          <div class="feature-card">
            <div class="icon" style="background:var(--accent-purple-glow)">🧠</div>
            <h3>Smart Repetition</h3>
            <p>Our spaced repetition engine resurfaces weak topics automatically, ensuring long-term retention.</p>
          </div>
          <div class="feature-card">
            <div class="icon" style="background:rgba(245,158,11,0.15)">🏆</div>
            <h3>Social Competition</h3>
            <p>Friend leaderboards, daily streaks, and direct challenges create accountability and motivation.</p>
          </div>
        </div>
      </section>

      <section class="features-section" id="how-it-works">
        <div class="section-header">
          <h2>The Learning Loop</h2>
          <p>Learn → Compete → Improve → Repeat</p>
        </div>
        <div class="features-grid stagger">
          <div class="feature-card">
            <div class="icon" style="background:var(--accent-blue-glow)">1️⃣</div>
            <h3>Learn a Concept</h3>
            <p>Pick a micro-lesson on arrays, sorting, trees, or any CS topic. Read the theory, study the code.</p>
          </div>
          <div class="feature-card">
            <div class="icon" style="background:var(--accent-green-glow)">2️⃣</div>
            <h3>Take the Quiz</h3>
            <p>Test your understanding with interactive quizzes right after the lesson. Earn XP for correct answers.</p>
          </div>
          <div class="feature-card">
            <div class="icon" style="background:var(--accent-purple-glow)">3️⃣</div>
            <h3>Battle an Opponent</h3>
            <p>Enter the arena and solve problems faster than your opponent. Win battles to climb the leaderboard.</p>
          </div>
          <div class="feature-card">
            <div class="icon" style="background:rgba(245,158,11,0.15)">4️⃣</div>
            <h3>Track & Repeat</h3>
            <p>Review your progress, maintain your streak, and let spaced repetition guide what to learn next.</p>
          </div>
        </div>
      </section>

      <section class="cta-section">
        <h2>Ready to <span class="gradient-text">Level Up</span>?</h2>
        <p>Join thousands of developers who are learning CS the fun way.</p>
        <button class="btn btn-primary btn-lg" id="cta-start">🚀 Get Started Free</button>
      </section>

      <footer class="landing-footer">
        <span>© 2026 CodeArena. All rights reserved.</span>
        <span>Built with ⚡ for developers</span>
      </footer>
    </div>
  `;

    document.getElementById('login-btn').addEventListener('click', () => navigate('/dashboard'));
    document.getElementById('signup-btn').addEventListener('click', () => navigate('/dashboard'));
    document.getElementById('hero-start').addEventListener('click', () => navigate('/dashboard'));
    document.getElementById('hero-demo').addEventListener('click', () => navigate('/battle'));
    document.getElementById('cta-start').addEventListener('click', () => navigate('/dashboard'));
}
