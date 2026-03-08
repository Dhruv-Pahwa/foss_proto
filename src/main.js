import './style.css';
import { route, startRouter, navigate, getCurrentRoute } from './router.js';
import { state } from './data/state.js';
import { renderLanding } from './pages/landing.js';
import { renderDashboard } from './pages/dashboard.js';
import { renderLearn } from './pages/learn.js';
import { renderLesson } from './pages/lesson.js';
import { renderBattle } from './pages/battle.js';
import { renderLeaderboard } from './pages/leaderboard.js';
import { renderProfile } from './pages/profile.js';
import { renderFriends } from './pages/friends.js';

const navItems = [
  { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { path: '/learn', icon: '📖', label: 'Learn' },
  { path: '/battle', icon: '⚔️', label: 'Battle' },
  { path: '/leaderboard', icon: '🏆', label: 'Leaderboard' },
  { path: '/profile', icon: '👤', label: 'Profile' },
  { path: '/friends', icon: '👥', label: 'Friends' },
];

const pageNames = {
  '/dashboard': 'Dashboard',
  '/learn': 'Learn',
  '/lesson': 'Lesson',
  '/battle': 'Battle Arena',
  '/leaderboard': 'Leaderboard',
  '/profile': 'Profile',
  '/friends': 'Friends',
};

function renderShell(pageRenderer) {
  const app = document.getElementById('app');
  const u = state.get('user');
  const currentPath = '/' + (window.location.hash.slice(1).split('/')[1] || 'dashboard');
  const pageName = pageNames[currentPath] || 'CodeArena';
  const xpPct = Math.round((u.xp / u.xpToNext) * 100);

  app.innerHTML = `
    <div class="app-shell">
      <div class="sidebar-overlay" id="sidebar-overlay"></div>
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-logo">
          <div class="logo-icon">⚔️</div>
          <span>CodeArena</span>
        </div>
        <nav class="sidebar-nav">
          ${navItems.map(n => `
            <a href="#${n.path}" class="${currentPath === n.path ? 'active' : ''}">
              <span class="nav-icon">${n.icon}</span>
              ${n.label}
            </a>
          `).join('')}
        </nav>
        <div class="sidebar-footer">
          <div class="avatar avatar-sm">${u.avatar}</div>
          <div class="user-info">
            <div class="user-name">${u.name}</div>
            <div class="user-level">Level ${u.level} • ${xpPct}%</div>
          </div>
        </div>
      </aside>

      <div class="main-content">
        <header class="topbar">
          <div class="topbar-left">
            <button class="menu-toggle" id="menu-toggle">☰</button>
            <span class="page-title">${pageName}</span>
          </div>
          <div class="topbar-right">
            <div class="xp-widget">
              <span class="xp-icon">⚡</span>
              <span>${u.xp.toLocaleString()} XP</span>
            </div>
            <div class="streak-widget">
              <span>🔥</span>
              <span>${u.streak}</span>
            </div>
            <div class="avatar avatar-sm" style="cursor:pointer" id="topbar-avatar">${u.avatar}</div>
          </div>
        </header>
        <main class="page-content" id="page-content"></main>
      </div>
    </div>
  `;

  // Mobile sidebar toggle
  document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
    document.getElementById('sidebar-overlay').classList.toggle('show');
  });
  document.getElementById('sidebar-overlay').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('show');
  });
  document.getElementById('topbar-avatar').addEventListener('click', () => navigate('/profile'));

  const pageContent = document.getElementById('page-content');
  pageRenderer(pageContent);
}

// Register routes
route('/', () => renderLanding());
route('/dashboard', () => renderShell(renderDashboard));
route('/learn', () => renderShell(renderLearn));
route('/lesson', () => renderShell(renderLesson));
route('/battle', () => renderShell(renderBattle));
route('/leaderboard', () => renderShell(renderLeaderboard));
route('/profile', () => renderShell(renderProfile));
route('/friends', () => renderShell(renderFriends));

startRouter('/');
