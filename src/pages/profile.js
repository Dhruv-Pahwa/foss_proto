import { state } from '../data/state.js';

export function renderProfile(container) {
    const u = state.get('user');
    const achs = state.get('achievements');
    const bh = state.get('battleHistory');
    const xpPct = Math.round((u.xp / u.xpToNext) * 100);
    const skills = u.skills;

    // Build radar chart points
    const skillNames = ['Arrays', 'Linked Lists', 'Sorting', 'Trees', 'Graphs', 'DP'];
    const skillVals = [skills.arrays, skills.linkedLists, skills.sorting, skills.trees, skills.graphs, skills.dp];
    const cx = 125, cy = 125, r = 90;
    const points = skillVals.map((v, i) => {
        const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
        const dist = (v / 100) * r;
        return `${cx + dist * Math.cos(angle)},${cy + dist * Math.sin(angle)}`;
    }).join(' ');
    const labelPos = skillNames.map((_, i) => {
        const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
        return { x: cx + (r + 20) * Math.cos(angle), y: cy + (r + 20) * Math.sin(angle) };
    });

    container.innerHTML = `
    <div class="anim-fade-in">
      <div class="profile-header-card">
        <div class="profile-avatar-section">
          <div class="profile-avatar">${u.avatar}</div>
          <div class="profile-title-badge">🏅 ${u.title}</div>
        </div>
        <div class="profile-info" style="flex:1">
          <h1>${u.name}</h1>
          <div class="profile-username">${u.username}</div>
          <p class="profile-bio">${u.bio}</p>
        </div>
        <div class="profile-xp-section">
          <div class="profile-level">${u.level}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">LEVEL</div>
          <div class="profile-xp-bar"><div class="profile-xp-bar-fill" style="width:${xpPct}%"></div></div>
          <div style="font-size:0.7rem;color:var(--text-muted);margin-top:4px">${u.xp} / ${u.xpToNext} XP</div>
        </div>
      </div>

      <div class="profile-stats-grid stagger">
        <div class="profile-stat-card"><div class="stat-icon">⚡</div><div class="stat-value" style="color:var(--accent-amber)">${u.xp.toLocaleString()}</div><div class="stat-label">Total XP</div></div>
        <div class="profile-stat-card"><div class="stat-icon">⚔️</div><div class="stat-value" style="color:var(--accent-green)">${u.battlesWon}</div><div class="stat-label">Battles Won</div></div>
        <div class="profile-stat-card"><div class="stat-icon">📚</div><div class="stat-value" style="color:var(--accent-blue)">${u.lessonsCompleted}</div><div class="stat-label">Lessons Done</div></div>
        <div class="profile-stat-card"><div class="stat-icon">🔥</div><div class="stat-value" style="color:var(--accent-amber)">${u.streak}</div><div class="stat-label">Current Streak</div></div>
        <div class="profile-stat-card"><div class="stat-icon">🏅</div><div class="stat-value" style="color:var(--accent-purple)">${u.longestStreak}</div><div class="stat-label">Longest Streak</div></div>
        <div class="profile-stat-card"><div class="stat-icon">📊</div><div class="stat-value">${Math.round((u.battlesWon / (u.battlesWon + u.battlesLost)) * 100)}%</div><div class="stat-label">Win Rate</div></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
        <div class="card">
          <div class="section-title">🎯 Skill Radar</div>
          <svg class="skill-radar" viewBox="0 0 250 250">
            ${[20, 40, 60, 80, 100].map(pct => {
        const rr = (pct / 100) * r;
        return `<circle class="radar-bg" cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="rgba(255,255,255,0.06)"/>`;
    }).join('')}
            <polygon class="radar-shape" points="${points}" />
            ${labelPos.map((p, i) => `<text class="radar-label" x="${p.x}" y="${p.y}" text-anchor="middle" dominant-baseline="middle">${skillNames[i]}</text>`).join('')}
            ${skillVals.map((v, i) => {
        const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
        const dist = (v / 100) * r;
        return `<circle cx="${cx + dist * Math.cos(angle)}" cy="${cy + dist * Math.sin(angle)}" r="4" fill="var(--accent-blue)" />`;
    }).join('')}
          </svg>
        </div>

        <div class="card">
          <div class="section-title">🏆 Achievements</div>
          <div class="achievements-grid">
            ${achs.map(a => `
              <div class="achievement${a.unlocked ? '' : ' locked'}" title="${a.desc}">
                <div class="ach-icon">${a.icon}</div>
                <div class="ach-name">${a.name}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:24px">
        <div class="section-title">⚔️ Battle History</div>
        <div class="battle-history stagger">
          ${bh.map(b => `
            <div class="battle-history-item">
              <span class="bh-result ${b.result}">${b.result.toUpperCase()}</span>
              <div class="bh-opponent">
                <div class="bh-opponent-name">vs ${b.opponent}</div>
                <div class="bh-topic">${b.topic} • ${b.time}</div>
              </div>
              <span class="bh-xp ${b.xp > 0 ? 'positive' : 'negative'}">${b.xp > 0 ? '+' : ''}${b.xp} XP</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
