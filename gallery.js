/*
 * My Artwork, My Photos and My Videos
 * Vista-style gallery windows: thumbnails in an Explorer window, and a
 * built-in viewer with previous/next buttons.
 */

// ===== YOUR PICTURES AND VIDEOS =====
// Put image files in the folders named below (create them if needed),
// then add one line per item. "description" is optional.
//
// Videos can be a video file in your project (e.g. .mp4) or a YouTube link.
// YouTube is better for anything long: large video files make the site slow
// to download and GitHub refuses files over 100 MB.
const GALLERIES = {
    artwork: {
        title: 'My Artwork',
        type: 'image',
        items: [
            // { title: 'Sunset sketch', src: 'media/artwork/sunset.jpg', description: 'Pencil and watercolour, 2024' },
        ]
    },
    photos: {
        title: 'My Photos',
        type: 'image',
        items: [
            // { title: 'Edinburgh', src: 'media/photos/edinburgh.jpg', description: 'Summer 2025' },
            { title: '2 October 2025', src: 'media/photos/C4B3357E-1620-4C70-9238-287BD17116C8.JPG', thumb: 'media/photos/thumbs/C4B3357E-1620-4C70-9238-287BD17116C8.jpg', description: 'Taken at 19:18' },
            { title: '2 October 2025', src: 'media/photos/8CF7E176-29C6-4A95-B1C2-2ADC61374DA1.JPG', thumb: 'media/photos/thumbs/8CF7E176-29C6-4A95-B1C2-2ADC61374DA1.jpg', description: 'Taken at 19:47' },
            { title: '2 October 2025', src: 'media/photos/41DD5AA5-8F49-478B-ACF4-785D0E50042E.JPG', thumb: 'media/photos/thumbs/41DD5AA5-8F49-478B-ACF4-785D0E50042E.jpg', description: 'Taken at 19:51' },
            { title: '2 October 2025', src: 'media/photos/E6F7BA8E-65A9-4485-8AA2-DF70AD8C356C.JPG', thumb: 'media/photos/thumbs/E6F7BA8E-65A9-4485-8AA2-DF70AD8C356C.jpg', description: 'Taken at 19:57' },
            { title: '2 October 2025', src: 'media/photos/IMG_0110.JPG', thumb: 'media/photos/thumbs/IMG_0110.jpg', description: 'Taken at 22:51' },
            { title: '4 October 2025', src: 'media/photos/IMG_0216.jpg', thumb: 'media/photos/thumbs/IMG_0216.jpg', description: 'Taken at 22:15' },
            { title: '4 October 2025', src: 'media/photos/IMG_0218-2.jpg', thumb: 'media/photos/thumbs/IMG_0218-2.jpg', description: 'Taken at 22:20' },
            { title: '10 October 2025', src: 'media/photos/IMG_0258.jpg', thumb: 'media/photos/thumbs/IMG_0258.jpg', description: 'Taken at 18:26' },
            { title: '10 October 2025', src: 'media/photos/IMG_0272.jpg', thumb: 'media/photos/thumbs/IMG_0272.jpg', description: 'Taken at 18:28' },
            { title: '10 October 2025', src: 'media/photos/IMG_0279.jpg', thumb: 'media/photos/thumbs/IMG_0279.jpg', description: 'Taken at 18:29' },
            { title: '10 October 2025', src: 'media/photos/IMG_0282.jpg', thumb: 'media/photos/thumbs/IMG_0282.jpg', description: 'Taken at 18:35' },
            { title: '10 October 2025', src: 'media/photos/IMG_0284-2.jpg', thumb: 'media/photos/thumbs/IMG_0284-2.jpg', description: 'Taken at 18:47' },
            { title: '11 October 2025', src: 'media/photos/IMG_0330.jpg', thumb: 'media/photos/thumbs/IMG_0330.jpg', description: 'Taken at 17:36' },
            { title: '11 October 2025', src: 'media/photos/IMG_0326.jpg', thumb: 'media/photos/thumbs/IMG_0326.jpg', description: 'Taken at 17:49' },
            { title: '11 October 2025', src: 'media/photos/IMG_0309.jpg', thumb: 'media/photos/thumbs/IMG_0309.jpg', description: 'Taken at 17:56' },
            { title: '11 October 2025', src: 'media/photos/IMG_0297.jpg', thumb: 'media/photos/thumbs/IMG_0297.jpg', description: 'Taken at 17:59' },
            { title: '12 October 2025', src: 'media/photos/IMG_0341.jpg', thumb: 'media/photos/thumbs/IMG_0341.jpg', description: 'Taken at 19:06' },
            { title: '24 October 2025', src: 'media/photos/IMG_0433.jpg', thumb: 'media/photos/thumbs/IMG_0433.jpg', description: 'Taken at 16:28' },
            { title: '24 October 2025', src: 'media/photos/IMG_0466.jpg', thumb: 'media/photos/thumbs/IMG_0466.jpg', description: 'Taken at 16:48' },
            { title: '24 October 2025', src: 'media/photos/IMG_0507.jpg', thumb: 'media/photos/thumbs/IMG_0507.jpg', description: 'Taken at 16:52' },
            { title: '24 October 2025', src: 'media/photos/IMG_0515.jpg', thumb: 'media/photos/thumbs/IMG_0515.jpg', description: 'Taken at 16:53' },
            { title: '24 October 2025', src: 'media/photos/IMG_0518.jpg', thumb: 'media/photos/thumbs/IMG_0518.jpg', description: 'Taken at 16:53' },
            { title: '24 October 2025', src: 'media/photos/IMG_0521.jpg', thumb: 'media/photos/thumbs/IMG_0521.jpg', description: 'Taken at 16:53' },
            { title: '24 October 2025', src: 'media/photos/IMG_0546.jpg', thumb: 'media/photos/thumbs/IMG_0546.jpg', description: 'Taken at 16:55' },
            { title: '24 October 2025', src: 'media/photos/IMG_0552.jpg', thumb: 'media/photos/thumbs/IMG_0552.jpg', description: 'Taken at 16:56' },
            { title: '24 October 2025', src: 'media/photos/IMG_0578.jpg', thumb: 'media/photos/thumbs/IMG_0578.jpg', description: 'Taken at 17:12' },
            { title: '24 October 2025', src: 'media/photos/IMG_0365.jpg', thumb: 'media/photos/thumbs/IMG_0365.jpg', description: 'Taken at 17:12' },
            { title: '24 October 2025', src: 'media/photos/IMG_0363.jpg', thumb: 'media/photos/thumbs/IMG_0363.jpg', description: 'Taken at 17:13' },
            { title: '22 November 2025', src: 'media/photos/IMG_0619.JPG', thumb: 'media/photos/thumbs/IMG_0619.jpg', description: 'Taken at 21:18' },
            { title: '22 November 2025', src: 'media/photos/IMG_0590.jpg', thumb: 'media/photos/thumbs/IMG_0590.jpg', description: 'Taken at 22:50' },
        ]
    },
    videos: {
        title: 'My Videos',
        type: 'video',
        items: [
            // { title: 'My first video', src: 'https://www.youtube.com/watch?v=VIDEO_ID' },
            // { title: 'A short clip', src: 'media/videos/clip.mp4' },
        ]
    }
};

