// src/engine.ts

export interface Choice {
    text: string;
    label: string;
    desc: string;
    integrityChange: number;
    threatChange: number;
    rbacChange?: number;
    next: string;
    requiredSkill?: string;
    grantSkill?: string;
    grantAchievement?: string;
    action?: string;
}

export interface Scene {
    text: string;
    alert?: {
        title: string;
        target: string;
        rule: string;
    };
    choices: Choice[];
}

class SoundManager {
    public type() {}
    public click() {}
    public error() {}
    public alert() {}
}

export const sampleScenes: Record<string, Scene> = {
    start: {
        text: "[SYSTEM STARTUP COMPLETE]\nLoading modules: OSSEC, Suricata, Elastic Stack... [OK]\nWelcome, Warden. The network perimeter has been breached, but our internal defenses hold. Your mission is to analyze incoming Wazuh alerts, isolate compromised assets, and maintain system integrity.",
        alert: {
            title: "ALERT_ID: 1001 - MULTIPLE FAILED LOGINS",
            target: "DB_SERVER_01",
            rule: "5710 (sshd: Attempt to login using a non-existent user)"
        },
        choices: [
            {
                label: "ACTION_01",
                text: "Block Source IP",
                desc: "Update firewall rules via active response.",
                integrityChange: 0,
                threatChange: -10,
                next: "secure_node",
                grantSkill: "Firewall Admin"
            },
            {
                label: "ACTION_02",
                text: "Ignore Alert",
                desc: "Dismiss as a false positive.",
                integrityChange: -20,
                threatChange: 30,
                next: "breach_detected"
            }
        ]
    },
    secure_node: {
        text: "Active response initiated. IP address blocked successfully across all perimeter firewalls.\n\nSystem remains secure. Awaiting next event...",
        choices: [
            {
                label: "ACTION_01",
                text: "Restart Simulation",
                desc: "Go back to start.",
                integrityChange: 0,
                threatChange: 0,
                next: "start"
            }
        ]
    },
    breach_detected: {
        text: "WARNING: Unauthorized access detected on DB_SERVER_01. The attackers have breached the database container and are attempting lateral movement.",
        alert: {
            title: "ALERT_ID: 5501 - PRIVILEGE ESCALATION",
            target: "DB_SERVER_01",
            rule: "554 (Local privilege escalation attempt)"
        },
        choices: [
            {
                label: "ACTION_01",
                text: "Isolate Segment",
                desc: "Air-gap the affected network segment.",
                integrityChange: -10,
                threatChange: -20,
                next: "secure_node"
            },
            {
                label: "ACTION_02",
                text: "Wait and Monitor",
                desc: "Observe attacker behavior.",
                integrityChange: -100,
                threatChange: 100,
                next: "gameOver"
            }
        ]
    },
    gameOver: {
        text: "CRITICAL FAILURE. SYSTEM COMPROMISED.\n\nZero Trust Protocol failed. The Warden has lost control of the network.",
        choices: [
            {
                label: "SYS_REBOOT",
                text: "Initialize System Restart",
                desc: "Reboot from last clean snapshot.",
                integrityChange: 100,
                threatChange: -100,
                next: "start"
            }
        ]
    }
};

export type Difficulty = 'easy' | 'normal' | 'hard';

export class GameEngine {
    private systemIntegrity: number = 100;
    private threatLevel: number = 0;
    private rbacIntegrity: number = 100;
    private inventory: string[] = [];
    private achievements: string[] = [];
    private alertHistory: { time: string, title: string }[] = [];
    private scenes: Record<string, Scene>;
    private currentSceneId: string = 'start';
    private typingInterval: number | null = null;
    private soundManager = new SoundManager();
    private difficulty: Difficulty = 'normal';

    constructor(scenes: Record<string, Scene>) {
        this.scenes = scenes;
    }

    public start(difficulty: Difficulty = 'normal', forceRestart = false) {
        this.difficulty = difficulty;
        this.setupTerminalMode();
        if (!forceRestart && this.loadState()) {
            this.updateAchievementsUI();
            this.updateToolsUI();
            this.updateAlertsUI();
            this.updateStatsUI();
            this.renderScene(this.currentSceneId);
            return;
        }
        
        this.clearSave();
        this.systemIntegrity = 100;
        this.threatLevel = 0;
        this.rbacIntegrity = 100;
        this.inventory = [];
        this.achievements = [];
        this.alertHistory = [];
        this.currentSceneId = 'start';
        this.updateAchievementsUI();
        this.updateToolsUI();
        this.updateAlertsUI();
        this.updateStatsUI();
        this.renderScene(this.currentSceneId);
    }

