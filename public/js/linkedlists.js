window.initLinkedlists = function() {
    const controlsContainer = document.getElementById("lm-controls");
    controlsContainer.innerHTML = `
        <select id="algo-select">
            <option value="insert">Insert at End</option>
            <option value="reverse">Reverse List</option>
        </select>
        <div class="slider-group">
            <label for="size-slider">Initial Size: <span id="size-val">4</span></label>
            <input type="range" id="size-slider" min="1" max="8" value="4">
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

    const algoSelect = document.getElementById("algo-select");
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
    let currentAlgo = "insert";

    function updateInfo() {
        const dataKey = 'll_' + currentAlgo;
        if(window.ALGO_DATA && window.ALGO_DATA[dataKey]) {
            window.populateLearningModule(window.ALGO_DATA[dataKey]);
        }
    }

    async function fetchSteps() {
        try {
            const res = await fetch(`/api/linkedlist?op=${currentAlgo}&size=${sizeSlider.value}`);
            if(!res.ok) throw new Error("Server error");
            const data = await res.json();
            
            currentSteps = data.steps;
            currentStepIndex = 0;
            
            updateStats();
            renderStep(currentSteps[0]);
        } catch (err) {
            console.error("Failed to fetch linkedlist steps", err);
        }
    }

    function updateStats() {
        if (!currentSteps || currentSteps.length === 0) return;
        statStep.textContent = `${currentStepIndex} / ${currentSteps.length - 1}`;
        statOp.textContent = currentSteps[currentStepIndex].operation || "-";
    }

    function renderStep(step) {
        if (!step) return;
        
        container.innerHTML = '<div style="display: flex; gap: 20px; justify-content: center; align-items: center; width: 100%; height: 100%; overflow-x: auto; padding: 20px;"></div>';
        const wrap = container.firstChild;
        
        step.nodes.forEach(node => {
            const box = document.createElement("div");
            box.style.display = "flex";
            box.style.flexDirection = "column";
            box.style.alignItems = "center";
            box.style.gap = "8px";
            
            const nodeDiv = document.createElement("div");
            nodeDiv.style.width = "45px";
            nodeDiv.style.height = "45px";
            nodeDiv.style.display = "flex";
            nodeDiv.style.alignItems = "center";
            nodeDiv.style.justifyContent = "center";
            nodeDiv.style.borderRadius = "8px";
            nodeDiv.style.fontWeight = "bold";
            nodeDiv.style.backgroundColor = (step.current === node.id) ? "var(--bar-compare)" : "var(--node-default)";
            nodeDiv.style.border = (step.head === node.id) ? "3px solid var(--primary)" : "2px solid var(--border-color)";
            nodeDiv.style.color = (step.current === node.id) ? "#000" : "var(--text-main)";
            nodeDiv.textContent = node.value;
            
            const ptrDiv = document.createElement("div");
            ptrDiv.style.fontSize = "11px";
            ptrDiv.style.color = "var(--text-muted)";
            ptrDiv.style.fontWeight = "600";
            ptrDiv.style.fontFamily = "monospace";
            
            if (node.next === -1) {
                ptrDiv.textContent = "next: NULL";
                ptrDiv.style.color = "var(--danger)";
            } else {
                ptrDiv.innerHTML = `next: &rarr; [${node.next}]`;
            }
            
            const idDiv = document.createElement("div");
            idDiv.style.fontSize = "10px";
            idDiv.style.color = "var(--text-muted)";
            idDiv.textContent = `[ID: ${node.id}]`;
            if (step.head === node.id) idDiv.textContent += " (HEAD)";

            box.appendChild(idDiv);
            box.appendChild(nodeDiv);
            box.appendChild(ptrDiv);
            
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
        }, 600);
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

    algoSelect.addEventListener("change", (e) => { currentAlgo = e.target.value; updateInfo(); reset(); });
    sizeSlider.addEventListener("input", (e) => sizeVal.textContent = e.target.value);
    sizeSlider.addEventListener("change", reset);
    btnReset.addEventListener("click", reset);
    btnStep.addEventListener("click", () => { pause(); stepForward(); });
    btnPlay.addEventListener("click", () => { isPlaying ? pause() : play(); });

    updateInfo();
    fetchSteps();
};
