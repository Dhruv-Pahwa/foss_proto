import { state } from '../data/state.js';
import { lessons } from '../data/lessons.js';
import { navigate } from '../router.js';

export function renderLearn(container) {
    const progress = state.get('lessonProgress');
    const topicList = Object.values(lessons);

    container.innerHTML = `
    <div class="learn-header">
      <h1>📖 Learn CS Concepts</h1>
      <p>Master computer science through bite-sized lessons and interactive quizzes.</p>
      <div class="search-bar">
        <input type="text" placeholder="Search topics..." id="topic-search" />
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="Beginner">Beginner</button>
        <button class="filter-btn" data-filter="Intermediate">Intermediate</button>
        <button class="filter-btn" data-filter="Advanced">Advanced</button>
      </div>
    </div>
    <div class="topics-grid stagger" id="topics-grid">
      ${topicList.map(t => {
        const p = progress[t.id] || { completed: 0, total: t.lessons.length };
        const pct = Math.round((p.completed / p.total) * 100);
        const diffClass = t.difficulty === 'Beginner' ? 'badge-green' : t.difficulty === 'Intermediate' ? 'badge-amber' : 'badge-rose';
        return `
          <div class="topic-card" data-topic="${t.id}" data-difficulty="${t.difficulty}">
            <div class="topic-icon">${t.icon}</div>
            <div class="topic-meta">
              <h3>${t.title}</h3>
              <span class="badge ${diffClass}">${t.difficulty}</span>
            </div>
            <p class="topic-desc">${t.description}</p>
            <div class="topic-meta">
              <span class="topic-lessons">${p.completed}/${p.total} lessons</span>
              <span style="font-size:0.75rem;color:var(--accent-blue);font-weight:600">${pct}%</span>
            </div>
            <div class="progress-bar"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          </div>
        `;
    }).join('')}
    </div>
  `;

    // Click handlers for topic cards
    container.querySelectorAll('.topic-card').forEach(card => {
        card.addEventListener('click', () => {
            const topicId = card.dataset.topic;
            const topic = lessons[topicId];
            if (topic && topic.lessons.length > 0) {
                navigate(`/lesson/${topicId}/${topic.lessons[0].id}`);
            }
        });
    });

    // Filter buttons
    container.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            container.querySelectorAll('.topic-card').forEach(card => {
                if (filter === 'all' || card.dataset.difficulty === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Search
    document.getElementById('topic-search').addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        container.querySelectorAll('.topic-card').forEach(card => {
            const name = card.querySelector('h3').textContent.toLowerCase();
            card.style.display = name.includes(q) ? '' : 'none';
        });
    });
}
