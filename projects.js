/*
 * My Projects - Vista-style Explorer window
 * Each project shows as a folder. Click one to see its details,
 * double-click (or press Enter) to open it on GitHub.
 */

// ===== YOUR PROJECTS =====
// Add one line per project. "tags" is the short grey line under the name.
const PROJECTS = [
    {
        name: 'asteroids',
        url: 'https://github.com/FaithSc0tt/asteroids',
        description: 'An Asteroids game built with Python and Pygame, following the Boot.dev course.',
        tags: 'Python · Pygame'
    },
    // {
    //     name: 'another-project',
    //     url: 'https://github.com/FaithSc0tt/another-project',
    //     description: 'What it is and what you learned making it.',
    //     tags: 'JavaScript · HTML · CSS'
    // },
];

let selectedProjectIndex = -1;

// Draws a folder for every project that matches the search box
function renderProjects(filter) {
    const container = document.getElementById('explorer-items');
    if (!container) return;

    const query = (filter || '').trim().toLowerCase();
    container.innerHTML = '';
    selectProject(-1);

    let shown = 0;
    PROJECTS.forEach((project, index) => {
        const haystack = (project.name + ' ' + project.description + ' ' + project.tags).toLowerCase();
        if (query && !haystack.includes(query)) return;
        shown++;

        const item = document.createElement('div');
        item.className = 'explorer-item';
        item.tabIndex = 0;
        item.setAttribute('role', 'option');
        item.title = 'Double-click to open on GitHub';
        item.dataset.index = index;

        const icon = document.createElement('img');
        icon.src = 'vista-icons/folder-48.png';
        icon.alt = '';

        const text = document.createElement('div');
        text.className = 'explorer-item-text';
        const name = document.createElement('span');
        name.className = 'explorer-item-name';
        name.textContent = project.name;
        const meta = document.createElement('span');
        meta.className = 'explorer-item-meta';
        meta.textContent = project.tags || '';
        text.append(name, meta);

        item.append(icon, text);
        item.addEventListener('click', () => selectProject(index));
        item.addEventListener('dblclick', () => openProject(index));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') openProject(index);
        });
        item.addEventListener('focus', () => selectProject(index));
        container.appendChild(item);
    });

    if (shown === 0) {
        const empty = document.createElement('div');
        empty.className = 'explorer-empty';
        empty.textContent = query ? 'No items match your search.' : 'This folder is empty.';
        container.appendChild(empty);
    }

    updateProjectCount(shown);
}

// Highlights a project and shows it in the details pane (-1 clears it)
function selectProject(index) {
    selectedProjectIndex = index;

    document.querySelectorAll('.explorer-item').forEach(item => {
        item.classList.toggle('selected', Number(item.dataset.index) === index);
    });

    const project = PROJECTS[index];
    const openButtons = [document.getElementById('explorer-open-btn'), document.getElementById('explorer-details-open')];
    openButtons.forEach(btn => { if (btn) btn.disabled = !project; });

    const nameEl = document.getElementById('explorer-details-name');
    const descEl = document.getElementById('explorer-details-desc');
    const metaEl = document.getElementById('explorer-details-meta');
    if (!nameEl) return;

    if (project) {
        nameEl.textContent = project.name;
        descEl.textContent = project.description || '';
        metaEl.textContent = project.tags ? 'Built with: ' + project.tags : '';
    } else {
        const count = document.querySelectorAll('.explorer-item').length;
        nameEl.textContent = count + (count === 1 ? ' item' : ' items');
        descEl.textContent = 'Select a project to see its details. Double-click to open it on GitHub.';
        metaEl.textContent = '';
    }
}

function updateProjectCount(count) {
    if (selectedProjectIndex === -1) selectProject(-1);
    const status = document.getElementById('explorer-count');
    if (status) status.textContent = count + (count === 1 ? ' item' : ' items');
}

function openProject(index) {
    const project = PROJECTS[index];
    if (project) window.open(project.url, '_blank', 'noopener');
}

function openSelectedProject() {
    openProject(selectedProjectIndex);
}

renderProjects();