    private setupTerminalMode() {
        const input = document.getElementById('cli-input') as HTMLInputElement;
        const suggestionsBox = document.getElementById('cli-suggestions') as HTMLElement;
        if (!input || (input as any)._terminalBound) return;
        (input as any)._terminalBound = true;

        const baseCommands = [
            'help',
            'clear',
            'agent_control',
            'agent_control -l',
            'wazuh-control status',
            '/var/ossec/bin/wazuh-control status',
            'patch',
            'sudo',
            'search rule 5716',
            'search rule 31104',
            'search rule 5501',
            'search rule 100000',
            'search rule 80700'
        ];

        let selectedIndex = -1;
        let currentMatches: string[] = [];

        const updateSuggestions = () => {
            if (!suggestionsBox) return;
            const query = input.value.trim().toLowerCase();
            if (!query) {
                suggestionsBox.classList.add('hidden');
                suggestionsBox.innerHTML = '';
                currentMatches = [];
                selectedIndex = -1;
                return;
            }

            const scene = this.scenes[this.currentSceneId];
            const choiceCommands = scene ? scene.choices.map(c => c.label.toLowerCase()) : [];
            const allCommands = [...baseCommands, ...choiceCommands];

            currentMatches = allCommands.filter(cmd => cmd.toLowerCase().includes(query) && cmd.toLowerCase() !== query);
            
            if (currentMatches.length === 0) {
                suggestionsBox.classList.add('hidden');
                suggestionsBox.innerHTML = '';
                selectedIndex = -1;
                return;
            }

            suggestionsBox.classList.remove('hidden');
            suggestionsBox.innerHTML = currentMatches.map((match, idx) => `
                <div class="px-3 py-1.5 cursor-pointer hover:bg-yellow-200 ${idx === selectedIndex ? 'bg-yellow-300 font-bold' : ''}" data-index="${idx}">
                    &gt; ${match}
                </div>
            `).join('');

            suggestionsBox.querySelectorAll('div').forEach(el => {
                el.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    const idx = Number((el as HTMLElement).getAttribute('data-index'));
                    if (currentMatches[idx]) {
                        input.value = currentMatches[idx];
                        suggestionsBox.classList.add('hidden');
                        input.focus();
                    }
                });
            });
        };

        input.addEventListener('input', () => {
            selectedIndex = -1;
            updateSuggestions();
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                if (selectedIndex >= 0 && currentMatches[selectedIndex]) {
                    e.preventDefault();
                    input.value = currentMatches[selectedIndex];
                    suggestionsBox.classList.add('hidden');
                    return;
                }
                const command = input.value.trim().toLowerCase();
                input.value = '';
                if (suggestionsBox) {
                    suggestionsBox.classList.add('hidden');
                    suggestionsBox.innerHTML = '';
                }
                this.handleTerminalCommand(command);
            } else if (e.key === 'Tab') {
                e.preventDefault();
                if (currentMatches.length > 0) {
                    selectedIndex = (selectedIndex + 1) % currentMatches.length;
                    input.value = currentMatches[selectedIndex];
                    updateSuggestions();
                }
            } else if (e.key === 'ArrowDown') {
                if (currentMatches.length > 0) {
                    e.preventDefault();
                    selectedIndex = Math.min(selectedIndex + 1, currentMatches.length - 1);
                    updateSuggestions();
                }
            } else if (e.key === 'ArrowUp') {
                if (currentMatches.length > 0) {
                    e.preventDefault();
                    selectedIndex = Math.max(selectedIndex - 1, 0);
                    updateSuggestions();
                }
            } else if (e.key === 'Escape') {
                if (suggestionsBox) {
                    suggestionsBox.classList.add('hidden');
                }
            }
        });

        input.addEventListener('blur', () => {
            setTimeout(() => {
                if (suggestionsBox) {
                    suggestionsBox.classList.add('hidden');
                }
            }, 200);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '9') {
                if (document.activeElement !== input) {
                    const index = parseInt(e.key) - 1;
                    this.handleChoiceByIndex(index);
                }
            }
        });
        
        // Auto-focus terminal on click anywhere in the center column
        const centerCol = document.getElementById('terminal-scroll')?.parentElement;
        if (centerCol) {
            centerCol.addEventListener('click', () => input.focus());
        }
    }

    private saveState() {
        const state = {
            currentSceneId: this.currentSceneId,
            systemIntegrity: this.systemIntegrity,
            threatLevel: this.threatLevel,
            rbacIntegrity: this.rbacIntegrity,
            inventory: this.inventory,
            achievements: this.achievements,
            alertHistory: this.alertHistory,
            difficulty: this.difficulty
        };
        localStorage.setItem('wazuh_warden_save', JSON.stringify(state));
    }

    private loadState(): boolean {
        const saved = localStorage.getItem('wazuh_warden_save');
        if (saved) {
            try {
                const state = JSON.parse(saved);
                this.currentSceneId = state.currentSceneId || 'start';
                this.systemIntegrity = state.systemIntegrity ?? 100;
                this.threatLevel = state.threatLevel ?? 0;
                this.rbacIntegrity = state.rbacIntegrity ?? 100;
                this.inventory = state.inventory || [];
                this.achievements = state.achievements || [];
                this.alertHistory = state.alertHistory || [];
                this.difficulty = state.difficulty || 'normal';
                return true;
            } catch (e) {
                console.error("Save state corrupted", e);
            }
        }
        return false;
    }

    private clearSave() {
        localStorage.removeItem('wazuh_warden_save');
    }

    private updateToolsUI() {
        const container = document.getElementById('tools-container');
        if (!container) return;
        
        if (this.inventory.length === 0) {
            container.innerHTML = '<span class="opacity-50 italic" id="tools-empty">No tools available...</span>';
            return;
        }

        container.innerHTML = '';
        this.inventory.forEach(tool => {
            const badge = document.createElement('span');
            badge.className = 'px-2 py-1 bg-[#f8fafc] border border-[#e2e8f0] color-fg rounded shadow-sm';
            badge.innerText = `🔧 ${tool}`;
            container.appendChild(badge);
        });
    }

    private updateAchievementsUI() {
        const container = document.getElementById('achievements-container');
        if (!container) return;
        
        if (this.achievements.length === 0) {
            container.innerHTML = '<span class="opacity-50 italic" id="achievements-empty">None unlocked...</span>';
            return;
        }

        container.innerHTML = '';
        this.achievements.forEach(ach => {
            const badge = document.createElement('span');
            badge.className = 'px-2 py-1 bg-[#f8fafc] border border-[#e2e8f0] color-accent rounded shadow-sm';
            badge.innerText = `🏆 ${ach}`;
            container.appendChild(badge);
        });
    }

    private animateValue(obj: HTMLElement, start: number, end: number, duration: number, suffix: string = "") {
        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerText = Math.floor(progress * (end - start) + start) + suffix;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerText = end + suffix;
            }
        };
        window.requestAnimationFrame(step);
    }

    private updateStatsUI() {
        const integrityText = document.getElementById('integrity-text');
        const integrityBar = document.getElementById('integrity-bar');
        const threatText = document.getElementById('threat-text');
        const threatBar = document.getElementById('threat-bar');
        const complianceText = document.getElementById('compliance-text');
        const complianceBar = document.getElementById('compliance-bar');

        if (integrityText && integrityBar) {
            const currentInt = parseInt(integrityText.innerText) || 0;
            this.animateValue(integrityText, currentInt, this.systemIntegrity, 500, "%");
            integrityBar.style.width = `${Math.max(0, Math.min(100, this.systemIntegrity))}%`;
        }

        if (threatText && threatBar) {
            let threatLabel = "LOW";
            if (this.threatLevel > 66) {
                threatLabel = "CRITICAL";
                threatText.className = `color-alert terminal-font text-lg glitch-anim`;
                document.getElementById('game-container')?.classList.add('glitch-severe');
            } else if (this.threatLevel > 33) {
                threatLabel = "ELEVATED";
                threatText.className = `color-alert terminal-font text-lg`;
                document.getElementById('game-container')?.classList.remove('glitch-severe');
            } else {
                threatText.className = `color-alert terminal-font text-lg`;
                document.getElementById('game-container')?.classList.remove('glitch-severe');
            }
            threatText.innerText = threatLabel;
            threatBar.style.width = `${Math.max(0, Math.min(100, this.threatLevel))}%`;
            document.dispatchEvent(new CustomEvent('threat-update', { detail: this.threatLevel }));
        }
        
        const compliance = Math.floor((this.systemIntegrity - this.threatLevel / 2 + this.rbacIntegrity) / 2);
        if (complianceText && complianceBar) {
            const currentComp = parseInt(complianceText.innerText) || 0;
            this.animateValue(complianceText, currentComp, compliance, 500, "%");
            complianceBar.style.width = `${Math.max(0, Math.min(100, compliance))}%`;
        }

        const rbacText = document.getElementById('rbac-text');
        const rbacBar = document.getElementById('rbac-bar');
        if (rbacText && rbacBar) {
            const currentRbac = parseInt(rbacText.innerText) || 0;
            this.animateValue(rbacText, currentRbac, this.rbacIntegrity, 500, "%");
            rbacBar.style.width = `${Math.max(0, Math.min(100, this.rbacIntegrity))}%`;
        }
    }

    private renderScene(sceneId: string) {
        this.currentSceneId = sceneId;
        this.saveState();
        const scene = this.scenes[sceneId];
        
        if (!scene) {
            console.error(`Scene ${sceneId} not found`);
            return;
        }

        if (this.systemIntegrity <= 0 && sceneId !== 'gameOver') {
            this.renderScene('gameOver');
            return;
        }

        this.updateStatsUI();

        const storyContainer = document.getElementById('story-text');
        const choicesContainer = document.getElementById('choices-container');
        
        if (!storyContainer || !choicesContainer) return;

        choicesContainer.innerHTML = '';
        storyContainer.innerHTML = '';

        let charIndex = 0;
        const textToType = scene.text;
        
        const textElement = document.createElement('div');
        textElement.className = 'fade-in-up color-fg leading-relaxed bg-white p-5 border-3 border-black rounded-lg mb-4 whitespace-pre-wrap font-bold shadow-[4px_4px_0px_#000] relative';
        storyContainer.appendChild(textElement);
        
        if (this.typingInterval) {
            window.clearInterval(this.typingInterval);
        }

        this.typingInterval = window.setInterval(() => {
            textElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            
            if (charIndex % 3 === 0) {
                this.soundManager.type();
            }
            
            const terminalScroll = document.getElementById('terminal-scroll');
            if (terminalScroll) {
                terminalScroll.scrollTop = terminalScroll.scrollHeight;
            }

            if (charIndex >= textToType.length) {
                if (this.typingInterval) window.clearInterval(this.typingInterval);
                this.renderAlert(scene, storyContainer);
                this.renderChoices(scene, choicesContainer);
            }
        }, 15);
    }

    private addAlertToHistory(scene: Scene) {
        if (!scene.alert) return;
        
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour12: false });
        
        this.alertHistory.push({
            time: timeStr,
            title: scene.alert.title
        });
        
        this.updateAlertsUI();
    }

    private updateAlertsUI() {
        const container = document.getElementById('alerts-container');
        if (!container) return;
        
        if (this.alertHistory.length === 0) {
            container.innerHTML = `
              <div class="p-2 border border-[#e2e8f0] bg-[#f8fafc] font-bold rounded">
                <span class="opacity-50">[00:00:00]</span> No active alerts.
              </div>
            `;
            return;
        }
        
        container.innerHTML = '';
        const recent = [...this.alertHistory].reverse().slice(0, 10);
        recent.forEach(alert => {
            const div = document.createElement('div');
            div.className = "p-2 border border-[#e2e8f0] bg-[#f8fafc] font-bold text-[10px] rounded";
            div.innerHTML = `<span class="opacity-50">[${alert.time}]</span> <span class="color-alert">${alert.title}</span>`;
            container.appendChild(div);
        });
    }

    private renderAlert(scene: Scene, container: HTMLElement) {
        if (!scene.alert) return;

        this.soundManager.alert();
        this.addAlertToHistory(scene);

        const alertDiv = document.createElement('div');
        alertDiv.className = 'fade-in-up mt-8 p-4 border-3 border-black bg-red-100 color-alert relative overflow-hidden mb-4 rounded-lg font-bold shadow-[4px_4px_0px_#000]';
        alertDiv.innerHTML = `
            <div class="absolute top-0 left-0 w-3 h-full bg-red-600 animate-pulse"></div>
            <p class="mb-2 terminal-font text-lg border-b-2 border-red-600 pb-2 glitch-anim font-black text-red-700">🚨 ${scene.alert.title}</p>
            <p class="color-fg font-bold">Target: <span class="font-black">${scene.alert.target}</span></p>
            <p class="color-fg font-bold">Rule: <span class="font-black">${scene.alert.rule}</span></p>
        `;
        container.appendChild(alertDiv);
        
        const terminalScroll = document.getElementById('terminal-scroll');
        if (terminalScroll) terminalScroll.scrollTop = terminalScroll.scrollHeight;
    }

    private renderChoices(scene: Scene, container: HTMLElement) {
        const storyContainer = document.getElementById('story-text');
        if (storyContainer) {
            const cursor = document.createElement('p');
            cursor.className = 'fade-in-up font-black flex items-center mt-4';
            cursor.innerHTML = `<span class="color-accent terminal-font">Awaiting tactical input</span><span class="inline-block w-3 h-5 bg-blue-600 animate-pulse ml-2 border border-black"></span>`;
            storyContainer.appendChild(cursor);
        }

        let displayIndex = 1;

        scene.choices.forEach((choice, index) => {
            if (choice.requiredSkill && !this.inventory.includes(choice.requiredSkill)) {
                return;
            }

            const button = document.createElement('button');
            
            button.className = 'fade-in-up w-full p-4 text-left bg-white hover:bg-yellow-100 border-3 border-black rounded-lg shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 transition-all group focus:outline-none';
            button.style.animationDelay = `${index * 0.1}s`;
            button.onclick = () => this.handleChoice(choice);
            
            button.innerHTML = `
                <div class="text-xs font-black text-blue-600 terminal-font flex items-center gap-2 mb-1 group-hover:underline">
                  <span class="opacity-0 group-hover:opacity-100 transition-opacity w-2">-&gt;</span>
                  <span class="bg-black text-yellow-300 px-1.5 py-0.5 rounded border border-black">[${displayIndex}]</span> ${choice.label}
                </div>
                <span class="font-black color-fg block text-sm pl-4">${choice.text}</span>
                <span class="text-xs opacity-80 mt-2 block font-bold color-fg pl-4">⚡ ${choice.desc}</span>
            `;
            container.appendChild(button);
            displayIndex++;
        });
        
        const terminalScroll = document.getElementById('terminal-scroll');
        if (terminalScroll) terminalScroll.scrollTop = terminalScroll.scrollHeight;
    }

    private handleTerminalCommand(command: string) {
        if (!command) return;

        if (command === 'help') {
            this.printToTerminal('Available commands:\n  help                    - Show this message\n  clear                   - Clear terminal output\n  agent_control -l        - List connected agents\n  /var/ossec/bin/wazuh-control status - Check Wazuh services\n  patch                   - Run emergency virtual patch\n  search rule <id>        - Lookup Wazuh rule details\n  sudo                    - [REDACTED]\n  <text>                  - Type a choice label, text, or number');
            return;
        }
        if (command === 'clear') {
            const storyContainer = document.getElementById('story-text');
            if (storyContainer) storyContainer.innerHTML = '';
            return;
        }
        if (command === 'agent_control -l' || command === 'agent_control') {
            this.printToTerminal('Wazuh agent_control. Agent listing:\nID: 000, Name: wazuh-manager (server), IP: 127.0.0.1, Active\nID: 001, Name: HR-DESKTOP-04, IP: 192.168.1.45, Active\nID: 002, Name: DB_SERVER_01, IP: 10.0.0.5, Active\n\nTotal agents: 3 (Active: 3, Disconnected: 0)');
            return;
        }
        if (command === '/var/ossec/bin/wazuh-control status' || command === 'wazuh-control status') {
            this.printToTerminal('wazuh-modulesd is running...\nwazuh-logcollector is running...\nwazuh-syscheckd is running...\nwazuh-analysisd is running...\nwazuh-execd is running...\nwazuh-db is running...\nwazuh-authd is running...\nwazuh-api is running...');
            return;
        }
        if (command === 'patch' || command.startsWith('patch ')) {
            this.printToTerminal('Executing emergency patch script via Wazuh Active Response...\nDependencies updated. Vulnerability Status stabilized.');
            this.systemIntegrity = Math.min(100, this.systemIntegrity + 10);
            this.updateStatsUI();
            return;
        }
        if (command === 'sudo') {
            this.printToTerminal('root access granted. Vulnerability Status boosted.');
            this.systemIntegrity = Math.min(100, this.systemIntegrity + 15);
            this.updateStatsUI();
            return;
        }
        if (command.startsWith('search rule ')) {
            const ruleId = command.replace('search rule ', '').trim();
            this.printToTerminal(`Searching Wazuh Ruleset for ID: ${ruleId}...\n\n[RULE ${ruleId} FOUND]\nDescription: ${this.getRuleDescription(ruleId)}\nGroups: wazuh, ids, ossec\nLevel: ${this.getRuleLevel(ruleId)}`);
            return;
        }

        const scene = this.scenes[this.currentSceneId];
        if (!scene) return;

        const availableChoices = scene.choices.filter(c => !c.requiredSkill || this.inventory.includes(c.requiredSkill));
        
        const numCmd = parseInt(command);
        if (!isNaN(numCmd) && numCmd >= 1 && numCmd <= availableChoices.length) {
            this.printToTerminal(`> ${command}\nExecuting Option [${numCmd}]...`);
            setTimeout(() => this.handleChoice(availableChoices[numCmd - 1]), 500);
            return;
        }

        const matchedChoice = availableChoices.find(c => 
            c.label.toLowerCase() === command || 
            c.text.toLowerCase() === command ||
            c.text.toLowerCase().includes(command) ||
            c.label.toLowerCase().includes(command)
        );

        if (matchedChoice) {
            this.printToTerminal(`> ${command}\nExecuting...`);
            setTimeout(() => this.handleChoice(matchedChoice), 500);
        } else {
            this.printToTerminal(`> ${command}\nCommand not recognized. Type 'help' for available commands.`);
        }
    }

    private printToTerminal(text: string) {
        const storyContainer = document.getElementById('story-text');
        if (!storyContainer) return;
        const div = document.createElement('div');
        div.className = 'fade-in-up color-[#10b981] font-bold terminal-font p-3 mb-4 bg-[#f8fafc] whitespace-pre-wrap text-xs rounded border border-[#e2e8f0]';
        div.innerText = text;
        storyContainer.appendChild(div);
        const terminalScroll = document.getElementById('terminal-scroll');
        if (terminalScroll) terminalScroll.scrollTop = terminalScroll.scrollHeight;
    }

    private handleChoiceByIndex(index: number) {
        const scene = this.scenes[this.currentSceneId];
        if (!scene) return;
        const availableChoices = scene.choices.filter(c => !c.requiredSkill || this.inventory.includes(c.requiredSkill));
        if (index >= 0 && index < availableChoices.length) {
            this.handleChoice(availableChoices[index]);
        }
    }

    private handleChoice(choice: Choice) {
        if (choice.action === 'print_report') {
            this.printComplianceReport();
        }

        if (choice.next === 'start') {
            this.clearSave();
            this.soundManager.click();
            this.start(this.difficulty, true);
            return;
        }

        let integrityMod = 1;
        let threatMod = 1;
        
        if (this.difficulty === 'easy') {
            integrityMod = choice.integrityChange < 0 ? 0.5 : 1.5;
            threatMod = choice.threatChange > 0 ? 0.5 : 1.5;
        } else if (this.difficulty === 'hard') {
            integrityMod = choice.integrityChange < 0 ? 1.5 : 0.8;
            threatMod = choice.threatChange > 0 ? 1.5 : 0.8;
        }

        this.systemIntegrity += (choice.integrityChange * integrityMod);
        this.threatLevel += (choice.threatChange * threatMod);
        if (choice.rbacChange) {
            this.rbacIntegrity += (choice.rbacChange * integrityMod);
        }
        
        this.systemIntegrity = Math.max(0, Math.min(100, this.systemIntegrity));
        this.threatLevel = Math.max(0, Math.min(100, this.threatLevel));
        this.rbacIntegrity = Math.max(0, Math.min(100, this.rbacIntegrity));

        if (choice.integrityChange < -10 || choice.threatChange > 10 || (choice.rbacChange && choice.rbacChange < -10)) {
            this.soundManager.error();
            this.triggerScreenShake();
        } else {
            this.soundManager.click();
        }

        if (choice.grantSkill && !this.inventory.includes(choice.grantSkill)) {
            this.inventory.push(choice.grantSkill);
            this.updateToolsUI();
        }
        
        if (choice.grantAchievement && !this.achievements.includes(choice.grantAchievement)) {
            this.achievements.push(choice.grantAchievement);
            this.updateAchievementsUI();
        }

        this.renderScene(choice.next);
    }

    private triggerScreenShake() {
        const container = document.getElementById('game-container');
        if (container) {
            container.classList.remove('animate-shake', 'animate-damage');
            // Trigger reflow
            void container.offsetWidth;
            container.classList.add('animate-shake', 'animate-damage');
        }
    }

    public printComplianceReport() {
        const score = Math.floor((this.systemIntegrity - this.threatLevel / 2 + this.rbacIntegrity) / 2);
        const finalScore = Math.max(0, Math.min(100, score));
        let grade = "F";
        if (finalScore >= 90) grade = "A+";
        else if (finalScore >= 80) grade = "A";
        else if (finalScore >= 70) grade = "B";
        else if (finalScore >= 60) grade = "C";
        
        const missedVulnerabilities = [];
        if (!this.achievements.includes("Flawless Execution")) missedVulnerabilities.push("Unpatched Apache vulnerability allowed lateral movement.");
        if (!this.achievements.includes("Ransomware Thwarted")) missedVulnerabilities.push("Failed to fully isolate ransomware infection.");
        if (!this.achievements.includes("Zero Trust Enforcer")) missedVulnerabilities.push("Failed to detect and contain insider threat exfiltrating data.");
        if (!this.achievements.includes("SaaS Security Specialist")) missedVulnerabilities.push("M365 tenant was compromised due to BEC and lack of Active Response.");
        if (!this.achievements.includes("Compliance Champion")) missedVulnerabilities.push("Audit requirements were not met efficiently.");
        
        const missedList = missedVulnerabilities.length > 0 
            ? missedVulnerabilities.map(v => `<li>${v}</li>`).join('') 
            : `<li>None. Perfect operational execution.</li>`;

        const html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>GRC Audit Report - Wazuh Warden</title>
            <style>
                body { font-family: 'Courier New', Courier, monospace; background: #f8fafc; color: #0f172a; padding: 40px; }
                .report-container { border: 1px solid #e2e8f0; background: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.2); padding: 40px; max-width: 800px; margin: 0 auto; }
                .header { text-align: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
                h1 { color: #0059C8; text-transform: uppercase; letter-spacing: 2px; }
                .section { margin-bottom: 30px; }
                .section h2 { border-bottom: 1px dashed #e2e8f0; display: inline-block; padding-bottom: 5px; color: #0059C8; }
                .score-box { border: 1px solid #e2e8f0; display: inline-block; padding: 10px 20px; font-size: 24px; font-weight: bold; background: #0059C8; color: #fff; border-radius: 4px; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
                th { background: #f1f5f9; color: #0f172a; }
                .cta-banner { background: linear-gradient(135deg, #1e1b4b, #312e81); color: #fff; padding: 30px; margin: 30px 0; border-radius: 8px; border-left: 6px solid #6366f1; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); font-family: system-ui, -apple-system, sans-serif; }
                .cta-banner h3 { margin-top: 0; color: #818cf8; font-size: 20px; font-weight: 700; }
                .cta-banner p { margin-bottom: 20px; font-size: 15px; line-height: 1.6; }
                .cta-button { display: inline-block; background: #6366f1; color: white; padding: 10px 24px; text-decoration: none; font-weight: bold; border-radius: 4px; transition: background 0.2s; }
                .cta-button:hover { background: #4f46e5; }
                
                .next-steps-list { list-style-type: none; padding-left: 0; }
                .next-steps-list li { margin-bottom: 12px; padding-left: 24px; position: relative; }
                .next-steps-list li::before { content: '→'; position: absolute; left: 0; color: #2563eb; font-weight: bold; }
                
                .exit-widget { text-align: center; margin-top: 40px; }
                .exit-button { display: inline-flex; align-items: center; justify-content: center; gap: 10px; background: #f1f5f9; color: #fff; padding: 15px 30px; text-decoration: none; font-weight: bold; border-radius: 6px; font-family: system-ui, -apple-system, sans-serif; transition: background 0.2s; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
                .exit-button:hover { background: #e2e8f0; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
            </style>
        </head>
        <body>
            <div class="report-container">
                <div class="header">
                    <h1>Official GRC Audit Report</h1>
                    <p>Zero Trust Protocol - Incident Response Assessment</p>
                    <p>Date: ${new Date().toLocaleString()}</p>
                </div>
                
                <div class="section">
                    <h2>Final Security Posture Score</h2>
                    <p>Calculated based on Vulnerability Status, Security Events, and File Integrity/Compliance modules.</p>
                    <div class="score-box">Score: ${finalScore}/100 (Grade: ${grade})</div>
                </div>

                <div class="section">
                    <h2>Performance Summary</h2>
                    <table>
                        <tr><th>Metric</th><th>Value</th></tr>
                        <tr><td>Vulnerability Status</td><td>${this.systemIntegrity}%</td></tr>
                        <tr><td>Security Events (Threat Level)</td><td>${this.threatLevel}%</td></tr>
                        <tr><td>File Integrity / Compliance</td><td>${this.rbacIntegrity}%</td></tr>
                        <tr><td>Tools Acquired</td><td>${this.inventory.length}</td></tr>
                        <tr><td>Achievements Unlocked</td><td>${this.achievements.length}</td></tr>
                    </table>
                </div>

                <div class="section">
                    <h2>Vulnerabilities / Missed Opportunities</h2>
                    <ul>
                        ${missedList}
                    </ul>
                </div>
                
                <div class="section">
                    <h2>Next Steps for Continuous Compliance</h2>
                    <ul class="next-steps-list">
                        <li><strong>Continuous Monitoring:</strong> Integrate Wazuh with your SIEM to establish 24/7 proactive threat hunting.</li>
                        <li><strong>Zero Trust Architecture:</strong> Enforce strict RBAC and multi-factor authentication (MFA) across all SaaS and on-premise endpoints.</li>
                        <li><strong>Automated Active Response:</strong> Expand your playbook to include automated isolation of compromised Entra ID identities.</li>
                    </ul>
                </div>
                
                
                <div class="section" style="text-align: center; margin-top: 50px; border-top: 1px solid #e2e8f0; padding-top: 20px;">
                    <p><strong>AUTHORIZED BY:</strong> Wazuh Warden AI Engine</p>
                </div>
                
                <div class="exit-widget">
                    <a href="https://grchub.eu" class="exit-button">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                        Return to GRCHub.eu - Zero Trust Labs
                    </a>
                </div>
            </div>
        </body>
        </html>
        `;
        
        const printWin = window.open('', '_blank');
        if (printWin) {
            printWin.document.open();
            printWin.document.write(html);
            printWin.document.close();
            printWin.focus();
            setTimeout(() => {
                printWin.print();
            }, 500);
        } else {
            alert("Please allow popups to view the compliance report.");
        }
    }

    private getRuleDescription(ruleId: string): string {
        const rules: Record<string, string> = {
            '5716': 'SSHD authentication failed.',
            '31101': 'Web server 400 error code.',
            '5501': 'PAM: Login session opened.',
            '5502': 'PAM: Login session closed.',
            '502': 'Ossec server started.',
            '503': 'Ossec agent started.',
            '1002': 'Unknown problem somewhere in the system.',
            '31104': 'Common web attack (SQL injection, XSS, etc).',
            '253': 'File added to the system.',
            '254': 'File deleted from the system.',
            '255': 'File modified.',
            '100000': 'Custom rule: Suspicous powershell download detected.',
            '60122': 'Logon failure - Unknown user or bad password.',
            '80700': 'Multiple web server 400 error codes from same source IP.',
            '5710': 'Attempt to login using a non-existent user.',
            '5712': 'SSHD brute force trying to get access to the system.',
        };
        return rules[ruleId] || 'Unknown rule ID. No documentation found.';
    }

    private getRuleLevel(ruleId: string): string {
        const levels: Record<string, string> = {
            '5716': '5',
            '31101': '5',
            '5501': '3',
            '5502': '3',
            '502': '3',
            '503': '3',
            '1002': '2',
            '31104': '6',
            '253': '7',
            '254': '7',
            '255': '7',
            '100000': '12',
            '60122': '5',
            '80700': '10',
            '5710': '5',
            '5712': '10',
        };
        return levels[ruleId] || '0';
    }
}
