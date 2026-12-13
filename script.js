/*
 * Windows 98 Style Website Template
 * Based on the original Windows template from HTML5-Templates.com
 * Original: https://html5-templates.com/preview/windows.html
 */

let openWindows = new Set();
let activeWindow = null;
let zIndexCounter = 1000;
let draggedElement = null;
let offset = { x: 0, y: 0 };
let selectedIcon = null;

// Height of the taskbar as currently drawn (it differs between themes and screen sizes)
function getTaskbarHeight() {
    const taskbar = document.querySelector('.taskbar');
    return taskbar ? taskbar.offsetHeight : 28;
}

// Small icon shown next to each window's name on the taskbar
const windowIcons = {
    'about': 'vista-icons/about-16.png',
    'projects': 'vista-icons/projects-16.png',
    'artwork': 'vista-icons/artwork-16.png',
    'photos': 'vista-icons/photos-16.png',
    'videos': 'vista-icons/videos-16.png',
    'calculator': 'vista-icons/calculator-16.png',
    'themes': 'vista-icons/themes-16.png',
    'notepad': 'vista-icons/notepad-16.png',
    'music': 'vista-icons/music-16.png'
};

let calcExpression = '';
let calcDisplay = '0';

function openWindow(windowId) {
    const windowEl = document.getElementById(windowId + '-window');
    if (!windowEl) return;

    windowEl.classList.add('visible');
    windowEl.classList.remove('inactive');
    openWindows.add(windowId);

    if (windowId === 'music' && typeof initMusicPlayer === 'function') {
        initMusicPlayer();
    }
    setActiveWindow(windowId);
    addToTaskbar(windowId);
    closeStartMenu();

    clearIconSelection();
}

function closeWindow(windowId) {
    const windowEl = document.getElementById(windowId + '-window');
    if (!windowEl) return;

    windowEl.classList.remove('visible', 'active');
    windowEl.classList.add('inactive');
    openWindows.delete(windowId);

    // Closing a gallery stops any video that's playing in it
    if (typeof closeGalleryViewer === 'function') {
        closeGalleryViewer(windowId);
    }
    removeFromTaskbar(windowId);

    if (openWindows.size > 0) {
        const nextWindow = Array.from(openWindows)[0];
        setActiveWindow(nextWindow);
    } else {
        activeWindow = null;
    }
}

function minimizeWindow(windowId) {
    const windowEl = document.getElementById(windowId + '-window');
    if (!windowEl) return;

    windowEl.classList.remove('visible');
    windowEl.classList.remove('active');
    windowEl.classList.add('inactive');

    const taskbarItem = document.querySelector(`[data-window="${windowId}"]`);
    if (taskbarItem) {
        taskbarItem.classList.remove('active');
    }
}

function maximizeWindow(windowId) {
    const windowEl = document.getElementById(windowId + '-window');
    if (!windowEl) return;

    if (windowEl.style.width === '100vw' || windowEl.classList.contains('maximized')) {
        windowEl.classList.remove('maximized');
        windowEl.style.width = windowEl.dataset.originalWidth || '450px';
        windowEl.style.height = windowEl.dataset.originalHeight || '350px';
        windowEl.style.top = windowEl.dataset.originalTop || '100px';
        windowEl.style.left = windowEl.dataset.originalLeft || '200px';
    } else {
        windowEl.dataset.originalWidth = windowEl.style.width;
        windowEl.dataset.originalHeight = windowEl.style.height;
        windowEl.dataset.originalTop = windowEl.style.top;
        windowEl.dataset.originalLeft = windowEl.style.left;

        windowEl.classList.add('maximized');
        windowEl.style.width = '100vw';
        windowEl.style.height = (window.innerHeight - getTaskbarHeight()) + 'px';
        windowEl.style.top = '0';
        windowEl.style.left = '0';
    }
}

