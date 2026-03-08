import { state } from '../data/state.js';
import { navigate } from '../router.js';

export function renderFriends(container) {
    const friends = state.get('friends');
    const reqs = state.get('friendRequests');

    container.innerHTML = `
    <div class="anim-fade-in">
      <div class="friends-header">
        <h1>👥 Friends</h1>
        <button class="btn btn-primary btn-sm">➕ Add Friend</button>
      </div>

      <div class="friends-grid">
        <div>
          <div class="section-title">Friends (${friends.length})</div>
          <div class="friends-list stagger">
            ${friends.map(f => `
              <div class="friend-card">
                <div class="avatar avatar-sm" style="${f.online ? 'box-shadow:0 0 0 2px var(--accent-green)' : ''}">${f.avatar}</div>
                <div class="friend-info">
                  <div class="friend-name">
                    ${f.name}
                    ${f.online ? '<span class="online-dot"></span>' : '<span class="offline-dot"></span>'}
                  </div>
                  <div class="friend-status">Level ${f.level} • 🔥 ${f.streak} streak • ⚡${f.xp.toLocaleString()} XP</div>
                </div>
                <div class="friend-actions">
                  <button class="btn btn-sm btn-primary friend-challenge" data-name="${f.name}">⚔️</button>
                  <button class="btn btn-sm btn-secondary">👤</button>
                </div>
              </div>
            `).join('')}
          </div>

          ${reqs.length > 0 ? `
            <div class="friend-requests">
              <div class="section-title" style="margin-top:24px">📩 Friend Requests (${reqs.length})</div>
              ${reqs.map(r => `
                <div class="friend-request">
                  <div class="avatar avatar-sm">${r.name[0]}</div>
                  <div class="fr-info">
                    <div class="fr-name">${r.name}</div>
                    <div class="fr-mutual">${r.mutualFriends} mutual friends</div>
                  </div>
                  <div class="fr-actions">
                    <button class="btn btn-sm btn-success">✓</button>
                    <button class="btn btn-sm btn-secondary">✕</button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div>
          <div class="section-title">📰 Activity Feed</div>
          <div class="activity-feed stagger">
            <div class="activity-item">
              <span class="activity-icon">⚔️</span>
              <div>
                <div class="activity-text"><strong>Alice</strong> defeated <strong>Bob</strong> in a Sorting battle</div>
                <div class="activity-time">5 minutes ago</div>
              </div>
            </div>
            <div class="activity-item">
              <span class="activity-icon">🔥</span>
              <div>
                <div class="activity-text"><strong>Eve</strong> reached a <strong>30-day streak!</strong></div>
                <div class="activity-time">1 hour ago</div>
              </div>
            </div>
            <div class="activity-item">
              <span class="activity-icon">📚</span>
              <div>
                <div class="activity-text"><strong>Cara</strong> completed the <strong>Binary Trees</strong> module</div>
                <div class="activity-time">2 hours ago</div>
              </div>
            </div>
            <div class="activity-item">
              <span class="activity-icon">🏆</span>
              <div>
                <div class="activity-text"><strong>Alice</strong> reached <strong>Level 15!</strong></div>
                <div class="activity-time">3 hours ago</div>
              </div>
            </div>
            <div class="activity-item">
              <span class="activity-icon">⚡</span>
              <div>
                <div class="activity-text"><strong>Bob</strong> earned the <strong>Quick Draw</strong> achievement</div>
                <div class="activity-time">5 hours ago</div>
              </div>
            </div>
            <div class="activity-item">
              <span class="activity-icon">⚔️</span>
              <div>
                <div class="activity-text"><strong>Dan</strong> challenged <strong>Cara</strong> to a DP battle</div>
                <div class="activity-time">6 hours ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

    container.querySelectorAll('.friend-challenge').forEach(btn => {
        btn.addEventListener('click', () => navigate('/battle'));
    });
}
