import { state } from '../data/state.js';
import { lessons } from '../data/lessons.js';
import { navigate } from '../router.js';

export function renderLesson(container) {
    const hash = window.location.hash.slice(1);
    const parts = hash.split('/').filter(Boolean);
    const topicId = parts[1] || 'arrays';
    const lessonId = parts[2] || null;

    const topic = lessons[topicId];
    if (!topic) { container.innerHTML = '<p>Topic not found.</p>'; return; }

    const lesson = lessonId ? topic.lessons.find(l => l.id === lessonId) : topic.lessons[0];
    if (!lesson) { container.innerHTML = '<p>Lesson not found.</p>'; return; }

    let activeTab = 'theory';
    let quizState = { current: 0, selected: null, answered: false, score: 0, complete: false };

    function render() {
        container.innerHTML = `
      <div class="lesson-header">
        <a href="#/learn" class="back-link">← Back to Topics</a>
        <h1>${topic.icon} ${lesson.title}</h1>
        <div class="lesson-meta">
          <span class="badge ${topic.difficulty === 'Beginner' ? 'badge-green' : topic.difficulty === 'Intermediate' ? 'badge-amber' : 'badge-rose'}">${topic.difficulty}</span>
          <span style="font-size:0.8rem;color:var(--text-muted)">⚡ ${lesson.xp} XP</span>
        </div>
      </div>

      <div class="lesson-tabs">
        <button class="lesson-tab${activeTab === 'theory' ? ' active' : ''}" data-tab="theory">📖 Theory</button>
        <button class="lesson-tab${activeTab === 'code' ? ' active' : ''}" data-tab="code">💻 Code</button>
        <button class="lesson-tab${activeTab === 'quiz' ? ' active' : ''}" data-tab="quiz">❓ Quiz</button>
      </div>

      <div class="lesson-content anim-fade-in" id="lesson-body"></div>
    `;

        const body = document.getElementById('lesson-body');

        if (activeTab === 'theory') {
            body.innerHTML = lesson.theory;
        } else if (activeTab === 'code') {
            body.innerHTML = `<h2>Code Example</h2><div class="code-block">${lesson.code}</div>`;
        } else if (activeTab === 'quiz') {
            renderQuiz(body);
        }

        container.querySelectorAll('.lesson-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                activeTab = tab.dataset.tab;
                render();
            });
        });
    }

    function renderQuiz(body) {
        const quiz = lesson.quiz;
        if (!quiz || quiz.length === 0) {
            body.innerHTML = '<p>No quiz available for this lesson yet.</p>';
            return;
        }

        if (quizState.complete) {
            const pct = Math.round((quizState.score / quiz.length) * 100);
            body.innerHTML = `
        <div class="lesson-complete-banner anim-scale-in">
          <div style="font-size:3rem;margin-bottom:16px">${pct >= 70 ? '🎉' : '📝'}</div>
          <h2>${pct >= 70 ? 'Great Job!' : 'Keep Practicing!'}</h2>
          <p style="color:var(--text-secondary);margin:12px 0">You scored ${quizState.score}/${quiz.length} (${pct}%)</p>
          <div class="xp-earned">+${lesson.xp} XP</div>
          <div style="margin-top:24px;display:flex;gap:12px;justify-content:center">
            <button class="btn btn-primary" id="quiz-retry">🔄 Retry</button>
            <button class="btn btn-secondary" id="quiz-next">Next Lesson →</button>
          </div>
        </div>
      `;
            document.getElementById('quiz-retry').addEventListener('click', () => {
                quizState = { current: 0, selected: null, answered: false, score: 0, complete: false };
                render();
            });
            document.getElementById('quiz-next').addEventListener('click', () => navigate('/learn'));
            return;
        }

        const q = quiz[quizState.current];
        const letters = ['A', 'B', 'C', 'D'];
        body.innerHTML = `
      <div class="quiz-container">
        <div class="quiz-progress">
          <div class="progress-bar" style="flex:1"><div class="progress-bar-fill" style="width:${((quizState.current + 1) / quiz.length) * 100}%"></div></div>
          <span class="current">${quizState.current + 1}/${quiz.length}</span>
        </div>
        <div class="quiz-question">${q.q}</div>
        <div class="quiz-options">
          ${q.options.map((opt, i) => {
            let cls = 'quiz-option';
            if (quizState.answered) {
                if (i === q.answer) cls += ' correct';
                else if (i === quizState.selected) cls += ' incorrect';
            } else if (i === quizState.selected) {
                cls += ' selected';
            }
            return `<button class="${cls}" data-idx="${i}">
              <span class="option-letter">${letters[i]}</span>
              <span>${opt}</span>
            </button>`;
        }).join('')}
        </div>
        ${quizState.answered ? `
          <div class="quiz-feedback ${quizState.selected === q.answer ? 'correct' : 'incorrect'}">
            ${quizState.selected === q.answer ? '✅ Correct!' : `❌ Wrong! The answer is ${letters[q.answer]}.`}
          </div>
          <button class="btn btn-primary" style="margin-top:20px" id="quiz-next-q">
            ${quizState.current < quiz.length - 1 ? 'Next Question →' : 'See Results'}
          </button>
        ` : `
          <button class="btn btn-primary" style="margin-top:20px;${quizState.selected === null ? 'opacity:0.5;pointer-events:none' : ''}" id="quiz-submit">
            Check Answer
          </button>
        `}
      </div>
    `;

        if (!quizState.answered) {
            body.querySelectorAll('.quiz-option').forEach(opt => {
                opt.addEventListener('click', () => {
                    quizState.selected = parseInt(opt.dataset.idx);
                    renderQuiz(body);
                });
            });
            const submitBtn = document.getElementById('quiz-submit');
            if (submitBtn) {
                submitBtn.addEventListener('click', () => {
                    quizState.answered = true;
                    if (quizState.selected === q.answer) quizState.score++;
                    renderQuiz(body);
                });
            }
        } else {
            const nextBtn = document.getElementById('quiz-next-q');
            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    if (quizState.current < quiz.length - 1) {
                        quizState.current++;
                        quizState.selected = null;
                        quizState.answered = false;
                        renderQuiz(body);
                    } else {
                        quizState.complete = true;
                        state.addXP(lesson.xp);
                        renderQuiz(body);
                    }
                });
            }
        }
    }

    render();
}
