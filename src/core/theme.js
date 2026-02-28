import { getConfig } from './config.js';

const THEMES = {
    dark: {
        '--captcha-bg': '#1a1a1a',
        '--captcha-bg-alt': '#222',
        '--captcha-border': '#333',
        '--captcha-text': '#e0e0e0',
        '--captcha-text-dim': '#d0d0d0',
        '--captcha-text-muted': '#999',
        '--captcha-text-subtle': '#888',
        '--captcha-text-faint': '#666',
        '--captcha-input-bg': '#111',
        '--captcha-input-border': '#444',
        '--captcha-checkbox-border': '#555',
        '--captcha-checkbox-hover': '#888',
        '--captcha-checkbox-bg': '#111',
        '--captcha-spin-track': '#444',
        '--captcha-shadow': 'rgba(0,0,0,.4)',
        '--captcha-overlay': 'rgba(0,0,0,.45)',
    },
    light: {
        '--captcha-bg': '#fff',
        '--captcha-bg-alt': '#f5f5f5',
        '--captcha-border': '#ddd',
        '--captcha-text': '#1a1a1a',
        '--captcha-text-dim': '#333',
        '--captcha-text-muted': '#666',
        '--captcha-text-subtle': '#888',
        '--captcha-text-faint': '#aaa',
        '--captcha-input-bg': '#fff',
        '--captcha-input-border': '#ccc',
        '--captcha-checkbox-border': '#bbb',
        '--captcha-checkbox-hover': '#888',
        '--captcha-checkbox-bg': '#fff',
        '--captcha-spin-track': '#ddd',
        '--captcha-shadow': 'rgba(0,0,0,.15)',
        '--captcha-overlay': 'rgba(0,0,0,.3)',
    },
};

function resolveTheme() {
    const { theme } = getConfig();
    if (theme === 'light' || theme === 'white') return 'light';
    if (theme === 'dark' || theme === 'black') return 'dark';
    // system
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'light';
    }
    return 'dark';
}

export function applyTheme(el) {
    const config = getConfig();
    const vars = THEMES[resolveTheme()];
    el.style.setProperty('--captcha-color', config.color);
    for (const key in vars) {
        el.style.setProperty(key, vars[key]);
    }
}
