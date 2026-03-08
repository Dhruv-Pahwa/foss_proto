import { state } from '../data/state.js';
import { battleQuestions } from '../data/lessons.js';
import { navigate } from '../router.js';

let battleState = { phase: 'lobby', question: null, timeLeft: 0, timer: null, code: '', botScore: 0, userScore: 0, round: 1 };

function resetBattle() {
    if (battleState.timer) clearInterval(battleState.timer);
    battleState = { phase: 'lobby', question: null, timeLeft: 0, timer: null, code: '', botScore: 0, userScore: 0, round: 1 };
}

export function renderBattle(container) {
    resetBattle();
    renderPhase(container);
}

function renderPhase(container) {
    switch (battleState.phase) {
        case 'lobby': renderLobby(container); break;
        case 'matchmaking': renderMatchmaking(container); break;
        case 'vs': renderVS(container); break;
        case 'arena': renderArena(container); break;
        case 'results': renderResults(container); break;
    }
}

function renderLobby(container) {
    container.innerHTML = `
    <div class="battle-lobby anim-fade-in">
      <h1>⚔️ Battle Arena</h1>
      <p>Choose your battle mode and prove your skills!</p>
      <div class="battle-modes stagger">
        <div class="battle-mode-card" data-mode="quick">
          <div class="mode-icon">⚡</div>
          <h3>Quick Match</h3>
          <p>Random topic, 1 round against a bot</p>
        </div>
        <div class="battle-mode-card" data-mode="ranked">
          <div class="mode-icon">🏆</div>
          <h3>Ranked Battle</h3>
          <p>3 rounds, earn ranking points</p>
        </div>
        <div class="battle-mode-card" data-mode="friend">
          <div class="mode-icon">👥</div>
          <h3>Challenge Friend</h3>
          <p>Pick a friend and battle head-to-head</p>
        </div>
      </div>
    </div>
  `;
    container.querySelectorAll('.battle-mode-card').forEach(card => {
        card.addEventListener('click', () => {
            battleState.phase = 'matchmaking';
            renderPhase(container);
        });
    });
}

function renderMatchmaking(container) {
    container.innerHTML = `
    <div class="matchmaking anim-fade-in">
      <div class="search-anim"></div>
      <h2>Finding Opponent...</h2>
      <p>Matching you with a worthy challenger</p>
    </div>
  `;
    setTimeout(() => {
        battleState.question = battleQuestions[Math.floor(Math.random() * battleQuestions.length)];
        battleState.phase = 'vs';
        renderPhase(container);
    }, 2000);
}

function renderVS(container) {
    const u = state.get('user');
    const bots = ['AlgoBot 🤖', 'CodeNinja 🥷', 'ByteMaster 💻', 'DataDragon 🐉'];
    const bot = bots[Math.floor(Math.random() * bots.length)];
    battleState.botName = bot;

    container.innerHTML = `
    <div class="vs-screen anim-scale-in">
      <div class="vs-player">
        <div class="avatar" style="font-size:2rem;width:80px;height:80px">${u.avatar}</div>
        <div class="player-name">${u.name}</div>
        <div class="player-rank">Level ${u.level}</div>
      </div>
      <div class="vs-text">VS</div>
      <div class="vs-player">
        <div class="avatar" style="font-size:2rem;width:80px;height:80px;background:linear-gradient(135deg,var(--accent-rose),var(--accent-amber))">🤖</div>
        <div class="player-name">${bot}</div>
        <div class="player-rank">Expert Bot</div>
      </div>
    </div>
  `;
    setTimeout(() => {
        battleState.phase = 'arena';
        battleState.timeLeft = battleState.question.timeLimit;
        battleState.code = battleState.question.starterCode;
        renderPhase(container);
    }, 2500);
}

