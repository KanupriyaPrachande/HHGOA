window.initSorting = function() {
    // Inject Controls
    const controlsContainer = document.getElementById("lm-controls");
    controlsContainer.innerHTML = `
        <select id="algo-select">
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="merge">Merge Sort</option>
            <option value="quicksort">Quick Sort</option>
            <option value="heapsort">Heap Sort</option>
        </select>
        <div class="slider-group">
            <label for="size-slider">Array Size: <span id="size-val">30</span></label>
            <input type="range" id="size-slider" min="5" max="100" value="30">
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

    // Inject Live Stats
    const statsContainer = document.getElementById("lm-live-stats");
    statsContainer.innerHTML = `
        <div class="stat-box">
            <div class="label">Step</div>
            <div class="value" id="stat-step">0 / 0</div>
        </div>
        <div class="stat-box">
            <div class="label">Comparisons</div>
            <div class="value" id="stat-comp">0</div>
        </div>
        <div class="stat-box">
            <div class="label">Swaps</div>
            <div class="value" id="stat-swap">0</div>
        </div>
    `;

    // Elements
    const algoSelect = document.getElementById("algo-select");
    const sizeSlider = document.getElementById("size-slider");
    const sizeVal = document.getElementById("size-val");
    const speedSlider = document.getElementById("speed-slider");
    const btnReset = document.getElementById("btn-reset");
    const btnStep = document.getElementById("btn-step");
    const btnPlay = document.getElementById("btn-play");
    const container = document.getElementById("visualizer-container");
    
    const statStep = document.getElementById("stat-step");
    const statComp = document.getElementById("stat-comp");
    const statSwap = document.getElementById("stat-swap");

    // State
    let currentSteps = [];
    let currentStepIndex = 0;
    let isPlaying = false;
    let playInterval = null;
    let currentAlgo = "bubble";
    let currentSize = 30;
    let comparisons = 0;
    let swaps = 0;

    function updateInfo() {
        if(window.ALGO_DATA && window.ALGO_DATA[currentAlgo]) {
            window.populateLearningModule(window.ALGO_DATA[currentAlgo]);
        }
    }

    async function fetchSteps() {
        try {
            const res = await fetch(`/api/sort?algo=${currentAlgo}&size=${currentSize}`);
            if(!res.ok) throw new Error("Server error");
            const data = await res.json();
            
            currentSteps = data.steps;
            currentStepIndex = 0;
            comparisons = 0;
            swaps = 0;
            updateStats();
            renderStep(currentSteps[0]);
        } catch (err) {
            console.error("Failed to fetch sorting steps", err);
            showToast("Failed to connect to C++ backend", "error");
        }
    }

    function updateStats() {
        if (!currentSteps || currentSteps.length === 0) return;
        statStep.textContent = `${currentStepIndex} / ${currentSteps.length - 1}`;
        
        // Calculate cumulative comparisons and swaps
        let c = 0;
        let s = 0;
        for(let i=0; i<=currentStepIndex; i++){
            if(currentSteps[i].compare && currentSteps[i].compare.length > 0) c++;
            if(currentSteps[i].swap && currentSteps[i].swap.length > 0) s++;
            if(currentSteps[i].overwrite && currentSteps[i].overwrite.length > 0) s++; // Overwrites count as swaps for stats
        }
        statComp.textContent = c;
        statSwap.textContent = s;
    }

    function renderStep(step) {
        if (!step) return;
        
        container.innerHTML = '';
        const maxVal = Math.max(...step.array);
        
        step.array.forEach((val, idx) => {
            const bar = document.createElement("div");
            bar.className = "array-bar";
            
            const heightPct = Math.max((val / maxVal) * 100, 2);
            bar.style.height = `${heightPct}%`;
            
            // Only show values if array size is relatively small
            if (currentSize <= 40) {
                bar.textContent = val;
            }
            
            if (step.compare && step.compare.includes(idx)) {
                bar.style.backgroundColor = "var(--bar-compare)";
            } else if (step.swap && step.swap.includes(idx)) {
                bar.style.backgroundColor = "var(--bar-swap)";
            } else if (step.overwrite && step.overwrite.includes(idx)) {
                bar.style.backgroundColor = "var(--bar-swap)";
            } else if (currentStepIndex === currentSteps.length - 1) {
                bar.style.backgroundColor = "var(--bar-sorted)";
            }
            
            container.appendChild(bar);
        });
    }

    function stepForward() {
        if (currentStepIndex < currentSteps.length - 1) {
            currentStepIndex++;
            updateStats();
            renderStep(currentSteps[currentStepIndex]);
        } else {
            pause();
            showToast("Sorting complete!", "success");
        }
    }

    function play() {
        if (isPlaying) return;
        if (currentStepIndex >= currentSteps.length - 1) {
            currentStepIndex = 0;
        }
        
        isPlaying = true;
        btnPlay.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg> Pause';
        
        const maxDelay = 500;
        const minDelay = 10;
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
