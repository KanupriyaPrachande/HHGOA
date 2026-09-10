window.initQueues = function() {
    const controlsContainer = document.getElementById("lm-controls");
    controlsContainer.innerHTML = `
        <div class="slider-group">
            <label for="size-slider">Operations: <span id="size-val">5</span></label>
            <input type="range" id="size-slider" min="3" max="15" value="5">
        </div>
        <div class="slider-group">
            <label for="speed-slider">Speed</label>
            <input type="range" id="speed-slider" min="1" max="100" value="50">
        </div>
        <div class="btn-group">
            <button class="btn btn-secondary" id="btn-reset">Reset</button>
            <button class="btn btn-secondary" id="btn-step">Step</button>
            <button class="btn btn-primary" id="btn-play">Play</button>
        </div>
    `;

    const statsContainer = document.getElementById("lm-live-stats");
    statsContainer.innerHTML = `
        <div class="stat-box">
            <div class="label">Operation</div>
            <div class="value highlight" id="stat-op" style="font-size: 1rem;">-</div>
        </div>
        <div class="stat-box">
            <div class="label">Step</div>
            <div class="value" id="stat-step">0 / 0</div>
        </div>
    `;

    const sizeSlider = document.getElementById("size-slider");
    const sizeVal = document.getElementById("size-val");
    const btnReset = document.getElementById("btn-reset");
    const btnStep = document.getElementById("btn-step");
    const btnPlay = document.getElementById("btn-play");
    const container = document.getElementById("visualizer-container");
    
    const statOp = document.getElementById("stat-op");
    const statStep = document.getElementById("stat-step");

    let currentSteps = [];
    let currentStepIndex = 0;
    let isPlaying = false;
    let playInterval = null;

    function updateInfo() {
        document.getElementById('lm-title').textContent = "Queues";
        document.getElementById('lm-time-complexity').textContent = "Time: O(1)";
        document.getElementById('lm-space-complexity').textContent = "Space: O(N)";
        document.getElementById('lm-how-it-works').innerHTML = "<p>A Queue operates on a First-In-First-Out (FIFO) principle.</p><ul><li><strong>Enqueue:</strong> Adds an item to the back.</li><li><strong>Dequeue:</strong> Removes the item from the front.</li></ul>";
        document.getElementById('lm-cpp-code').textContent = "std::queue<int> q;\nq.push(10);\nint front = q.front();\nq.pop();";
        document.getElementById('lm-applications').innerHTML = "<ul><li>CPU Scheduling</li><li>Printer Queues</li><li>Breadth-First Search (BFS)</li></ul>";
        document.getElementById('lm-interview-corner').innerHTML = "<div><strong>Q: Time complexity of enqueue/dequeue?</strong><br>A: O(1).</div>";
    }

    async function fetchSteps() {
        try {
            const res = await fetch(`/api/queue?size=${sizeSlider.value}`);
            if(!res.ok) throw new Error("Server error");
            const data = await res.json();
            
            currentSteps = data.steps;
            currentStepIndex = 0;
            
            updateStats();
            renderStep(currentSteps[0]);
        } catch (err) {
            console.error("Failed to fetch queue steps", err);
        }
    }

    function updateStats() {
        if (!currentSteps || currentSteps.length === 0) return;
        statStep.textContent = `${currentStepIndex} / ${currentSteps.length - 1}`;
        statOp.textContent = currentSteps[currentStepIndex].operation || "-";
    }

    function renderStep(step) {
        if (!step) return;
        
        container.innerHTML = '<div style="display: flex; gap: 4px; justify-content: center; align-items: center; width: 100%; height: 100%; overflow-x: auto; padding: 20px;"></div>';
        const wrap = container.firstChild;
        
        step.array.forEach((val, idx) => {
            const box = document.createElement("div");
            box.style.width = "40px";
            box.style.height = "40px";
            box.style.display = "flex";
            box.style.alignItems = "center";
            box.style.justifyContent = "center";
            box.style.borderRadius = "4px";
            box.style.fontWeight = "bold";
            box.style.backgroundColor = "var(--success)";
            box.style.color = "white";
            box.textContent = val;
            
            wrap.appendChild(box);
        });
    }

    function stepForward() {
        if (currentStepIndex < currentSteps.length - 1) {
            currentStepIndex++;
            updateStats();
            renderStep(currentSteps[currentStepIndex]);
        } else {
            pause();
        }
    }

    function play() {
        if (isPlaying) return;
        if (currentStepIndex >= currentSteps.length - 1) currentStepIndex = 0;
        isPlaying = true;
        btnPlay.textContent = "Pause";
        playInterval = setInterval(() => {
            stepForward();
            if (currentStepIndex >= currentSteps.length - 1) pause();
        }, 500);
    }

    function pause() {
        isPlaying = false;
        btnPlay.textContent = "Play";
        clearInterval(playInterval);
    }

    function reset() {
        pause();
        fetchSteps();
    }

    sizeSlider.addEventListener("input", (e) => sizeVal.textContent = e.target.value);
    sizeSlider.addEventListener("change", reset);
    btnReset.addEventListener("click", reset);
    btnStep.addEventListener("click", () => { pause(); stepForward(); });
    btnPlay.addEventListener("click", () => { isPlaying ? pause() : play(); });

    updateInfo();
    fetchSteps();
};
