// ---------- Loading screen ----------
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loader-fill');
const loaderText = document.getElementById('loader-text');
let progress = 0;
let pageLoaded = false;
const minTime = 1800;
const startTime = performance.now();
window.addEventListener('load', () => { pageLoaded = true; });

function updateLoader() {
    const elapsed = performance.now() - startTime;
    const target = pageLoaded ? 100 : 90;
    const timeBased = Math.min(100, (elapsed / minTime) * 100);
    progress += (Math.min(target, timeBased) - progress) * 0.12;
    const shown = Math.round(progress);
    loaderFill.style.width = shown + '%';
    loaderText.textContent = 'Loading ' + shown + '%';
    if (pageLoaded && elapsed >= minTime && progress > 99) {
        loaderFill.style.width = '100%';
        loaderText.textContent = 'Loading 100%';
        finishLoading();
    } else {
        requestAnimationFrame(updateLoader);
    }
}

function finishLoading() {
    setTimeout(() => {
        loader.classList.add('hide');
        document.body.classList.remove('is-loading');
        setTimeout(() => loader.remove(), 900);
        startSite();
    }, 250);
}

// ---------- Typing animation ----------
const words = ["Backend Developer", "Systems Programmer", "Database Designer", "Problem Solver"];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typingElement = document.getElementById('typing-text');

function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }
    setTimeout(type, typeSpeed);
}

// ---------- Marquee: fill so the loop is seamless on any screen width ----------
function buildMarquee() {
    const track = document.getElementById('marquee-track');
    const group = document.getElementById('marquee-group');
    const originals = Array.from(group.children);
    let guard = 0;
    const boxWidth = track.parentElement.clientWidth;
    while (group.scrollWidth < boxWidth && guard++ < 20) {
        originals.forEach(el => group.appendChild(el.cloneNode(true)));
    }
    const copy = group.cloneNode(true);
    copy.removeAttribute('id');
    copy.setAttribute('aria-hidden', 'true');
    track.appendChild(copy);
}

// ---------- Section fade + color transition ----------
const fadeSections = document.querySelectorAll('.fade-in-section');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
}, { threshold: 0.15 });

const colorSections = document.querySelectorAll('[data-bg]');
const parseRGB = str => str.trim().split(/\s+/).map(Number);
const rootEl = document.documentElement;
let curBg = parseRGB('10 22 40'), curAccent = parseRGB('66 165 255');
let tgtBg = curBg.slice(), tgtAccent = curAccent.slice();
let colorRaf = null;

function writeColors() {
    rootEl.style.setProperty('--page-bg', curBg.map(Math.round).join(' '));
    rootEl.style.setProperty('--accent', curAccent.map(Math.round).join(' '));
}

function stepColors() {
    let moving = false;
    for (let i = 0; i < 3; i++) {
        curBg[i] += (tgtBg[i] - curBg[i]) * 0.08;
        curAccent[i] += (tgtAccent[i] - curAccent[i]) * 0.08;
        if (Math.abs(tgtBg[i] - curBg[i]) > 0.5 || Math.abs(tgtAccent[i] - curAccent[i]) > 0.5) moving = true;
    }
    if (!moving) { curBg = tgtBg.slice(); curAccent = tgtAccent.slice(); }
    writeColors();
    colorRaf = moving ? requestAnimationFrame(stepColors) : null;
}

const colorObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            tgtBg = parseRGB(entry.target.dataset.bg);
            tgtAccent = parseRGB(entry.target.dataset.accent);
            if (!colorRaf) colorRaf = requestAnimationFrame(stepColors);
        }
    });
}, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

// ---------- Active nav link ----------
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
const drawerLinks = document.querySelectorAll('.drawer-link');
const activeClasses = ['text-white', 'font-bold', 'border-b-2', 'border-primary-container'];
const idleClasses = ['text-white/70'];

