// ===== HASH ROUTER =====
const routes = {};
let currentPage = null;

export function route(path, handler) {
    routes[path] = handler;
}

export function navigate(path) {
    window.location.hash = path;
}

export function getParam(index = 0) {
    const hash = window.location.hash.slice(1) || '/';
    const parts = hash.split('/').filter(Boolean);
    return parts[index + 1] || null; // skip route prefix
}

export function startRouter(defaultRoute = '/') {
    const render = () => {
        const hash = window.location.hash.slice(1) || defaultRoute;
        const path = '/' + (hash.split('/')[1] || '');
        const handler = routes[path] || routes['/'];
        if (handler) {
            currentPage = path;
            handler();
        }
    };
    window.addEventListener('hashchange', render);
    render();
}

export function getCurrentRoute() {
    return currentPage || '/';
}