function setActiveWindow(windowId) {
    document.querySelectorAll('.window').forEach(w => {
        w.classList.remove('active');
        w.classList.add('inactive');
    });

    document.querySelectorAll('.taskbar-item').forEach(t => {
        t.classList.remove('active');
    });

    const windowEl = document.getElementById(windowId + '-window');
    if (windowEl) {
        windowEl.classList.add('active');
        windowEl.classList.remove('inactive');
        windowEl.style.zIndex = ++zIndexCounter;
        activeWindow = windowId;
    }

    const taskbarItem = document.querySelector(`[data-window="${windowId}"]`);
    if (taskbarItem) {
        taskbarItem.classList.add('active');
    }
}

function addToTaskbar(windowId) {
    const taskbarItems = document.getElementById('taskbar-items');

    if (document.querySelector(`[data-window="${windowId}"]`)) return;

    const item = document.createElement('div');
    item.className = 'taskbar-item';
    item.setAttribute('data-window', windowId);
    if (windowIcons[windowId]) {
        const icon = document.createElement('img');
        icon.className = 'taskbar-item-icon';
        icon.src = windowIcons[windowId];
        icon.alt = '';
        item.appendChild(icon);
    }
    const label = document.createElement('span');
    label.textContent = getWindowTitle(windowId);
    item.appendChild(label);
    item.onclick = () => toggleWindow(windowId);

    taskbarItems.appendChild(item);
}

function removeFromTaskbar(windowId) {
    const item = document.querySelector(`[data-window="${windowId}"]`);
    if (item) {
        item.remove();
    }
}

function toggleWindow(windowId) {
    const windowEl = document.getElementById(windowId + '-window');
    if (!windowEl) return;

    if (windowEl.classList.contains('visible') && activeWindow === windowId) {
        minimizeWindow(windowId);
    } else {
        windowEl.classList.add('visible');
        setActiveWindow(windowId);
    }
}

function getWindowTitle(windowId) {
    const titles = {
        'about': 'About Me',
        'projects': 'My Projects',
        'artwork': 'My Artwork',
        'photos': 'My Photos',
        'videos': 'My Videos',
        'calculator': 'Calculator',
        'themes': 'Display Properties',
        'notepad': 'Notepad',
        'music': 'My Music'
    };
    return titles[windowId] || windowId;
}

function clearIconSelection() {
    document.querySelectorAll('.icon').forEach(icon => {
        icon.classList.remove('selected');
    });
    selectedIcon = null;
}

function toggleStartMenu() {
    const startMenu = document.getElementById('start-menu');
    const startButton = document.querySelector('.start-button');

    if (startMenu.classList.contains('visible')) {
        startMenu.classList.remove('visible');
        startButton.classList.remove('active');
    } else {
        startMenu.classList.add('visible');
        startButton.classList.add('active');
    }
}

function closeStartMenu() {
    const startMenu = document.getElementById('start-menu');
    const startButton = document.querySelector('.start-button');
    startMenu.classList.remove('visible');
    startButton.classList.remove('active');
}

function showShutdownDialog() {
    closeStartMenu();
    alert('Thanks for visiting my website!\n\nThis is just a demo shutdown dialog.');
}

function calcInput(value) {
    const display = document.getElementById('calc-display');
    if (calcDisplay === '0' && value !== '.') {
        calcDisplay = value;
    } else {
        calcDisplay += value;
    }
    display.value = calcDisplay;
}

function clearCalc() {
    calcDisplay = '0';
    calcExpression = '';
    document.getElementById('calc-display').value = calcDisplay;
}

function calcBackspace() {
    if (calcDisplay.length > 1) {
        calcDisplay = calcDisplay.slice(0, -1);
    } else {
        calcDisplay = '0';
    }
    document.getElementById('calc-display').value = calcDisplay;
}

function calcEqual() {
    try {
        const expression = calcDisplay.replace(/×/g, '*');
        const result = eval(expression);
        calcDisplay = result.toString();
        document.getElementById('calc-display').value = calcDisplay;
    } catch (error) {
        calcDisplay = 'Error';
        document.getElementById('calc-display').value = calcDisplay;
        setTimeout(() => {
            clearCalc();
        }, 1500);
    }
}

