// Simple poller: fetch /api/breadcrumbs periodically and update localStorage + DOM
import axios from 'axios';

function normalizeUrl(u) {
    if (!u) return '';
    try {
        let s = String(u).trim();
        s = s.replace(/\\/g, '/');
        // If already absolute, return as-is
        if (s.startsWith('http') || s.startsWith('/')) return s;
        // storage/ -> /storage/
        if (s.startsWith('storage/')) return `/${s.replace(/^\/+/, '')}`;
        if (s.startsWith('uploads/')) return `/${s.replace(/^\/+/, '')}`;
        return s;
    } catch (e) { return String(u); }
}

let lastSerialized = null;

async function fetchAndUpdate() {
    try {
        const resp = await axios.get('/api/breadcrumbs', { withCredentials: true });
        if (!resp || !resp.data) return;
        const map = resp.data;
        const serialized = JSON.stringify(map || {});
        if (serialized === lastSerialized) return;
        lastSerialized = serialized;

        // persist to localStorage
        try { localStorage.setItem('site:breadcrumb:images', serialized); } catch(e){}

        // Dispatch event for any listeners
        try { window.dispatchEvent(new CustomEvent('breadcrumbsUpdated', { detail: map })); } catch(e){}

        // Update DOM elements that have data-breadcrumb-key
        try {
            const els = document.querySelectorAll('[data-breadcrumb-key]');
            els.forEach(el => {
                try {
                    const key = el.getAttribute('data-breadcrumb-key');
                    const url = (map && map[key]) ? normalizeUrl(map[key]) : null;
                    if (url) el.style.backgroundImage = `url('${url}')`;
                } catch (e) {}
            });
        } catch (e) {}

    } catch (e) {
        // ignore network errors
    }
}

// Run immediately and then every 10 seconds
if (typeof window !== 'undefined') {
    fetchAndUpdate();
    setInterval(fetchAndUpdate, 10000);
}

export { fetchAndUpdate };
