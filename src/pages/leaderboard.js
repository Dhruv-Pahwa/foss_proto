import { state } from '../data/state.js';

export function renderLeaderboard(container) {
    const lb = state.get('leaderboard');
    const top3 = lb.slice(0, 3);
    const rest = lb.slice(3);

    container.innerHTML = `
    <div class="anim-fade-in">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
        <h1 style="font-size:1.8rem;font-weight:800">🏆 Leaderboard</h1>
        <div class="lb-tabs">
          <button class="lb-tab active">Global</button>
          <button class="lb-tab">Friends</button>
          <button class="lb-tab">Weekly</button>
        </div>
      </div>

      <div class="lb-podium stagger">
        ${[1, 0, 2].map(i => {
        const p = top3[i]; if (!p) return '';
        const cls = i === 0 ? 'podium-1st' : i === 1 ? 'podium-2nd' : 'podium-3rd';
        const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉';
        return `
            <div class="podium-item ${cls}">
              <div class="podium-avatar avatar${i === 0 ? ' avatar-lg' : ''}">${p.avatar}</div>
              <div class="podium-name">${p.name}</div>
              <div class="podium-xp">⚡ ${p.xp.toLocaleString()} XP</div>
              <div class="podium-bar">${medal}</div>
            </div>
          `;
    }).join('')}
      </div>

      <div class="lb-list stagger">
        ${rest.map((p, i) => `
          <div class="lb-row${p.isUser ? ' current-user' : ''}">
            <span class="rank">#${i + 4}</span>
            <div class="lb-user-info">
              <div class="avatar avatar-sm">${p.avatar}</div>
              <div>
                <div class="lb-user-name">${p.name}${p.isUser ? ' (You)' : ''}</div>
                <div class="lb-user-level">Level ${p.level}</div>
              </div>
            </div>
            <div class="lb-stat">
              <div class="lb-stat-val" style="color:var(--accent-amber)">⚡ ${p.xp.toLocaleString()}</div>
              <div class="lb-stat-label">XP</div>
            </div>
            <div class="lb-stat">
              <div class="lb-stat-val">${p.winRate}%</div>
              <div class="lb-stat-label">Win Rate</div>
            </div>
            <div class="lb-stat">
              <div class="lb-stat-val" style="color:var(--accent-amber)">🔥 ${p.streak}</div>
              <div class="lb-stat-label">Streak</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}
