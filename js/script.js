document.addEventListener('DOMContentLoaded', () => {
    // =====================
    // ANIME FLOATING CHARS
    // =====================
    const animeEmojis = ['🌸', '⭐', '✨', '💫', '🌟', '🎀', '🍙', '🦊', '🐱', '🌙', '🎐', '💮', '🗡️', '🔮', '🪄'];
    function spawnFloatingChar() {
        const el = document.createElement('span');
        el.className = 'anime-float';
        el.textContent = animeEmojis[Math.floor(Math.random() * animeEmojis.length)];
        el.style.left = Math.random() * 100 + 'vw';
        el.style.bottom = '-3rem';
        const duration = 8 + Math.random() * 10;
        const size = 1.2 + Math.random() * 2;
        el.style.fontSize = size + 'rem';
        el.style.animationDuration = duration + 's';
        el.style.animationDelay = '0s';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), duration * 1000);
    }
    // Spawn beberapa sekaligus saat load
    for (let i = 0; i < 8; i++) {
        setTimeout(spawnFloatingChar, i * 700);
    }
    // Terus spawn tiap 2 detik
    setInterval(spawnFloatingChar, 2000);

    // =====================
    // SPARKLE EFFECT HELPER
    // =====================
    function spawnSparkles(x, y) {
        const sparkleEmojis = ['✨', '⭐', '💫', '🌟', '🎉'];
        for (let i = 0; i < 6; i++) {
            const el = document.createElement('span');
            el.className = 'sparkle';
            el.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
            el.style.left = x + 'px';
            el.style.top  = y + 'px';
            const angle = (Math.PI * 2 / 6) * i;
            const dist  = 40 + Math.random() * 40;
            el.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
            el.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
            el.style.animationDelay = (i * 0.05) + 's';
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 900);
        }
    }

    // =====================
    // ANIME TOAST HELPER
    // =====================
    function showAnimeToast(emoji, title, message) {
        // Hapus toast lama kalau ada
        const old = document.querySelector('.anime-toast');
        if (old) old.remove();

        const toast = document.createElement('div');
        toast.className = 'anime-toast';
        toast.innerHTML = `
            <span class="toast-emoji">${emoji}</span>
            <div class="toast-title">${title}</div>
            <div class="toast-msg">${message}</div>
        `;
        document.body.appendChild(toast);
        // Trigger animation
        requestAnimationFrame(() => {
            requestAnimationFrame(() => toast.classList.add('show'));
        });
        // Auto hide setelah 3.5 detik
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 600);
        }, 3500);
    }
    // =====================
    // MOUSE TRAIL EFFECT
    // =====================
    const trailColors = ['#9c7fe0', '#584b9d', '#ffb3d9', '#ffe066', '#80e0ff'];
    let lastTrailTime = 0;
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTrailTime < 30) return; // throttle: max 1 dot per 30ms
        lastTrailTime = now;

        const dot = document.createElement('div');
        dot.className = 'mouse-trail';
        const size = 6 + Math.random() * 10;
        const color = trailColors[Math.floor(Math.random() * trailColors.length)];
        dot.style.width  = size + 'px';
        dot.style.height = size + 'px';
        dot.style.background = color;
        dot.style.left = e.clientX + 'px';
        dot.style.top  = e.clientY + 'px';
        dot.style.boxShadow = `0 0 ${size}px ${color}`;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 600);
    });

    // === LOCAL STORAGE KEYS ===
    const TASKS_KEY = 'dashboard_tasks';
    const LINKS_KEY = 'dashboard_links';
    const NAME_KEY = 'dashboard_name';

    // === ELEMENT SELECTORS ===
    const clockEl = document.getElementById('clock');
    const dateEl = document.getElementById('date');
    const greetingTextEl = document.getElementById('greeting-text');
    const userNameEl = document.getElementById('user-name');

    const timerDisplay = document.getElementById('timer-display');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    const resetBtn = document.getElementById('reset-btn');
    const customMinutesInput = document.getElementById('custom-minutes');
    const setTimerBtn = document.getElementById('set-timer-btn');

    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const taskError = document.getElementById('task-error');

    const linkForm = document.getElementById('link-form');
    const linkNameInput = document.getElementById('link-name-input');
    const linkUrlInput = document.getElementById('link-url-input');
    const linksContainer = document.getElementById('links-container');

    // === DATA STATES ===
    let tasks = JSON.parse(localStorage.getItem(TASKS_KEY)) || [];
    const defaultLinks = [
        { name: 'Google', url: 'https://google.com' },
        { name: 'Gmail', url: 'https://mail.google.com' },
        { name: 'Calendar', url: 'https://calendar.google.com' }
    ];
    let savedLinks = JSON.parse(localStorage.getItem(LINKS_KEY));
    // Kalau belum ada data atau kosong, pakai default
    let links = (savedLinks && savedLinks.length > 0) ? savedLinks : defaultLinks;

    // === 1. GREETING & CLOCK SYSTEM ===
    function updateClock() {
        const now = new Date();
        
        // Time format
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        clockEl.textContent = `${hours}:${minutes}:${seconds}`;

        // Date format
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('en-US', options);

        // Dynamic Greeting
        let greeting = 'Good Night';
        if (now.getHours() < 12) greeting = 'Good Morning';
        else if (now.getHours() < 17) greeting = 'Good Afternoon';
        else if (now.getHours() < 22) greeting = 'Good Evening';
        
        // Update greeting text preserving the span child
        greetingTextEl.firstChild.textContent = `${greeting}, `;
    }
    
    // Challenge: Custom Name in Greeting
    userNameEl.textContent = localStorage.getItem(NAME_KEY) || 'User';
    userNameEl.addEventListener('blur', () => {
        let name = userNameEl.textContent.trim();
        if(!name) name = 'User';
        userNameEl.textContent = name;
        localStorage.setItem(NAME_KEY, name);
    });
    
    setInterval(updateClock, 1000);
    updateClock();


    // === 2. FOCUS TIMER SYSTEM ===
    let timerInterval = null;
    let totalSeconds = 25 * 60; 

    function updateTimerDisplay() {
        const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
        const secs = String(totalSeconds % 60).padStart(2, '0');
        timerDisplay.textContent = `${mins}:${secs}`;
    }

    // Challenge: Change Pomodoro Time
    setTimerBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        const newMins = parseInt(customMinutesInput.value);
        if (newMins > 0 && newMins <= 60) {
            totalSeconds = newMins * 60;
            updateTimerDisplay();
        }
    });

    startBtn.addEventListener('click', () => {
        if (timerInterval !== null) return;
        timerDisplay.classList.add('timer-running');
        timerInterval = setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                updateTimerDisplay();
            } else {
                clearInterval(timerInterval);
                timerInterval = null;
                timerDisplay.classList.remove('timer-running');
                showAnimeToast('🎉', 'Focus selesai!', 'Kamu hebat! Saatnya istirahat sebentar. ☕');
            }
        }, 1000);
    });

    stopBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        timerDisplay.classList.remove('timer-running');
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        timerDisplay.classList.remove('timer-running');
        const currentSettingMins = parseInt(customMinutesInput.value) || 25;
        totalSeconds = currentSettingMins * 60;
        updateTimerDisplay();
    });

    updateTimerDisplay();


    // === 3. TO-DO LIST SYSTEM ===
    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = `task-item ${task.done ? 'done' : ''}`;
            
            li.innerHTML = `
                <div class="task-left">
                    <input type="checkbox" ${task.done ? 'checked' : ''} data-index="${index}">
                    <span contenteditable="true" data-index="${index}" class="editable-task">${task.text}</span>
                </div>
                <button class="btn-danger btn-sm delete-task-btn" data-index="${index}">Delete</button>
            `;
            taskList.appendChild(li);
        });
        localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = taskInput.value.trim();
        
        // Challenge: Prevent Duplicate Tasks
        const isDuplicate = tasks.some(task => task.text.toLowerCase() === taskText.toLowerCase());
        if (isDuplicate) {
            taskError.textContent = 'This task already exists!';
            return;
        }
        taskError.textContent = '';

        tasks.push({ text: taskText, done: false });
        taskInput.value = '';
        renderTasks();

        // Sparkle effect dari tombol Add
        const addBtn = taskForm.querySelector('button[type="submit"]');
        const rect = addBtn.getBoundingClientRect();
        spawnSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2);
        showAnimeToast('📝', 'Task ditambahkan!', `"${taskText}" masuk ke list. Ayo selesaikan! 💪`);
    });

    taskList.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        if (e.target.type === 'checkbox') {
            tasks[index].done = e.target.checked;
            renderTasks();
        } else if (e.target.classList.contains('delete-task-btn')) {
            tasks.splice(index, 1);
            renderTasks();
        }
    });

    // MVP requirement: Edit task inline
    taskList.addEventListener('blur', (e) => {
        if (e.target.classList.contains('editable-task')) {
            const index = e.target.dataset.index;
            const newText = e.target.textContent.trim();
            if (newText) {
                tasks[index].text = newText;
                localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
            } else {
                renderTasks(); 
            }
        }
    }, true);

    renderTasks();


    // === 4. QUICK LINKS SYSTEM ===
    function renderLinks() {
        linksContainer.innerHTML = '';
        links.forEach((link, index) => {
            const anchor = document.createElement('a');
            anchor.href = link.url;
            anchor.target = '_blank';
            anchor.className = 'link-btn';
            anchor.innerHTML = `
                ${link.name}
                <button class="delete-link-btn" data-index="${index}">×</button>
            `;
            
            // Prevent link from opening if user is trying to delete it
            anchor.querySelector('.delete-link-btn').addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                links.splice(index, 1);
                localStorage.setItem(LINKS_KEY, JSON.stringify(links));
                renderLinks();
            });

            linksContainer.appendChild(anchor);
        });
        localStorage.setItem(LINKS_KEY, JSON.stringify(links));
    }

    linkForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = linkNameInput.value.trim();
        let url = linkUrlInput.value.trim();

        // Basic URL validation helper
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }

        links.push({ name, url });
        linkNameInput.value = '';
        linkUrlInput.value = '';
        renderLinks();
    });

    renderLinks();
});