function initDragAndDrop() {
    document.addEventListener('mousedown', function(e) {
        const header = e.target.closest('.window-header');
        if (header && !e.target.closest('.window-controls')) {
            draggedElement = header.parentElement;
            const rect = draggedElement.getBoundingClientRect();
            offset.x = e.clientX - rect.left;
            offset.y = e.clientY - rect.top;

            const windowId = draggedElement.id.replace('-window', '');
            setActiveWindow(windowId);

            e.preventDefault();
        }
    });

    document.addEventListener('mousemove', function(e) {
        if (draggedElement) {
            const x = e.clientX - offset.x;
            const y = e.clientY - offset.y;

            const maxX = window.innerWidth - draggedElement.offsetWidth;
            const maxY = window.innerHeight - draggedElement.offsetHeight - getTaskbarHeight();

            draggedElement.style.left = Math.max(0, Math.min(x, maxX)) + 'px';
            draggedElement.style.top = Math.max(0, Math.min(y, maxY)) + 'px';
            draggedElement.dataset.userMoved = 'true';
        }
    });

    document.addEventListener('mouseup', function() {
        draggedElement = null;
    });
}

function updateClock() {
    const clockEl = document.getElementById('clock');
    const now = new Date();
    const timeString = now.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
    clockEl.textContent = timeString;
}

function playWindowsSound() {
    console.log('Windows sound played');
}

document.addEventListener('click', function(e) {
    const startMenu = document.getElementById('start-menu');
    const startButton = document.querySelector('.start-button');

    if (!startMenu.contains(e.target) && !startButton.contains(e.target)) {
        closeStartMenu();
    }

    const window = e.target.closest('.window');
    if (window) {
        const windowId = window.id.replace('-window', '');
        setActiveWindow(windowId);
    }

    const icon = e.target.closest('.icon');
    if (icon) {
        clearIconSelection();
        icon.classList.add('selected');
        selectedIcon = icon;
    } else if (!window) {
        clearIconSelection();
    }
});

document.addEventListener('dblclick', function(e) {
    const icon = e.target.closest('.icon');
    if (icon) {
        icon.click();
    }
});

document.addEventListener('dragstart', function(e) {
    e.preventDefault();
});

document.addEventListener('keydown', function(e) {
    if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
    }

    if (e.key === 'Escape') {
        closeStartMenu();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    initDragAndDrop();
    updateClock();
    setInterval(updateClock, 1000);

    // Desktop only: open About Me on load as a large, centred window
    if (window.matchMedia('(min-width: 769px)').matches) {
        centerAboutWindow();
        setTimeout(() => {
            openWindow('about');
        }, 500);
    }
});

// Desktop only: keep About Me centred when the browser is resized
let aboutResizeFrame = null;
window.addEventListener('resize', function() {
    if (aboutResizeFrame) cancelAnimationFrame(aboutResizeFrame);
    aboutResizeFrame = requestAnimationFrame(() => {
        const aboutEl = document.getElementById('about-window');
        if (!aboutEl || aboutEl.dataset.userMoved) return; // leave it where the visitor put it
        if (!window.matchMedia('(min-width: 769px)').matches) return;
        centerAboutWindow();
    });
});

function centerAboutWindow() {
    const aboutEl = document.getElementById('about-window');
    if (!aboutEl) return;

    const taskbarHeight = getTaskbarHeight();
    const availableHeight = window.innerHeight - taskbarHeight;
    const width = Math.min(800, Math.round(window.innerWidth * 0.7));
    const height = Math.min(600, Math.round(availableHeight * 0.8));

    const left = Math.round((window.innerWidth - width) / 2) + 'px';
    const top = Math.round((availableHeight - height) / 2) + 'px';

    // While maximised, update the size it will restore to instead
    if (aboutEl.classList.contains('maximized')) {
        aboutEl.dataset.originalWidth = width + 'px';
        aboutEl.dataset.originalHeight = height + 'px';
        aboutEl.dataset.originalLeft = left;
        aboutEl.dataset.originalTop = top;
        return;
    }

    aboutEl.style.width = width + 'px';
    aboutEl.style.height = height + 'px';
    aboutEl.style.left = left;
    aboutEl.style.top = top;
}

