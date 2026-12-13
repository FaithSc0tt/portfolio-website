/*
 * My Music - retro-style music player window
 * Playback comes from Spotify's official embed, controlled through the
 * Spotify iFrame API: https://developer.spotify.com/documentation/embeds
 */

// ===== YOUR PLAYLISTS =====
// In Spotify: open a playlist > "..." > Share > Copy link to playlist,
// then paste the link below. Add as many as you like.
const MUSIC_PLAYLISTS = [
    { name: 'Witch House & Ambient Sounds', url: 'https://open.spotify.com/playlist/52I0gcZ4IYLuknOpQEk4DQ?si=uo_Yf4NQR3m-h-gLX-DzQA' },
    { name: 'Alternative Rock & Metal', url: 'https://open.spotify.com/playlist/0zCv3CmKWgHyRci2x6fhcH?si=x1raVVWhQhaQfUcgHsenpg'},
    // { name: 'Another Playlist', url: 'https://open.spotify.com/playlist/...' },
];

// Skin the player starts with: 'aero' (glossy Frutiger Aero) or 'classic' (Windows 98).
// A visitor's own choice is remembered in their browser.
const MUSIC_DEFAULT_SKIN = 'aero';

// ===== PLAYER STATE =====
let musicController = null;
let musicInitialised = false;
let currentPlaylistIndex = 0;
let musicIsPlaying = false;
let musicDurationMs = 0;
let musicPositionMs = 0;
let musicSeeking = false;
let marqueeTimer = null;
let visualiserFrame = null;

// Turns a Spotify playlist link (or spotify:playlist:ID) into a Spotify URI
function toSpotifyUri(link) {
    const match = String(link).match(/playlist[/:]([A-Za-z0-9]{22})/);
    return match ? 'spotify:playlist:' + match[1] : null;
}

function getValidPlaylists() {
    return MUSIC_PLAYLISTS
        .map(p => ({ name: p.name, uri: toSpotifyUri(p.url), url: p.url }))
        .filter(p => p.uri);
}

// Called from openWindow('music'). Loads Spotify only on first open,
// so visitors who never open the player never contact Spotify.
function initMusicPlayer() {
    if (musicInitialised) return;
    musicInitialised = true;

    const playlists = getValidPlaylists();
    renderPlaylistList(playlists);

    if (playlists.length === 0) {
        setMarquee('NO PLAYLIST SET - ADD A SPOTIFY LINK IN music.js');
        return;
    }

    setMarquee('LOADING SPOTIFY...');
    window.onSpotifyIframeApiReady = (IFrameAPI) => {
        const element = document.getElementById('spotify-embed');
        const options = { uri: playlists[0].uri, width: '100%', height: 352 };
        IFrameAPI.createController(element, options, (controller) => {
            musicController = controller;
            controller.addListener('playback_update', onPlaybackUpdate);
            showPlaylist(0);
        });
    };

    const script = document.createElement('script');
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.async = true;
    script.onerror = () => setMarquee('COULD NOT REACH SPOTIFY');
    document.body.appendChild(script);
}

// ===== PLAYLISTS =====
function renderPlaylistList(playlists) {
    const list = document.getElementById('player-playlists');
    list.innerHTML = '';

    if (playlists.length === 0) {
        const empty = document.createElement('li');
        empty.textContent = '(empty)';
        list.appendChild(empty);
        return;
    }

    playlists.forEach((p, i) => {
        const item = document.createElement('li');
        item.textContent = (i + 1) + '. ' + p.name;
        item.dataset.index = i;
        item.onclick = () => selectPlaylist(i);
        list.appendChild(item);
    });
}

// Loads a playlist into the Spotify embed and starts playing it
function selectPlaylist(index) {
    const playlists = getValidPlaylists();
    if (!musicController || playlists.length === 0) return;

    index = (index + playlists.length) % playlists.length;
    musicController.loadUri(playlists[index].uri);
    musicController.play();
    showPlaylist(index);
}

// Updates the display and highlights the current playlist
function showPlaylist(index) {
    const playlist = getValidPlaylists()[index];
    if (!playlist) return;
    currentPlaylistIndex = index;
    musicPositionMs = 0;

    document.querySelectorAll('#player-playlists li').forEach(li => {
        li.classList.toggle('current', Number(li.dataset.index) === currentPlaylistIndex);
    });
    setMarquee((currentPlaylistIndex + 1) + '. ' + playlist.name);
    setTimeDisplay(0);
    document.getElementById('player-seek').value = 0;
}