function renderArena(container) {
    const q = battleState.question;
    const lines = battleState.code.split('\n');
    const timerClass = battleState.timeLeft <= 15 ? 'danger' : '';
    const mins = Math.floor(battleState.timeLeft / 60);
    const secs = battleState.timeLeft % 60;

    container.innerHTML = `
    <div class="battle-arena anim-fade-in">
      <div class="battle-problem">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <h2>${q.title}</h2>
          <span class="badge ${q.difficulty === 'Easy' ? 'badge-green' : q.difficulty === 'Medium' ? 'badge-amber' : 'badge-rose'}">${q.difficulty}</span>
        </div>
        <p>${q.description}</p>
        <h3 style="font-size:0.9rem;font-weight:600;margin:16px 0 8px">Examples:</h3>
        ${q.examples.map(ex => `
          <div class="code-block" style="padding:12px;margin:8px 0">
            <div><span class="keyword">Input:</span> ${ex.input}</div>
            <div><span class="keyword">Output:</span> <span class="string">${ex.output}</span></div>
          </div>
        `).join('')}
      </div>
      <div class="battle-editor-panel">
        <div class="battle-timer">
          <div>
            <div style="font-size:0.7rem;color:var(--text-muted);text-transform:uppercase;margin-bottom:4px">Time Remaining</div>
            <div class="timer-value ${timerClass}">${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}</div>
          </div>
          <div class="score-compare">
            <div style="text-align:center"><div style="font-size:0.7rem;color:var(--text-muted)">You</div><div style="font-weight:700;color:var(--accent-blue)">${battleState.userScore}</div></div>
            <span style="color:var(--text-muted)">vs</span>
            <div style="text-align:center"><div style="font-size:0.7rem;color:var(--text-muted)">Bot</div><div style="font-weight:700;color:var(--accent-rose)">${battleState.botScore}</div></div>
          </div>
        </div>
        <div class="code-editor-wrapper">
          <div class="code-editor-header">
            <span>📝 solution.js</span>
            <span>JavaScript</span>
          </div>
          <div class="code-editor-area">
            <div class="line-numbers">${lines.map((_, i) => i + 1).join('\n')}</div>
            <textarea class="code-textarea" id="battle-code" spellcheck="false">${battleState.code}</textarea>
          </div>
          <div class="code-editor-footer">
            <span style="font-size:0.75rem;color:var(--text-muted)">Round ${battleState.round}</span>
            <div style="display:flex;gap:8px">
              <button class="btn btn-secondary btn-sm" id="battle-run">▶ Run</button>
              <button class="btn btn-success btn-sm" id="battle-submit">✓ Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

    // Start timer
    if (battleState.timer) clearInterval(battleState.timer);
    battleState.timer = setInterval(() => {
        battleState.timeLeft--;
        const tmr = container.querySelector('.timer-value');
        if (tmr) {
            const m = Math.floor(battleState.timeLeft / 60);
            const s = battleState.timeLeft % 60;
            tmr.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
            if (battleState.timeLeft <= 15) tmr.classList.add('danger');
        }
        if (battleState.timeLeft <= 0) {
            clearInterval(battleState.timer);
            endBattle(container, false);
        }
    }, 1000);

    const textarea = document.getElementById('battle-code');
    textarea.addEventListener('input', () => { battleState.code = textarea.value; });
    textarea.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = textarea.selectionStart;
            textarea.value = textarea.value.substring(0, start) + '  ' + textarea.value.substring(textarea.selectionEnd);
            textarea.selectionStart = textarea.selectionEnd = start + 2;
            battleState.code = textarea.value;
        }
    });

    document.getElementById('battle-run').addEventListener('click', () => {
        // Simulate run
        const footer = container.querySelector('.code-editor-footer');
        const msg = document.createElement('span');
        msg.style.cssText = 'font-size:0.75rem;color:var(--accent-green)';
        msg.textContent = '✓ Output: Tests passing...';
        footer.prepend(msg);
        setTimeout(() => msg.remove(), 2000);
    });

    document.getElementById('battle-submit').addEventListener('click', () => {
        endBattle(container, true);
    });
}

function endBattle(container, submitted) {
    clearInterval(battleState.timer);
    const won = submitted && Math.random() > 0.35;
    const xpEarned = won ? Math.floor(30 + Math.random() * 40) : Math.floor(5 + Math.random() * 10);
    if (won) state.addXP(xpEarned);
    battleState.phase = 'results';

    container.innerHTML = `
    <div class="battle-results anim-scale-in">
      <div class="result-badge">${won ? '🏆' : '💪'}</div>
      <h2>${won ? 'Victory!' : 'Defeat'}</h2>
      <p class="result-subtitle">${won ? 'You solved it faster than your opponent!' : 'The bot was quicker this time. Keep practicing!'}</p>
      <div class="result-stats">
        <div class="result-stat">
          <div class="stat-value" style="color:var(--accent-blue)">${battleState.question.timeLimit - battleState.timeLeft}s</div>
          <div class="stat-label">Your Time</div>
        </div>
        <div class="result-stat">
          <div class="stat-value" style="color:var(--accent-rose)">${Math.floor(battleState.question.timeLimit * (0.3 + Math.random() * 0.5))}s</div>
          <div class="stat-label">Bot Time</div>
        </div>
        <div class="result-stat">
          <div class="xp-gained">+${xpEarned} XP</div>
          <div class="stat-label">XP Earned</div>
        </div>
      </div>
      <div style="display:flex;gap:16px;justify-content:center;margin-top:24px">
        <button class="btn btn-primary" id="battle-again">⚔️ Battle Again</button>
        <button class="btn btn-secondary" id="battle-home">🏠 Dashboard</button>
      </div>
    </div>
  `;

    document.getElementById('battle-again').addEventListener('click', () => { resetBattle(); renderPhase(container); });
    document.getElementById('battle-home').addEventListener('click', () => navigate('/dashboard'));
}
