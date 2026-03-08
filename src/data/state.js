// ===== STATE MANAGER =====
const DEFAULT_STATE = {
  user: {
    name: 'Dhruv', username: '@dhruv', avatar: 'D',
    xp: 2450, level: 12, xpToNext: 3000,
    streak: 7, longestStreak: 14,
    battlesWon: 23, battlesLost: 8, lessonsCompleted: 34,
    title: 'Code Warrior',
    bio: 'Passionate about algorithms and competitive programming.',
    skills: { arrays: 85, linkedLists: 60, sorting: 75, trees: 45, graphs: 30, dp: 20 }
  },
  friends: [
    { name: 'Alice', username: '@alice', avatar: 'A', xp: 3200, level: 15, online: true, streak: 12 },
    { name: 'Bob', username: '@bob', avatar: 'B', xp: 2100, level: 10, online: true, streak: 5 },
    { name: 'Cara', username: '@cara', avatar: 'C', xp: 4500, level: 20, online: false, streak: 21 },
    { name: 'Dan', username: '@dan', avatar: 'D', xp: 1800, level: 8, online: false, streak: 3 },
    { name: 'Eve', username: '@eve', avatar: 'E', xp: 5100, level: 23, online: true, streak: 30 },
  ],
  friendRequests: [
    { name: 'Frank', username: '@frank', mutualFriends: 3 },
    { name: 'Grace', username: '@grace', mutualFriends: 1 },
  ],
  leaderboard: [
    { name: 'Eve', avatar: 'E', xp: 5100, level: 23, winRate: 82, streak: 30 },
    { name: 'Cara', avatar: 'C', xp: 4500, level: 20, winRate: 78, streak: 21 },
    { name: 'Alice', avatar: 'A', xp: 3200, level: 15, winRate: 71, streak: 12 },
    { name: 'Dhruv', avatar: 'D', xp: 2450, level: 12, winRate: 74, streak: 7, isUser: true },
    { name: 'Bob', avatar: 'B', xp: 2100, level: 10, winRate: 65, streak: 5 },
    { name: 'Dan', avatar: 'D', xp: 1800, level: 8, winRate: 58, streak: 3 },
    { name: 'Hana', avatar: 'H', xp: 1500, level: 7, winRate: 55, streak: 2 },
    { name: 'Ivan', avatar: 'I', xp: 1200, level: 6, winRate: 50, streak: 1 },
    { name: 'Jade', avatar: 'J', xp: 900, level: 4, winRate: 45, streak: 0 },
    { name: 'Kyle', avatar: 'K', xp: 600, level: 3, winRate: 40, streak: 0 },
  ],
  battleHistory: [
    { opponent: 'Alice', topic: 'Array Manipulation', result: 'win', xp: 50, time: '2 hours ago' },
    { opponent: 'Bot (Hard)', topic: 'Sorting Algorithms', result: 'loss', xp: -10, time: '5 hours ago' },
    { opponent: 'Bob', topic: 'Linked Lists', result: 'win', xp: 45, time: '1 day ago' },
    { opponent: 'Cara', topic: 'Binary Trees', result: 'loss', xp: -15, time: '1 day ago' },
    { opponent: 'Bot (Medium)', topic: 'Stack & Queue', result: 'win', xp: 35, time: '2 days ago' },
  ],
  achievements: [
    { name: 'First Blood', icon: '🗡️', desc: 'Won your first battle', unlocked: true },
    { name: 'Streak Master', icon: '🔥', desc: '7-day streak', unlocked: true },
    { name: 'Quick Draw', icon: '⚡', desc: 'Won in under 60s', unlocked: true },
    { name: 'Scholar', icon: '📚', desc: 'Complete 30 lessons', unlocked: true },
    { name: 'Unbreakable', icon: '💎', desc: '30-day streak', unlocked: false },
    { name: 'Champion', icon: '👑', desc: 'Reach top 3', unlocked: false },
    { name: 'Centurion', icon: '💯', desc: 'Win 100 battles', unlocked: false },
    { name: 'Polyglot', icon: '🌐', desc: 'Master 5 topics', unlocked: false },
  ],
  lessonProgress: {
    arrays: { completed: 4, total: 6 },
    'linked-lists': { completed: 3, total: 5 },
    sorting: { completed: 5, total: 7 },
    trees: { completed: 1, total: 6 },
    graphs: { completed: 0, total: 5 },
    dp: { completed: 0, total: 8 },
    'stacks-queues': { completed: 2, total: 4 },
    'hash-tables': { completed: 1, total: 4 },
  },
  heatmapData: [],
  weeklyActivity: [3, 5, 2, 7, 4, 6, 1],
};

// Generate random heatmap
for (let i = 0; i < 364; i++) {
  const r = Math.random();
  DEFAULT_STATE.heatmapData.push(r < 0.3 ? 0 : r < 0.55 ? 1 : r < 0.75 ? 2 : r < 0.9 ? 3 : 4);
}

class State {
  constructor() {
    const saved = localStorage.getItem('codearena_state');
    this.data = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.listeners = [];
  }
  get(key) { return key ? this.data[key] : this.data; }
  set(key, value) {
    this.data[key] = value;
    this.save();
    this.notify();
  }
  update(key, fn) {
    this.data[key] = fn(this.data[key]);
    this.save();
    this.notify();
  }
  addXP(amount) {
    this.data.user.xp += amount;
    while (this.data.user.xp >= this.data.user.xpToNext) {
      this.data.user.xp -= this.data.user.xpToNext;
      this.data.user.level++;
      this.data.user.xpToNext = Math.floor(this.data.user.xpToNext * 1.2);
    }
    this.save();
    this.notify();
  }
  save() { localStorage.setItem('codearena_state', JSON.stringify(this.data)); }
  subscribe(fn) { this.listeners.push(fn); }
  notify() { this.listeners.forEach(fn => fn(this.data)); }
  reset() {
    this.data = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.save();
    this.notify();
  }
}

export const state = new State();