// ===== TRANSPORT BUTTONS =====
function musicPlay() {
    if (!musicController || musicIsPlaying) return;
    // play() starts from the top; resume() carries on after a pause
    if (musicPositionMs > 0) musicController.resume();
    else musicController.play();
}
function musicPause() { if (musicController) musicController.pause(); }
function musicStop() {
    if (!musicController) return;
    musicController.pause();
    musicController.seek(0);
}
function musicPrev() { selectPlaylist(currentPlaylistIndex - 1); }
function musicNext() { selectPlaylist(currentPlaylistIndex + 1); }

function musicOpenInSpotify() {
    const playlist = getValidPlaylists()[currentPlaylistIndex];
    if (!playlist) return;
    const id = playlist.uri.split(':')[2];
    window.open('https://open.spotify.com/playlist/' + id, '_blank', 'noopener');
}

// ===== PLAYBACK UPDATES FROM SPOTIFY =====
function onPlaybackUpdate(e) {
    const { isPaused, isBuffering, duration, position } = e.data;
    musicDurationMs = duration || 0;
    musicPositionMs = position || 0;

    const seek = document.getElementById('player-seek');
    seek.max = Math.max(1, musicDurationMs);
    if (!musicSeeking) seek.value = position || 0;

    setTimeDisplay(position || 0);

    const playing = !isPaused && !isBuffering;
    if (playing !== musicIsPlaying) {
        musicIsPlaying = playing;
        document.getElementById('player-state').textContent = playing ? '▶' : '❚❚';
        if (playing) startVisualiser();
    }
}

function onSeekInput() { musicSeeking = true; }
function onSeekChange(value) {
    musicSeeking = false;
    if (musicController) musicController.seek(Number(value) / 1000);
}

// ===== DISPLAY =====
function setTimeDisplay(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    document.getElementById('player-time').textContent = minutes + ':' + seconds;
}

// Scrolls text through the display, one character at a time
function setMarquee(text) {
    const el = document.getElementById('player-marquee');
    const padded = text + '  ***  ';
    let offset = 0;

    clearInterval(marqueeTimer);
    el.textContent = padded;
    marqueeTimer = setInterval(() => {
        offset = (offset + 1) % padded.length;
        el.textContent = padded.slice(offset) + padded.slice(0, offset);
    }, 250);
}

// Spotify doesn't share its audio with the page, so the visualiser is
// decorative: it bounces while music plays and falls away when paused.
function startVisualiser() {
    const canvas = document.getElementById('player-visualiser');
    const ctx = canvas.getContext('2d');
    const barCount = 19;
    const barWidth = 3;
    const gap = 1;
    const levels = new Array(barCount).fill(0);

    // Bar colours come from the current skin's CSS (--viz-low/mid/high)
    const styles = getComputedStyle(canvas);
    const colourLow = styles.getPropertyValue('--viz-low').trim() || '#00c000';
    const colourMid = styles.getPropertyValue('--viz-mid').trim() || '#e0e000';
    const colourHigh = styles.getPropertyValue('--viz-high').trim() || '#ff3000';

    cancelAnimationFrame(visualiserFrame);

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let anyVisible = false;

        for (let i = 0; i < barCount; i++) {
            if (musicIsPlaying) {
                const target = Math.random() * canvas.height * (0.4 + 0.6 * Math.sin((i / barCount) * Math.PI));
                levels[i] += (target - levels[i]) * 0.35;
            } else {
                levels[i] = Math.max(0, levels[i] - 1);
            }
            if (levels[i] > 0) anyVisible = true;

            const h = Math.round(levels[i]);
            const x = i * (barWidth + gap);
            const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
            gradient.addColorStop(0, colourLow);
            gradient.addColorStop(0.6, colourMid);
            gradient.addColorStop(1, colourHigh);
            ctx.fillStyle = gradient;
            ctx.fillRect(x, canvas.height - h, barWidth, h);
        }

        if (musicIsPlaying || anyVisible) {
            visualiserFrame = requestAnimationFrame(draw);
        }
    }
    draw();
}

// ===== SKINS =====
function applyMusicSkin(skin) {
    const windowEl = document.getElementById('music-window');
    if (!windowEl) return;
    windowEl.classList.remove('skin-aero', 'skin-classic');
    windowEl.classList.add('skin-' + skin);
    if (musicIsPlaying) startVisualiser(); // pick up the new skin's colours
}

function toggleMusicSkin() {
    const windowEl = document.getElementById('music-window');
    const skin = windowEl.classList.contains('skin-aero') ? 'classic' : 'aero';
    applyMusicSkin(skin);
    // Only remember skins the visitor picked, so changing the default still works
    try { localStorage.setItem('musicSkin', skin); } catch (e) { /* storage blocked */ }
}

(function restoreMusicSkin() {
    let saved = null;
    try { saved = localStorage.getItem('musicSkin'); } catch (e) { /* storage blocked */ }
    applyMusicSkin(saved === 'classic' || saved === 'aero' ? saved : MUSIC_DEFAULT_SKIN);
})();
