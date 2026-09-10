window.initArrays = function() {
    const controlsContainer = document.getElementById("lm-controls");
    controlsContainer.innerHTML = `
        <select id="algo-select">
            <option value="traverse">Traverse</option>
            <option value="insert">Insert</option>
            <option value="delete">Delete</option>
            <option value="twopointers">Two Pointers</option>
        </select>
        <div class="slider-group">
            <label for="size-slider">Size: <span id="size-val">10</span></label>
            <input type="range" id="size-slider" min="5" max="20" value="10">
        </div>
        <div class="slider-group" id="val-group" style="display:none;">
            <label for="val-input">Value</label>
            <input type="number" id="val-input" value="99" style="width: 60px;">
        </div>
        <div class="slider-group" id="idx-group" style="display:none;">
            <label for="idx-input">Index</label>
            <input type="number" id="idx-input" value="5" style="width: 60px;">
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

    const algoSelect = document.getElementById("algo-select");
    const sizeSlider = document.getElementById("size-slider");
    const sizeVal = document.getElementById("size-val");
    const valInput = document.getElementById("val-input");
    const idxInput = document.getElementById("idx-input");
    const valGroup = document.getElementById("val-group");
    const idxGroup = document.getElementById("idx-group");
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
    let currentAlgo = "traverse";

    function updateInfo() {
        if(currentAlgo === 'insert' || currentAlgo === 'delete') {
            idxGroup.style.display = 'flex';
        } else {
            idxGroup.style.display = 'none';
        }
        if(currentAlgo === 'insert') {
            valGroup.style.display = 'flex';
        } else {
            valGroup.style.display = 'none';
        }

        const dataKey = 'array_' + currentAlgo;
        if(window.ALGO_DATA && window.ALGO_DATA[dataKey]) {
            window.populateLearningModule(window.ALGO_DATA[dataKey]);
        }
    }

    async function fetchSteps() {
        try {
            let url = `/api/array?op=${currentAlgo}&size=${sizeSlider.value}`;
            if (currentAlgo === 'insert') url += `&val=${valInput.value}&idx=${idxInput.value}`;
            if (currentAlgo === 'delete') url += `&idx=${idxInput.value}`;

            const res = await fetch(url);
            if(!res.ok) throw new Error("Server error");
            const data = await res.json();
            
            currentSteps = data.steps;
            currentStepIndex = 0;
            
            updateStats();
            renderStep(currentSteps[0]);
        } catch (err) {
            console.error("Failed to fetch array steps", err);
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
            box.style.width = "45px";
            box.style.height = "45px";
            box.style.display = "flex";
            box.style.flexDirection = "column";
            box.style.alignItems = "center";
            box.style.justifyContent = "center";
            box.style.borderRadius = "4px";
            box.style.fontWeight = "bold";
            box.style.backgroundColor = "var(--node-default)";
            box.style.border = "2px solid var(--border-color)";
            box.style.color = "var(--text-main)";
            box.style.position = "relative";
            box.textContent = val;
            
            const indexLabel = document.createElement("div");
            indexLabel.textContent = idx;
            indexLabel.style.position = "absolute";
            indexLabel.style.bottom = "-20px";
            indexLabel.style.fontSize = "10px";
            indexLabel.style.color = "var(--text-muted)";
            box.appendChild(indexLabel);
            
            if (step.current === idx || step.secondary === idx) {
                box.style.backgroundColor = "var(--bar-compare)";
                box.style.borderColor = "var(--bar-compare)";
                box.style.color = "#000";
                
                const ptr = document.createElement("div");
                ptr.innerHTML = "▼";
                ptr.style.position = "absolute";
                ptr.style.top = "-20px";
                ptr.style.color = "var(--primary)";
                box.appendChild(ptr);
            }
            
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

    algoSelect.addEventListener("change", (e) => {
        currentAlgo = e.target.value;
        updateInfo();
        reset();
    });

    sizeSlider.addEventListener("input", (e) => sizeVal.textContent = e.target.value);
    sizeSlider.addEventListener("change", reset);
    btnReset.addEventListener("click", reset);
    btnStep.addEventListener("click", () => { pause(); stepForward(); });
    btnPlay.addEventListener("click", () => { isPlaying ? pause() : play(); });

    updateInfo();
    fetchSteps();
};
