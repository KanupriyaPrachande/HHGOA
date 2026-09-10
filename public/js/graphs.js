window.initGraphs = function() {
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
        <div class="stat-box" style="flex: 2;">
            <div class="label">Queue State</div>
            <div class="value" id="stat-queue">-</div>
        </div>
    `;

    const btnReset = document.getElementById("btn-reset");
    const btnStep = document.getElementById("btn-step");
    const btnPlay = document.getElementById("btn-play");
    const container = document.getElementById("visualizer-container");
    
    const statOp = document.getElementById("stat-op");
    const statStep = document.getElementById("stat-step");
    const statQueue = document.getElementById("stat-queue");

    let currentSteps = [];
    let currentStepIndex = 0;
    let isPlaying = false;
    let playInterval = null;

    function updateInfo() {
        if(window.ALGO_DATA && window.ALGO_DATA.graph_bfs) {
            window.populateLearningModule(window.ALGO_DATA.graph_bfs);
        }
    }

    async function fetchSteps() {
        try {
            const res = await fetch(`/api/graph`);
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
        const step = currentSteps[currentStepIndex];
        statStep.textContent = `${currentStepIndex} / ${currentSteps.length - 1}`;
        statOp.textContent = step.operation || "-";
        statQueue.textContent = step.queue && step.queue.length > 0 ? "[" + step.queue.join(", ") + "]" : "Empty";
    }

    function renderStep(step) {
        if (!step) return;
        
        container.innerHTML = '<div style="position: relative; width: 100%; height: 100%;"></div>';
        const wrap = container.firstChild;
        
        // Draw edges
        step.edges.forEach(edge => {
            const u = step.nodes.find(n => n.id === edge.u);
            const v = step.nodes.find(n => n.id === edge.v);
            if(u && v) {
                const line = document.createElement("div");
                line.style.position = "absolute";
                line.style.backgroundColor = "var(--text-muted)";
                
                const dx = v.x - u.x;
                const dy = v.y - u.y;
                // scale coordinates
                const uX = (u.x / 100) * container.clientWidth;
                const uY = (u.y / 100) * container.clientHeight;
                const vX = (v.x / 100) * container.clientWidth;
                const vY = (v.y / 100) * container.clientHeight;
                
                const rDx = vX - uX;
                const rDy = vY - uY;
                const len = Math.sqrt(rDx*rDx + rDy*rDy);
                const angle = Math.atan2(rDy, rDx) * 180 / Math.PI;
                
                line.style.width = `${len}px`;
                line.style.height = "3px";
                line.style.left = `${u.x}%`;
                line.style.top = `${u.y}%`;
                line.style.transformOrigin = "0 0";
                line.style.transform = `rotate(${angle}deg)`;
                line.style.zIndex = "1";
                
                wrap.appendChild(line);
            }
        });

        // Draw nodes
        step.nodes.forEach(node => {
            const nodeDiv = document.createElement("div");
            nodeDiv.style.position = "absolute";
            nodeDiv.style.left = `${node.x}%`;
            nodeDiv.style.top = `${node.y}%`;
            nodeDiv.style.transform = "translate(-50%, -50%)";
            nodeDiv.style.width = "40px";
            nodeDiv.style.height = "40px";
            nodeDiv.style.display = "flex";
            nodeDiv.style.alignItems = "center";
            nodeDiv.style.justifyContent = "center";
            nodeDiv.style.borderRadius = "50%";
            nodeDiv.style.fontWeight = "bold";
            
            let bg = "var(--node-default)";
            let color = "var(--text-main)";
            let border = "2px solid var(--border-color)";
            
            if (step.visited.includes(node.id)) {
                bg = "var(--node-visited)";
                color = "#fff";
                border = "2px solid var(--node-visited)";
            }
            if (step.current === node.id) {
                bg = "var(--bar-compare)";
                color = "#000";
                border = "2px solid #000";
            }
            
            nodeDiv.style.backgroundColor = bg;
            nodeDiv.style.color = color;
            nodeDiv.style.border = border;
            nodeDiv.style.zIndex = "2";
            nodeDiv.textContent = node.id;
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
        }, 1000);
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
