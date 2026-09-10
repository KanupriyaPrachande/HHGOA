window.initSearching = function() {
    const controlsContainer = document.getElementById("lm-controls");
    controlsContainer.innerHTML = `
        <select id="algo-select">
            <option value="linear">Linear Search</option>
            <option value="binary">Binary Search</option>
        </select>
        <div class="slider-group">
            <label for="size-slider">Array Size: <span id="size-val">15</span></label>
            <input type="range" id="size-slider" min="5" max="30" value="15">
        </div>
        <div class="slider-group">
            <label for="target-input">Target Value</label>
            <input type="number" id="target-input" placeholder="Random" style="width: 80px;">
        </div>
        <div class="slider-group">
            <label for="speed-slider">Speed</label>
            <input type="range" id="speed-slider" min="1" max="100" value="50">
        </div>
        <div class="btn-group">
            <button class="btn btn-secondary" id="btn-reset">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><polyline points="3 3 3 8 8 8"></polyline></svg> Reset
            </button>
            <button class="btn btn-secondary" id="btn-step">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"></polyline></svg> Step
            </button>
            <button class="btn btn-primary" id="btn-play">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Play
            </button>
        </div>
    `;

    const statsContainer = document.getElementById("lm-live-stats");
    statsContainer.innerHTML = `
        <div class="stat-box">
            <div class="label">Target</div>
            <div class="value highlight" id="stat-target">-</div>
        </div>
        <div class="stat-box">
            <div class="label">Step</div>
            <div class="value" id="stat-step">0 / 0</div>
        </div>
        <div class="stat-box">
            <div class="label">Status</div>
            <div class="value" id="stat-status">Searching</div>
        </div>
    `;

    const algoSelect = document.getElementById("algo-select");
    const sizeSlider = document.getElementById("size-slider");
    const sizeVal = document.getElementById("size-val");
    const targetInput = document.getElementById("target-input");
    const speedSlider = document.getElementById("speed-slider");
    const btnReset = document.getElementById("btn-reset");
    const btnStep = document.getElementById("btn-step");
    const btnPlay = document.getElementById("btn-play");
    const container = document.getElementById("visualizer-container");
    
    const statTarget = document.getElementById("stat-target");
    const statStep = document.getElementById("stat-step");
    const statStatus = document.getElementById("stat-status");

    let currentSteps = [];
    let currentStepIndex = 0;
    let isPlaying = false;
    let playInterval = null;
    let currentAlgo = "linear";
    let currentSize = 15;
    let targetValue = -1;
    let isFound = false;

    function updateInfo() {
        if(window.ALGO_DATA && window.ALGO_DATA[currentAlgo]) {
            window.populateLearningModule(window.ALGO_DATA[currentAlgo]);
        }
    }

    async function fetchSteps() {
        try {
            const targetParam = targetInput.value ? `&target=${targetInput.value}` : "";
            const res = await fetch(`/api/search?algo=${currentAlgo}&size=${currentSize}${targetParam}`);
            if(!res.ok) throw new Error("Server error");
            const data = await res.json();
            
            currentSteps = data.steps;
            targetValue = data.target;
            isFound = data.found;
            currentStepIndex = 0;
            
            statTarget.textContent = targetValue;
            statStatus.textContent = "Searching...";
            statStatus.style.color = "var(--text-main)";
            
            updateStats();
            renderStep(currentSteps[0]);
        } catch (err) {
            console.error("Failed to fetch searching steps", err);
            showToast("Failed to connect to C++ backend", "error");
        }
    }

    function updateStats() {
        if (!currentSteps || currentSteps.length === 0) return;
        statStep.textContent = `${currentStepIndex} / ${currentSteps.length - 1}`;
    }

    function renderStep(step) {
        if (!step) return;
        
        // Use a different layout for searching: horizontal boxes
        container.innerHTML = '<div style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; align-items: center; width: 100%; padding: 20px;"></div>';
        const wrap = container.firstChild;
        
        step.array.forEach((val, idx) => {
            const box = document.createElement("div");
            box.style.width = "40px";
            box.style.height = "40px";
            box.style.display = "flex";
            box.style.alignItems = "center";
            box.style.justifyContent = "center";
            box.style.borderRadius = "8px";
            box.style.fontWeight = "bold";
            box.style.fontSize = "14px";
            box.style.backgroundColor = "var(--node-default)";
            box.style.border = "2px solid var(--border-color)";
            box.style.color = "var(--text-main)";
            box.style.position = "relative";
            box.textContent = val;
            
            // Highlight logic
            if (step.current === idx) {
                if (step.found) {
                    box.style.backgroundColor = "var(--success)";
                    box.style.borderColor = "var(--success)";
                    box.style.color = "#fff";
                } else {
                    box.style.backgroundColor = "var(--bar-compare)";
                    box.style.borderColor = "var(--bar-compare)";
                    box.style.color = "#000";
                }
            } else if (currentAlgo === "binary") {
                // In binary search, show range boundaries or grey out discarded ones
                if (idx >= step.left && idx <= step.right) {
                    box.style.borderColor = "var(--primary)";
                } else if (step.left !== -1) {
                    box.style.opacity = "0.3";
                }
                
                // Add pointers
                if (idx === step.left) {
                    addPointer(box, "L");
                }
                if (idx === step.right) {
                    addPointer(box, "R");
                }
                if (idx === step.current && !step.found) {
                    addPointer(box, "M");
                }
            }
            
            wrap.appendChild(box);
        });
        
        // Update status if it's the last step
        if (currentStepIndex === currentSteps.length - 1) {
            if (isFound) {
                statStatus.textContent = "Found!";
                statStatus.style.color = "var(--success)";
            } else {
                statStatus.textContent = "Not Found";
                statStatus.style.color = "var(--danger)";
            }
        }
    }
    
    function addPointer(box, label) {
        const ptr = document.createElement("div");
        ptr.textContent = label;
        ptr.style.position = "absolute";
        ptr.style.top = "-25px";
        ptr.style.fontSize = "12px";
        ptr.style.color = "var(--text-muted)";
        ptr.style.fontWeight = "bold";
        box.appendChild(ptr);
    }

    function stepForward() {
        if (currentStepIndex < currentSteps.length - 1) {
            currentStepIndex++;
            updateStats();
            renderStep(currentSteps[currentStepIndex]);
        } else {
            pause();
            if (isFound) {
                showToast("Target found!", "success");
            } else {
                showToast("Target not found.", "warning");
            }
        }
    }

    function play() {
        if (isPlaying) return;
        if (currentStepIndex >= currentSteps.length - 1) {
            currentStepIndex = 0;
            statStatus.textContent = "Searching...";
            statStatus.style.color = "var(--text-main)";
        }
        
        isPlaying = true;
        btnPlay.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg> Pause';
        
        const maxDelay = 800;
        const minDelay = 50;
        const speedRatio = (parseInt(speedSlider.value) - 1) / 99;
        const delay = maxDelay - (speedRatio * (maxDelay - minDelay));
        
        playInterval = setInterval(() => {
            stepForward();
            if (currentStepIndex >= currentSteps.length - 1) {
                pause();
            }
        }, delay);
    }

    function pause() {
        isPlaying = false;
        btnPlay.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Play';
        clearInterval(playInterval);
    }

    function reset() {
        pause();
        fetchSteps();
    }

    // Event Listeners
    algoSelect.addEventListener("change", (e) => {
        currentAlgo = e.target.value;
        updateInfo();
        reset();
    });

    sizeSlider.addEventListener("input", (e) => {
        sizeVal.textContent = e.target.value;
    });

    sizeSlider.addEventListener("change", (e) => {
        currentSize = e.target.value;
        reset();
    });

    targetInput.addEventListener("change", () => {
        reset();
    });

    speedSlider.addEventListener("input", () => {
        if (isPlaying) {
            pause();
            play();
        }
    });

    btnReset.addEventListener("click", reset);
    btnStep.addEventListener("click", () => { pause(); stepForward(); });
    btnPlay.addEventListener("click", () => { isPlaying ? pause() : play(); });

    // Init
    updateInfo();
    fetchSteps();
};