let currentPreviewTheme = 'default';
let appliedTheme = 'default';

// Preview colours for the Themes window. The real styling lives in style.css.
const themes = {
    default: {
        desktop: "#3a9be6 url('win98-icons/png/windows_xp_14.jpg') center / cover no-repeat",
        glass: 'rgba(120, 185, 235, 0.75)',
        titleText: '#000000',
        aero: true
    },
    pink: {
        desktop: 'linear-gradient(160deg, #ffe3f1 0%, #f7a8cf 55%, #d9609d 100%)',
        glass: 'rgba(240, 140, 190, 0.75)',
        titleText: '#000000',
        aero: true
    },
    lilac: {
        desktop: 'linear-gradient(160deg, #f1e9ff 0%, #c3a9ec 55%, #7b54c4 100%)',
        glass: 'rgba(170, 140, 225, 0.75)',
        titleText: '#000000',
        aero: true
    },
    green: {
        desktop: 'linear-gradient(170deg, #c9f0ff 0%, #8fd6f5 40%, #6cc86a 70%, #2e8a3a 100%)',
        glass: 'rgba(110, 195, 125, 0.75)',
        titleText: '#000000',
        aero: true
    },
    cyberpunk: {
        desktop: 'linear-gradient(135deg, #0a0014 0%, #2a0a4a 50%, #001a2e 100%)',
        glass: 'rgba(40, 15, 70, 0.85)',
        titleText: '#ffffff',
        aero: true
    },
    classic: {
        desktop: "#008080 url('win98-icons/png/windows_xp_14.jpg') center / cover no-repeat",
        glass: '#c0c0c0',
        titleText: '#ffffff',
        aero: false
    }
};

function previewTheme(themeName) {
    currentPreviewTheme = themeName;
    updateThemePreview(themeName);
}

function updateThemePreview(themeName) {
    const theme = themes[themeName];
    const preview = document.getElementById('theme-preview');
    if (!theme || !preview) return;

    preview.classList.toggle('preview-classic', !theme.aero);
    document.getElementById('preview-desktop').style.background = theme.desktop;
    document.getElementById('preview-window').style.background = theme.glass;
    document.getElementById('preview-titlebar').style.color = theme.titleText;
}

function applyCurrentTheme() {
    changeTheme(currentPreviewTheme);
    appliedTheme = currentPreviewTheme;
    alert('Theme applied successfully!');
}

function changeTheme(themeName) {
    const root = document.documentElement;

    if (themeName === 'default') {
        root.removeAttribute('data-theme');
    } else {
        root.setAttribute('data-theme', themeName);
    }
    // Every theme except Windows Classic uses the Aero glass look
    root.classList.toggle('aero', themeName !== 'classic');

    // Keep the music player's skin in step with the theme
    if (typeof matchMusicSkinToTheme === 'function') {
        matchMusicSkinToTheme();
    }

    try { localStorage.setItem('siteTheme', themeName); } catch (e) { /* storage blocked */ }
}

function resetTheme() {
    changeTheme('default');
    previewTheme('default');
    appliedTheme = 'default';
    currentPreviewTheme = 'default';

    document.getElementById('default-theme').checked = true;
}

// Restore the visitor's theme from their last visit
(function restoreTheme() {
    let saved = null;
    try { saved = localStorage.getItem('siteTheme'); } catch (e) { /* storage blocked */ }
    if (!saved || !themes[saved]) {
        updateThemePreview('default');
        return;
    }

    changeTheme(saved);
    appliedTheme = saved;
    currentPreviewTheme = saved;
    const radio = document.getElementById(saved + '-theme');
    if (radio) radio.checked = true;
    updateThemePreview(saved);
})();