// Windows listed in each gallery's Favorite Links pane
const GALLERY_NAV_LINKS = [
    { window: 'about', label: 'About Me', icon: 'about' },
    { window: 'projects', label: 'My Projects', icon: 'projects' },
    { window: 'artwork', label: 'My Artwork', icon: 'artwork' },
    { window: 'photos', label: 'My Photos', icon: 'photos' },
    { window: 'videos', label: 'My Videos', icon: 'videos' },
    { window: 'music', label: 'My Music', icon: 'music' }
];

const galleryState = {};

// ===== HELPERS =====
function getYouTubeId(url) {
    const match = String(url).match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return match ? match[1] : null;
}

function makeElement(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
}

function galleryEl(key, selector) {
    return document.querySelector('#' + key + '-window ' + selector);
}

// ===== BUILD EACH WINDOW =====
function buildGallery(key) {
    const gallery = GALLERIES[key];
    const content = document.querySelector('#' + key + '-window .window-content');
    if (!gallery || !content) return;

    galleryState[key] = { selected: -1, viewing: -1 };
    content.classList.add('explorer', 'gallery');
    content.innerHTML = `
        <div class="explorer-addressbar">
            <button class="explorer-nav-btn gallery-back" disabled aria-label="Back to all items">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5V3z"/></svg>
            </button>
            <button class="explorer-nav-btn" disabled aria-label="Forward">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5V3z"/></svg>
            </button>
            <div class="explorer-address">
                <img src="vista-icons/${key}-16.png" alt="">
                <span>Faith</span>
                <span class="explorer-crumb-sep">&#9654;</span>
                <span class="gallery-crumb-folder"></span>
                <span class="explorer-crumb-sep gallery-crumb-item-sep" hidden>&#9654;</span>
                <span class="gallery-crumb-item" hidden></span>
            </div>
            <div class="explorer-search">
                <input type="text" placeholder="Search" aria-label="Search">
            </div>
        </div>
        <div class="explorer-toolbar">
            <button class="explorer-tool gallery-open-btn" disabled>View</button>
            <span class="explorer-count"></span>
        </div>
        <div class="explorer-body">
            <nav class="explorer-nav" aria-label="Favorite links">
                <div class="explorer-nav-title">Favorite Links</div>
            </nav>
            <div class="explorer-main gallery-grid" role="listbox"></div>
            <div class="gallery-viewer" hidden>
                <div class="gallery-stage"></div>
                <div class="gallery-viewer-bar">
                    <button class="explorer-nav-btn gallery-prev" aria-label="Previous">
                        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5V3z"/></svg>
                    </button>
                    <span class="gallery-viewer-title"></span>
                    <button class="explorer-nav-btn gallery-next" aria-label="Next">
                        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5V3z"/></svg>
                    </button>
                </div>
            </div>
        </div>
        <div class="explorer-details">
            <img src="vista-icons/${key}-48.png" alt="" class="gallery-details-icon">
            <div class="explorer-details-text">
                <div class="explorer-details-name"></div>
                <div class="explorer-details-desc"></div>
            </div>
            <button class="gallery-details-open" disabled>View</button>
        </div>`;

    galleryEl(key, '.gallery-crumb-folder').textContent = gallery.title;
    galleryEl(key, '.gallery-grid').setAttribute('aria-label', gallery.title);

    // Favorite Links
    const nav = galleryEl(key, '.explorer-nav');
    GALLERY_NAV_LINKS.forEach(link => {
        const a = makeElement('a');
        a.href = '#';
        if (link.window === key) a.classList.add('current');
        const icon = makeElement('img');
        icon.src = 'vista-icons/' + link.icon + '-16.png';
        icon.alt = '';
        a.append(icon, ' ' + link.label);
        a.addEventListener('click', (e) => {
            e.preventDefault();
            if (link.window !== key) openWindow(link.window);
        });
        nav.appendChild(a);
    });

    // Controls
    galleryEl(key, '.explorer-search input').addEventListener('input', (e) => renderGalleryItems(key, e.target.value));
    galleryEl(key, '.gallery-back').addEventListener('click', () => closeGalleryViewer(key));
    galleryEl(key, '.gallery-open-btn').addEventListener('click', () => openGalleryItem(key, galleryState[key].selected));
    galleryEl(key, '.gallery-details-open').addEventListener('click', () => openGalleryItem(key, galleryState[key].selected));
    galleryEl(key, '.gallery-prev').addEventListener('click', () => stepGalleryViewer(key, -1));
    galleryEl(key, '.gallery-next').addEventListener('click', () => stepGalleryViewer(key, 1));
    galleryEl(key, '.gallery-viewer').addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') stepGalleryViewer(key, -1);
        if (e.key === 'ArrowRight') stepGalleryViewer(key, 1);
        if (e.key === 'Escape') closeGalleryViewer(key);
    });

    renderGalleryItems(key, '');
}