function updateNav() {
    // The active section is the last one whose top has passed 35% of the screen
    const marker = window.innerHeight * 0.35;
    let current = sections[0].id;
    sections.forEach(section => {
        if (window.pageYOffset + marker >= section.offsetTop) current = section.id;
    });
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
    }
    navLinks.forEach(link => {
        link.classList.remove(...activeClasses, ...idleClasses);
        if (link.dataset.target === current) link.classList.add(...activeClasses);
        else link.classList.add(...idleClasses);
    });
    drawerLinks.forEach(link => {
        const on = link.dataset.target === current;
        link.classList.toggle('is-active', on);
        if (on) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
}
window.addEventListener('scroll', updateNav);

// ---------- Mobile / tablet drawer menu ----------
const menuToggle = document.getElementById('menu-toggle');
const drawer = document.getElementById('mobile-menu');
const drawerOverlay = document.getElementById('drawer-overlay');
const drawerClose = document.getElementById('drawer-close');
let menuOpen = false;
function setMenu(open) {
    if (open === menuOpen) return;
    menuOpen = open;
    drawer.classList.toggle('open', open);
    drawerOverlay.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
        // Reopen at the top, then make sure the current page's row is visible on short screens
        const body = drawer.querySelector('.drawer-body');
        body.scrollTop = 0;
        const active = drawer.querySelector('.drawer-link.is-active');
        if (active) active.scrollIntoView({ block: 'nearest' });
    }
    (open ? drawerClose : menuToggle).focus({ preventScroll: true });
}
menuToggle.addEventListener('click', () => setMenu(!menuOpen));
drawerClose.addEventListener('click', () => setMenu(false));
drawerOverlay.addEventListener('click', () => setMenu(false));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
matchMedia('(min-width: 1024px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

// ---------- Certificate lightbox (grows from / shrinks back to the clicked card) ----------
(function () {
    const certs = Array.from(document.querySelectorAll('.cert-card'));
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lb-img');
    const titleEl = document.getElementById('lb-title');
    const countEl = document.getElementById('lb-count');
    const EASE = 'transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s ease';
    let idx = 0, isOpen = false, busy = false;

    function thumbRect() { return certs[idx].querySelector('img').getBoundingClientRect(); }
    function inView(r) { return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }

    function fromThumbTransform() {
        const t = thumbRect();
        if (!inView(t)) return 'scale(0.9)';
        img.style.transition = 'none';
        img.style.transform = 'none';
        const f = img.getBoundingClientRect();
        const dx = (t.left + t.width / 2) - (f.left + f.width / 2);
        const dy = (t.top + t.height / 2) - (f.top + f.height / 2);
        const s = t.width / f.width;
        return 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')';
    }

    function setContent() {
        img.src = certs[idx].getAttribute('href');
        img.alt = certs[idx].dataset.title;
        titleEl.textContent = certs[idx].dataset.title;
        countEl.textContent = (idx + 1) + ' / ' + certs.length;
    }

    async function open(i) {
        idx = i; isOpen = true;
        setContent();
        document.body.style.overflow = 'hidden';
        img.style.transition = 'none';
        img.style.opacity = '0';
        lb.classList.add('open');
        try { await img.decode(); } catch (e) {}
        const start = fromThumbTransform();
        img.style.transition = 'none';
        img.style.transform = start;
        img.style.opacity = '0.4';
        img.getBoundingClientRect(); // force reflow
        img.style.transition = EASE;
        img.style.transform = 'none';
        img.style.opacity = '1';
    }

    function close() {
        if (!isOpen) return;
        isOpen = false;
        const end = fromThumbTransform();
        img.style.transition = EASE;
        img.style.transform = end;
        img.style.opacity = '0';
        lb.classList.remove('open');
        document.body.style.overflow = '';
    }

    async function go(dir) {
        if (!isOpen || busy) return;
        busy = true;
        img.style.transition = 'transform 0.25s ease, opacity 0.25s ease';
        img.style.transform = 'translateX(' + (-40 * dir) + 'px) scale(0.97)';
        img.style.opacity = '0';
        await new Promise(r => setTimeout(r, 250));
        idx = (idx + dir + certs.length) % certs.length;
        setContent();
        try { await img.decode(); } catch (e) {}
        img.style.transition = 'none';
        img.style.transform = 'translateX(' + (40 * dir) + 'px) scale(0.97)';
        img.getBoundingClientRect();
        img.style.transition = 'transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.35s ease';
        img.style.transform = 'none';
        img.style.opacity = '1';
        setTimeout(() => { busy = false; }, 350);
    }

    certs.forEach((c, i) => c.addEventListener('click', e => { e.preventDefault(); open(i); }));
    document.getElementById('lb-close').addEventListener('click', close);
    document.getElementById('lb-prev').addEventListener('click', () => go(-1));
    document.getElementById('lb-next').addEventListener('click', () => go(1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
        if (!isOpen) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === 'ArrowRight') go(1);
    });
})();

// ---------- Start after loader ----------
function startSite() {
    setTimeout(type, 600);
    document.getElementById('hero').classList.add('is-visible');
}

document.addEventListener('DOMContentLoaded', () => {
    // Profile photo: drop it if the file is missing so the "D" fallback shows
    document.querySelectorAll('.profile-img').forEach(photo => {
        if (photo.complete && photo.naturalWidth === 0) photo.remove();
        else photo.addEventListener('error', () => photo.remove());
    });
    // Contact form: no backend yet, so just stop the page from reloading
    document.getElementById('contact-form').addEventListener('submit', e => e.preventDefault());
    buildMarquee();
    fadeSections.forEach(s => fadeObserver.observe(s));
    colorSections.forEach(s => colorObserver.observe(s));
    updateNav();
    requestAnimationFrame(updateLoader);

    // Blueprint grid: cursor glow (hover-capable devices only)
    if (matchMedia('(hover: hover)').matches) { const grid = document.querySelector('.bg-grid'); window.addEventListener('pointermove', e => { grid.style.setProperty('--mx', e.clientX + 'px'); grid.style.setProperty('--my', e.clientY + 'px'); }, { passive: true }); }
});
