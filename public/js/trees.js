window.initTrees = function() {
    const controlsContainer = document.getElementById("lm-controls");
    controlsContainer.innerHTML = `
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
        if(window.ALGO_DATA && window.ALGO_DATA.tree_bst) {
            window.populateLearningModule(window.ALGO_DATA.tree_bst);
        }
    }

    async function fetchSteps() {
        try {
            const res = await fetch(`/api/tree`);
            if(!res.ok) throw new Error("Server error");
            const data = await res.json();
            
            currentSteps = data.steps;
            currentStepIndex = 0;
            
            updateStats();
            renderStep(currentSteps[0]);
        } catch (err) {
            console.error(err);
        }
    }

    function updateStats() {
        if (!currentSteps || currentSteps.length === 0) return;
        statStep.textContent = `${currentStepIndex} / ${currentSteps.length - 1}`;
        statOp.textContent = currentSteps[currentStepIndex].operation || "-";
    }

    function renderStep(step) {
        if (!step) return;
        
        container.innerHTML = '<div style="position: relative; width: 100%; height: 100%;"></div>';
        const wrap = container.firstChild;
        
        step.nodes.forEach(node => {
            if(node.parent_id !== -1) {
                const parent = step.nodes.find(n => n.id === node.parent_id);
                if(parent) {
                    const line = document.createElement("div");
                    line.style.position = "absolute";
                    line.style.backgroundColor = "var(--text-muted)";
                    
                    const dx = node.x - parent.x;
                    const dy = node.y - parent.y;
                    const len = Math.sqrt(dx*dx + dy*dy);
                    const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                    
                    line.style.width = `${len}px`;
                    line.style.height = "2px";
                    line.style.left = `${parent.x}%`;
                    line.style.top = `${parent.y + 15}px`;
                    line.style.transformOrigin = "0 0";
                    line.style.transform = `rotate(${angle}deg)`;
                    line.style.zIndex = "1";
                    
                    wrap.appendChild(line);
                }
            }
        });

        step.nodes.forEach(node => {
            const nodeDiv = document.createElement("div");
            nodeDiv.style.position = "absolute";
            nodeDiv.style.left = `${node.x}%`;
            nodeDiv.style.top = `${node.y}px`;
            nodeDiv.style.transform = "translate(-50%, -50%)";
            nodeDiv.style.width = "40px";
            nodeDiv.style.height = "40px";
            nodeDiv.style.display = "flex";
            nodeDiv.style.alignItems = "center";
            nodeDiv.style.justifyContent = "center";
            nodeDiv.style.borderRadius = "50%";
            nodeDiv.style.fontWeight = "bold";
            nodeDiv.style.backgroundColor = (step.current === node.id) ? "var(--bar-compare)" : "var(--node-default)";
            nodeDiv.style.border = "2px solid var(--border-color)";
            nodeDiv.style.color = (step.current === node.id) ? "#000" : "var(--text-main)";
            nodeDiv.style.zIndex = "2";
            nodeDiv.textContent = node.value;
            wrap.appendChild(nodeDiv);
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
        }, 800);
    }

    function pause() {
        isPlaying = false;
        btnPlay.textContent = "Play";
        clearInterval(playInterval);
    }

    function reset() { pause(); fetchSteps(); }

    btnReset.addEventListener("click", reset);
    btnStep.addEventListener("click", () => { pause(); stepForward(); });
    btnPlay.addEventListener("click", () => { isPlaying ? pause() : play(); });

    updateInfo();
    fetchSteps();
};