// ===== THUMBNAILS =====
function renderGalleryItems(key, filter) {
    const gallery = GALLERIES[key];
    const grid = galleryEl(key, '.gallery-grid');
    const query = (filter || '').trim().toLowerCase();
    grid.innerHTML = '';

    let shown = 0;
    gallery.items.forEach((item, index) => {
        const haystack = ((item.title || '') + ' ' + (item.description || '')).toLowerCase();
        if (query && !haystack.includes(query)) return;
        shown++;

        const tile = makeElement('div', 'gallery-tile');
        tile.tabIndex = 0;
        tile.setAttribute('role', 'option');
        tile.title = 'Double-click to view';
        tile.dataset.index = index;

        const frame = makeElement('div', 'gallery-thumb');
        frame.appendChild(makeThumbnail(gallery.type, item));
        if (gallery.type === 'video') frame.appendChild(makeElement('span', 'gallery-play-badge', '▶'));

        tile.append(frame, makeElement('span', 'gallery-tile-title', item.title || 'Untitled'));
        tile.addEventListener('click', () => selectGalleryItem(key, index));
        tile.addEventListener('focus', () => selectGalleryItem(key, index));
        tile.addEventListener('dblclick', () => openGalleryItem(key, index));
        tile.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') openGalleryItem(key, index);
        });
        grid.appendChild(tile);
    });

    if (shown === 0) {
        const message = query
            ? 'No items match your search.'
            : 'This folder is empty.';
        grid.appendChild(makeElement('div', 'explorer-empty', message));
    }

    galleryEl(key, '.explorer-count').textContent = shown + (shown === 1 ? ' item' : ' items');
    selectGalleryItem(key, -1);
}

