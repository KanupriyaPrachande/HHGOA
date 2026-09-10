document.addEventListener("DOMContentLoaded", () => {
    const appContainer = document.getElementById("app-root"); // Updated to match index.html
    const tplDashboard = document.getElementById("tpl-dashboard").content;
    const tplLearningModule = document.getElementById("tpl-learning-module").content;
    const tplAbout = document.getElementById("tpl-about").content;

    window.app = {
        currentModule: null,
        
        loadRoute: function(route) {
            appContainer.innerHTML = '';
            
            if (route === 'dashboard') {
                appContainer.appendChild(tplDashboard.cloneNode(true));
                this.currentModule = null;
                // Since inline onClick doesn't map easily to data-module in the new HTML,
                // we don't need to do anything else here. Inline onclick handles it.
            } else if (route === 'about') {
                appContainer.appendChild(tplAbout.cloneNode(true));
                this.currentModule = 'about';
            } else {
                // Learning Modules
                appContainer.appendChild(tplLearningModule.cloneNode(true));
                this.currentModule = route;
                
                // Initialize specific module scripts
                if (route === 'sorting' && window.initSorting) window.initSorting();
                else if (route === 'searching' && window.initSearching) window.initSearching();
                else if (route === 'arrays' && window.initArrays) window.initArrays();
                else if (route === 'linkedlists' && window.initLinkedlists) window.initLinkedlists();
                else if (route === 'stacks' && window.initStacks) window.initStacks();
                else if (route === 'queues' && window.initQueues) window.initQueues();
                else if (route === 'trees' && window.initTrees) window.initTrees();
                else if (route === 'graphs' && window.initGraphs) window.initGraphs();
                else {
                    document.getElementById('lm-title').textContent = route.charAt(0).toUpperCase() + route.slice(1) + ' (Coming Soon)';
                    showToast("Module is under development", "warning");
                }
                
                // Setup copy code button
                const copyBtn = document.getElementById("btn-copy-code");
                if(copyBtn) {
                    copyBtn.addEventListener("click", () => {
                        const code = document.getElementById("lm-cpp-code").textContent;
                        navigator.clipboard.writeText(code).then(() => {
                            showToast("Code copied to clipboard!", "success");
                        }).catch(() => {
                            showToast("Failed to copy code", "error");
                        });
                    });
                }
                
                // Setup accordions
                const interviewCorner = document.getElementById('lm-interview-corner');
                if (interviewCorner) {
                    interviewCorner.addEventListener('click', (e) => {
                        const header = e.target.closest('.accordion-header');
                        if (header) {
                            const item = header.parentElement;
                            item.classList.toggle('active');
                        }
                    });
                }
            }
            window.scrollTo(0, 0);
        }
    };

    // Initial render
    window.app.loadRoute('dashboard');
});

// Global Toast Notification
window.showToast = function(message, type = "success") {
    let container = document.getElementById("toast-container");
    if(!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }
    
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> <span>${message}</span>`;
    
    if(type === 'error') {
        toast.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg> <span>${message}</span>`;
    }
    
    container.appendChild(toast);
    
    setTimeout(() => toast.classList.add("show"), 10);
    
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Global data population helper
window.populateLearningModule = function(data) {
    document.getElementById('lm-title').textContent = data.title;
    document.getElementById('lm-time-complexity').textContent = `Time: ${data.complexity.time}`;
    document.getElementById('lm-space-complexity').textContent = `Space: ${data.complexity.space}`;
    
    const stableBadge = document.getElementById('lm-stable');
    const inplaceBadge = document.getElementById('lm-inplace');
    if(data.complexity.stable !== undefined) {
        stableBadge.style.display = 'inline-block';
        stableBadge.textContent = `Stable: ${data.complexity.stable}`;
    } else { stableBadge.style.display = 'none'; }
    if(data.complexity.inplace !== undefined) {
        inplaceBadge.style.display = 'inline-block';
        inplaceBadge.textContent = `In-Place: ${data.complexity.inplace}`;
    } else { inplaceBadge.style.display = 'none'; }

    document.getElementById('lm-how-it-works').innerHTML = data.howItWorks;
    document.getElementById('lm-cpp-code').textContent = data.code;
    
    if (data.applications) {
        const appsHtml = `<ul>${data.applications.map(app => `<li>${app}</li>`).join('')}</ul>`;
        document.getElementById('lm-applications').innerHTML = appsHtml;
    }
    
    if (data.interview) {
        const interviewHtml = data.interview.map((qa, i) => `
            <div class="accordion-item ${i===0?'active':''}">
                <div class="accordion-header">
                    ${qa.q}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </div>
                <div class="accordion-content">${qa.a}</div>
            </div>
        `).join('');
        document.getElementById('lm-interview-corner').innerHTML = interviewHtml;
    }
};
    // Theme Toggle Logic
    const btnTheme = document.querySelector('.icon-btn[title="Toggle Theme"]');
    if (btnTheme) {
        btnTheme.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
        
        // Restore theme
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-theme');
        }
    }
