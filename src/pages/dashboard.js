import { state } from '../data/state.js';
import { navigate } from '../router.js';

export function renderDashboard(container) {
    const u = state.get('user');
    const lb = state.get('leaderboard').slice(0, 5);
    const hm = state.get('heatmapData');
    const xpPct = Math.round((u.xp / u.xpToNext) * 100);

    container.innerHTML = `
    <div class="dashboard-grid stagger">
      <div class="welcome-banner full-width">
        <div>
          <h2>Welcome back, ${u.name}! 👋</h2>
          <p>Keep the momentum going — you're on a roll!</p>
          <button class="btn btn-primary" id="dash-continue">📖 Continue Learning</button>
        </div>
        <div class="streak-display">
          <div>
            <div class="streak-number">🔥 ${u.streak}</div>
            <div class="streak-label">Day Streak</div>
          </div>
        </div>
      </div>

      <div class="full-width">
        <div class="stat-cards stagger">
          <div class="stat-card">
            <div class="stat-icon">⚡</div>
            <div class="stat-value" style="color:var(--accent-amber)">${u.xp.toLocaleString()}</div>
            <div class="stat-label">Total XP</div>
            <div class="progress-bar" style="margin-top:8px"><div class="progress-bar-fill" style="width:${xpPct}%"></div></div>
            <div style="font-size:0.7rem;color:var(--text-muted);margin-top:4px">Level ${u.level} • ${u.xp}/${u.xpToNext} XP</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">⚔️</div>
            <div class="stat-value" style="color:var(--accent-green)">${u.battlesWon}</div>
            <div class="stat-label">Battles Won</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📚</div>
            <div class="stat-value" style="color:var(--accent-blue)">${u.lessonsCompleted}</div>
            <div class="stat-label">Lessons Done</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">🏅</div>
            <div class="stat-value" style="color:var(--accent-purple)">${u.longestStreak}</div>
            <div class="stat-label">Longest Streak</div>
          </div>
        </div>
      </div>

      <div class="card full-width">
        <div class="section-title">📅 Activity Heatmap</div>
        <div class="heatmap-container">
          <div class="heatmap">${hm.map(v => `<div class="heatmap-cell${v ? ' l' + v : ''}"></div>`).join('')}</div>
        </div>
      </div>

      <div class="quick-battle-card">
        <h3>⚡ Quick Battle</h3>
        <p>Jump into a coding duel right now!</p>
        <button class="btn btn-success" id="dash-battle">🎮 Find Opponent</button>
      </div>

      <div class="card">
        <div class="section-title">🏆 Friend Leaderboard</div>
        <div class="mini-leaderboard">
          ${lb.map((f, i) => `
            <div class="lb-item">
              <span class="lb-rank">${i + 1}</span>
              <div class="avatar avatar-sm">${f.avatar}</div>
              <span class="lb-name${f.isUser ? ' style="color:var(--accent-blue)"' : ''}">${f.name}${f.isUser ? ' (You)' : ''}</span>
              <span class="lb-xp">⚡${f.xp.toLocaleString()}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="section-title">🔄 Due for Review</div>
        <div class="review-cards">
          <div class="review-item"><span class="review-topic">🔗 Linked List Reversal</span><span class="review-due badge badge-amber">Due today</span></div>
          <div class="review-item"><span class="review-topic">🌳 BST Insertion</span><span class="review-due badge badge-amber">Due today</span></div>
          <div class="review-item"><span class="review-topic">📊 Sliding Window</span><span class="review-due badge badge-blue">Tomorrow</span></div>
          <div class="review-item"><span class="review-topic">#️⃣ Hash Collisions</span><span class="review-due badge badge-blue">In 2 days</span></div>
        </div>
      </div>

      <div class="card">
        <div class="section-title">📈 Recent Battles</div>
        <div class="review-cards">
          ${state.get('battleHistory').slice(0, 3).map(b => `
            <div class="review-item">
              <span class="badge ${b.result === 'win' ? 'badge-green' : 'badge-rose'}">${b.result}</span>
              <span class="review-topic">vs ${b.opponent}</span>
              <span style="font-size:0.8rem;font-weight:600;color:${b.xp > 0 ? 'var(--accent-green)' : 'var(--accent-rose)'}">
                ${b.xp > 0 ? '+' : ''}${b.xp} XP
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

    document.getElementById('dash-continue').addEventListener('click', () => navigate('/learn'));
    document.getElementById('dash-battle').addEventListener('click', () => navigate('/battle'));
}