function makeThumbnail(type, item) {
    if (type === 'video') {
        const youTubeId = getYouTubeId(item.src);
        if (item.thumb || youTubeId) {
            const img = makeElement('img');
            img.src = item.thumb || 'https://img.youtube.com/vi/' + youTubeId + '/hqdefault.jpg';
            img.alt = '';
            img.loading = 'lazy';
            return img;
        }
        // A video file: show a frame from half a second in
        const video = makeElement('video');
        video.src = item.src + '#t=0.5';
        video.preload = 'metadata';
        video.muted = true;
        return video;
    }

    const img = makeElement('img');
    img.src = item.thumb || item.src;
    img.alt = '';
    img.loading = 'lazy';
    return img;
}

// ===== SELECTION AND DETAILS =====
function selectGalleryItem(key, index) {
    const gallery = GALLERIES[key];
    galleryState[key].selected = index;

    document.querySelectorAll('#' + key + '-window .gallery-tile').forEach(tile => {
        tile.classList.toggle('selected', Number(tile.dataset.index) === index);
    });

    const item = gallery.items[index];
    galleryEl(key, '.gallery-open-btn').disabled = !item;
    galleryEl(key, '.gallery-details-open').disabled = !item;

    const nameEl = galleryEl(key, '.explorer-details-name');
    const descEl = galleryEl(key, '.explorer-details-desc');
    if (item) {
        nameEl.textContent = item.title || 'Untitled';
        descEl.textContent = item.description || '';
    } else if (gallery.items.length === 0) {
        nameEl.textContent = gallery.title;
        descEl.textContent = 'Nothing here yet - check back soon!';
    } else {
        const count = gallery.items.length;
        nameEl.textContent = count + (count === 1 ? ' item' : ' items');
        descEl.textContent = 'Select an item to see its details. Double-click to view it.';
    }
}

// ===== VIEWER =====
function openGalleryItem(key, index) {
    const gallery = GALLERIES[key];
    const item = gallery.items[index];
    if (!item) return;

    galleryState[key].viewing = index;
    selectGalleryItem(key, index);

    const stage = galleryEl(key, '.gallery-stage');
    stage.innerHTML = '';

    if (gallery.type === 'video') {
        const youTubeId = getYouTubeId(item.src);
        if (youTubeId) {
            const frame = makeElement('iframe');
            frame.src = 'https://www.youtube-nocookie.com/embed/' + youTubeId + '?autoplay=1';
            frame.title = item.title || 'Video';
            frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            frame.allowFullscreen = true;
            stage.appendChild(frame);
        } else {
            const video = makeElement('video');
            video.src = item.src;
            video.controls = true;
            video.autoplay = true;
            stage.appendChild(video);
        }
    } else {
        const img = makeElement('img');
        img.src = item.src;
        img.alt = item.title || '';
        stage.appendChild(img);
    }

    galleryEl(key, '.gallery-viewer-title').textContent =
        (item.title || 'Untitled') + '  (' + (index + 1) + ' of ' + gallery.items.length + ')';
    galleryEl(key, '.gallery-crumb-item').textContent = item.title || 'Untitled';
    galleryEl(key, '.gallery-crumb-item').hidden = false;
    galleryEl(key, '.gallery-crumb-item-sep').hidden = false;

    const single = gallery.items.length < 2;
    galleryEl(key, '.gallery-prev').disabled = single;
    galleryEl(key, '.gallery-next').disabled = single;

    galleryEl(key, '.gallery-grid').hidden = true;
    const viewer = galleryEl(key, '.gallery-viewer');
    viewer.hidden = false;
    viewer.tabIndex = -1;
    viewer.focus();
    galleryEl(key, '.gallery-back').disabled = false;
}

function stepGalleryViewer(key, delta) {
    const count = GALLERIES[key].items.length;
    if (count < 2 || galleryState[key].viewing < 0) return;
    openGalleryItem(key, (galleryState[key].viewing + delta + count) % count);
}

// Goes back to the thumbnails and stops any video that was playing
function closeGalleryViewer(key) {
    if (!galleryState[key] || galleryState[key].viewing < 0) return;
    galleryState[key].viewing = -1;

    galleryEl(key, '.gallery-stage').innerHTML = '';
    galleryEl(key, '.gallery-viewer').hidden = true;
    galleryEl(key, '.gallery-grid').hidden = false;
    galleryEl(key, '.gallery-crumb-item').hidden = true;
    galleryEl(key, '.gallery-crumb-item-sep').hidden = true;
    galleryEl(key, '.gallery-back').disabled = true;
}

Object.keys(GALLERIES).forEach(buildGallery);
