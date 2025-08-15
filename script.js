// Sistema de Skill Tree para Bancos de Dados
class DatabaseSkillTree {
    constructor() {
        this.playerLevel = 1;
        this.skillPoints = 5;
        this.experience = 0;
        this.nextLevelXP = 100;
        this.unlockedSkills = new Set();
        this.availableSkills = new Set();
        this.currentFilter = 'all';
        this.searchQuery = '';
        
        this.skillData = {
            'sql-basics': {
                name: 'SQL Básico',
                description: 'Compreensão fundamental de SELECT, INSERT, UPDATE, DELETE',
                cost: 1,
                tier: 1,
                prerequisites: [],
                benefits: ['+10% velocidade de consultas', '+5% precisão em operações CRUD'],
                icon: '📊'
            },
            'data-types': {
                name: 'Tipos de Dados',
                description: 'Conhecimento de INT, VARCHAR, DATE, BOOLEAN, etc.',
                cost: 1,
                tier: 1,
                prerequisites: [],
                benefits: ['+15% eficiência no armazenamento', '+8% validação de dados'],
                icon: '🔢'
            },
            'normalization': {
                name: 'Normalização',
                description: '1NF, 2NF, 3NF e formas normais',
                cost: 2,
                tier: 1,
                prerequisites: [],
                benefits: ['+20% integridade dos dados', '+12% redução de redundância'],
                icon: '📐'
            },
            'indexes': {
                name: 'Índices',
                description: 'Criação e otimização de índices para performance',
                cost: 2,
                tier: 2,
                prerequisites: ['sql-basics'],
                benefits: ['+25% velocidade de busca', '+18% performance em JOINs'],
                icon: '🔍'
            },
            'constraints': {
                name: 'Constraints',
                description: 'PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK',
                cost: 2,
                tier: 2,
                prerequisites: ['data-types'],
                benefits: ['+20% integridade referencial', '+15% validação automática'],
                icon: '🔒'
            },
            'views': {
                name: 'Views',
                description: 'Criação de views para simplificar consultas',
                cost: 3,
                tier: 2,
                prerequisites: ['sql-basics'],
                benefits: ['+18% reutilização de código', '+12% manutenibilidade'],
                icon: '👁️'
            },
            'stored-procedures': {
                name: 'Stored Procedures',
                description: 'Lógica de negócio no banco de dados',
                cost: 3,
                tier: 3,
                prerequisites: ['sql-basics', 'constraints'],
                benefits: ['+30% performance em operações complexas', '+20% segurança'],
                icon: '⚙️'
            },
            'triggers': {
                name: 'Triggers',
                description: 'Automação de ações no banco',
                cost: 4,
                tier: 3,
                prerequisites: ['sql-basics', 'constraints'],
                benefits: ['+25% automação', '+18% consistência de dados'],
                icon: '⚡'
            },
            'transactions': {
                name: 'Transações',
                description: 'ACID, COMMIT, ROLLBACK',
                cost: 3,
                tier: 3,
                prerequisites: ['sql-basics', 'constraints'],
                benefits: ['+35% confiabilidade', '+25% atomicidade'],
                icon: '🔄'
            },
            'performance-tuning': {
                name: 'Performance Tuning',
                description: 'Otimização avançada de consultas e estrutura',
                cost: 5,
                tier: 4,
                prerequisites: ['indexes', 'stored-procedures'],
                benefits: ['+40% performance geral', '+30% otimização de recursos'],
                icon: '🚀'
            },
            'backup-recovery': {
                name: 'Backup & Recovery',
                description: 'Estratégias de backup e recuperação de dados',
                cost: 4,
                tier: 4,
                prerequisites: ['transactions'],
                benefits: ['+45% confiabilidade', '+35% tempo de recuperação'],
                icon: '💾'
            },
            'replication': {
                name: 'Replicação',
                description: 'Sincronização entre múltiplos bancos',
                cost: 5,
                tier: 4,
                prerequisites: ['transactions', 'views'],
                benefits: ['+38% disponibilidade', '+28% distribuição de carga'],
                icon: '🔄'
            },
            'database-architect': {
                name: 'Arquiteto de Banco',
                description: 'Design de sistemas de banco complexos',
                cost: 8,
                tier: 5,
                prerequisites: ['performance-tuning', 'backup-recovery'],
                benefits: ['+50% escalabilidade', '+40% arquitetura robusta'],
                icon: '🏗️'
            },
            'data-warehouse': {
                name: 'Data Warehouse',
                description: 'Construção de repositórios de dados analíticos',
                cost: 7,
                tier: 5,
                prerequisites: ['performance-tuning', 'replication'],
                benefits: ['+45% análise de dados', '+35% insights estratégicos'],
                icon: '🏪'
            },
            'database-guru': {
                name: 'Guru de Banco de Dados',
                description: 'Mestre supremo de todos os aspectos de BD',
                cost: 10,
                tier: 5,
                prerequisites: ['database-architect', 'data-warehouse'],
                benefits: ['+60% domínio total', '+50% reputação profissional'],
                icon: '👑'
            }
        };
        
        this.init();
    }
    
    init() {
        this.loadGameState();
        this.updateUI();
        this.updateSkillStates();
        this.updateProgressBars();
        this.bindEvents();
        this.showWelcomeMessage();
    }
    
    bindEvents() {
        // Event listeners para skills
        document.querySelectorAll('.skill').forEach(skill => {
            skill.addEventListener('click', (e) => this.onSkillClick(e));
            skill.addEventListener('mouseenter', (e) => this.onSkillHover(e));
            skill.addEventListener('mouseleave', (e) => this.hideSkillInfo());
        });
        
        // Event listeners para botões
        document.getElementById('reset-tree').addEventListener('click', () => this.resetTree());
        document.getElementById('add-xp').addEventListener('click', () => this.addExperience());
        document.getElementById('show-info').addEventListener('click', () => this.showGameInfo());
        document.getElementById('toggle-help').addEventListener('click', () => this.toggleHelp());
        
        // Event listeners para filtros
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e.target.dataset.filter));
        });
        
        // Event listener para busca
        document.getElementById('skill-search').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.applyFilters();
        });
    }
    
    setFilter(filter) {
        this.currentFilter = filter;
        
        // Atualizar botões ativos
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.applyFilters();
    }
    
    applyFilters() {
        document.querySelectorAll('.skill').forEach(skillElement => {
            const skillId = skillElement.dataset.id;
            const skill = this.skillData[skillId];
            let shouldShow = true;
            
            // Aplicar filtro
            if (this.currentFilter === 'unlocked') {
                shouldShow = this.unlockedSkills.has(skillId);
            } else if (this.currentFilter === 'available') {
                shouldShow = this.canUnlockSkill(skillId);
            } else if (this.currentFilter === 'locked') {
                shouldShow = !this.unlockedSkills.has(skillId) && !this.canUnlockSkill(skillId);
            }
            
            // Aplicar busca
            if (shouldShow && this.searchQuery) {
                const matchesSearch = skill.name.toLowerCase().includes(this.searchQuery) ||
                                   skill.description.toLowerCase().includes(this.searchQuery);
                shouldShow = matchesSearch;
            }
            
            // Mostrar/ocultar skill
            if (shouldShow) {
                skillElement.classList.remove('filtered-out');
                if (this.searchQuery) {
                    skillElement.classList.add('highlighted');
                } else {
                    skillElement.classList.remove('highlighted');
                }
            } else {
                skillElement.classList.add('filtered-out');
                skillElement.classList.remove('highlighted');
            }
        });
        
        // Atualizar contadores
        this.updateFilterCounts();
    }
    
    updateFilterCounts() {
        const totalSkills = Object.keys(this.skillData).length;
        const unlockedCount = this.unlockedSkills.size;
        const availableCount = Object.keys(this.skillData).filter(skillId => 
            this.canUnlockSkill(skillId)
        ).length;
        const lockedCount = totalSkills - unlockedCount - availableCount;
        
        // Atualizar texto dos botões de filtro
        document.querySelector('[data-filter="unlocked"]').textContent = `✅ Conhecidas (${unlockedCount})`;
        document.querySelector('[data-filter="available"]').textContent = `🔓 Disponíveis (${availableCount})`;
        document.querySelector('[data-filter="locked"]').textContent = `🔒 Bloqueadas (${lockedCount})`;
    }
    
    onSkillClick(e) {
        const skillElement = e.currentTarget;
        const skillId = skillElement.dataset.id;
        
        if (this.canUnlockSkill(skillId)) {
            this.unlockSkill(skillId);
        } else if (this.unlockedSkills.has(skillId)) {
            this.showSkillDetails(skillId);
        } else {
            this.showSkillRequirements(skillId);
        }
    }
    
    onSkillHover(e) {
        const skillId = e.currentTarget.dataset.id;
        this.showSkillInfo(skillId);
        this.updateNextObjectives(skillId);
    }
    
    updateNextObjectives(skillId) {
        const skill = this.skillData[skillId];
        if (!skill) return;
        
        let objectivesText = '';
        
        if (this.unlockedSkills.has(skillId)) {
            objectivesText = `✅ Você já domina ${skill.name}`;
        } else if (this.canUnlockSkill(skillId)) {
            objectivesText = `🔓 Pode aprender ${skill.name} agora!`;
        } else {
            const missingPrereqs = skill.prerequisites.filter(prereq => 
                !this.unlockedSkills.has(prereq)
            );
            
            if (missingPrereqs.length > 0) {
                const prereqNames = missingPrereqs.map(prereq => 
                    this.skillData[prereq].name
                );
                objectivesText = `🔒 Precisa aprender: ${prereqNames.join(', ')}`;
            } else if (this.skillPoints < skill.cost) {
                objectivesText = `💎 Precisa de ${skill.cost - this.skillPoints} ponto(s) adicional(is)`;
            } else {
                objectivesText = `🎯 ${skill.name} está bloqueada`;
            }
        }
        
        document.getElementById('next-objectives').textContent = objectivesText;
    }
    
    canUnlockSkill(skillId) {
        const skill = this.skillData[skillId];
        if (!skill) return false;
        
        // Verificar se já foi desbloqueada
        if (this.unlockedSkills.has(skillId)) return false;
        
        // Verificar se tem pontos suficientes
        if (this.skillPoints < skill.cost) return false;
        
        // Verificar pré-requisitos
        const prerequisitesMet = skill.prerequisites.every(prereq => 
            this.unlockedSkills.has(prereq)
        );
        
        return prerequisitesMet;
    }
    
    unlockSkill(skillId) {
        const skill = this.skillData[skillId];
        if (!skill) return;
        
        this.skillPoints -= skill.cost;
        this.unlockedSkills.add(skillId);
        
        // Adicionar XP por desbloquear skill
        const xpGain = skill.cost * 10;
        this.addExperience(xpGain);
        
        // Atualizar UI
        this.updateUI();
        this.updateSkillStates();
        this.updateProgressBars();
        this.updateFilterCounts();
        
        // Efeito visual
        this.showUnlockEffect(skillId);
        
        // Salvar estado
        this.saveGameState();
        
        // Verificar se completou um tier
        this.checkTierCompletion();
    }
    
    showUnlockEffect(skillId) {
        const skillElement = document.querySelector(`[data-id="${skillId}"]`);
        if (!skillElement) return;
        
        // Adicionar classe para animação
        skillElement.classList.add('unlocked');
        
        // Criar efeito de partículas
        this.createParticleEffect(skillElement);
        
        // Mostrar mensagem de sucesso
        this.showNotification(`🎉 ${this.skillData[skillId].name} desbloqueada!`, 'success');
        
        // Remover classe após animação
        setTimeout(() => {
            skillElement.classList.remove('unlocked');
        }, 1000);
    }
    
    createParticleEffect(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: 4px;
                height: 4px;
                background: #4CAF50;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: particle-explosion 1s ease-out forwards;
            `;
            
            const angle = (i / 8) * Math.PI * 2;
            const velocity = 100 + Math.random() * 50;
            const finalX = centerX + Math.cos(angle) * velocity;
            const finalY = centerY + Math.sin(angle) * velocity;
            
            particle.style.setProperty('--final-x', finalX + 'px');
            particle.style.setProperty('--final-y', finalY + 'px');
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1000);
        }
    }
    
    updateSkillStates() {
        document.querySelectorAll('.skill').forEach(skillElement => {
            const skillId = skillElement.dataset.id;
            
            // Remover todas as classes de estado
            skillElement.classList.remove('unlocked', 'locked', 'available');
            
            if (this.unlockedSkills.has(skillId)) {
                skillElement.classList.add('unlocked');
                skillElement.querySelector('.skill-status').textContent = '✅ Conhecida';
            } else if (this.canUnlockSkill(skillId)) {
                skillElement.classList.add('available');
                skillElement.querySelector('.skill-status').textContent = '🔓 Disponível';
            } else {
                skillElement.classList.add('locked');
                skillElement.querySelector('.skill-status').textContent = '🔒 Bloqueada';
            }
        });
    }
    
    updateProgressBars() {
        // Progresso geral
        const totalSkills = Object.keys(this.skillData).length;
        const unlockedCount = this.unlockedSkills.size;
        const progressPercentage = (unlockedCount / totalSkills) * 100;
        
        document.getElementById('knowledge-progress').style.width = `${progressPercentage}%`;
        document.getElementById('unlocked-count').textContent = unlockedCount;
        document.getElementById('total-skills').textContent = totalSkills;
        
        // Progresso por tier
        for (let tier = 1; tier <= 5; tier++) {
            const tierSkills = Object.keys(this.skillData).filter(skillId => 
                this.skillData[skillId].tier === tier
            );
            
            const unlockedTierSkills = tierSkills.filter(skillId => 
                this.unlockedSkills.has(skillId)
            );
            
            const tierProgressElement = document.querySelector(`[data-tier="${tier}"]`);
            const tierProgressText = document.querySelector(`.tier-${tier} .tier-progress-text`);
            
            if (tierProgressElement && tierProgressText) {
                const tierProgressPercentage = (unlockedTierSkills.length / tierSkills.length) * 100;
                tierProgressElement.style.width = `${tierProgressPercentage}%`;
                tierProgressText.textContent = `${unlockedTierSkills.length}/${tierSkills.length}`;
            }
        }
    }
    
    updateUI() {
        document.getElementById('player-level').textContent = this.playerLevel;
        document.getElementById('skill-points').textContent = this.skillPoints;
        document.getElementById('experience').textContent = this.experience;
        document.getElementById('next-level').textContent = this.nextLevelXP;
    }
    
    addExperience(amount = 25) {
        this.experience += amount;
        
        // Verificar level up
        while (this.experience >= this.nextLevelXP) {
            this.levelUp();
        }
        
        this.updateUI();
        this.saveGameState();
    }
    
    levelUp() {
        this.playerLevel++;
        this.experience -= this.nextLevelXP;
        this.skillPoints += 2;
        this.nextLevelXP = Math.floor(this.nextLevelXP * 1.5);
        
        this.showNotification(`🎊 LEVEL UP! Agora você é nível ${this.playerLevel}! +2 pontos de habilidade!`, 'levelup');
        
        // Efeito de level up
        document.body.style.animation = 'levelUpEffect 0.5s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 500);
    }
    
    checkTierCompletion() {
        const tiers = [1, 2, 3, 4, 5];
        
        tiers.forEach(tier => {
            const tierSkills = Object.keys(this.skillData).filter(skillId => 
                this.skillData[skillId].tier === tier
            );
            
            const unlockedTierSkills = tierSkills.filter(skillId => 
                this.unlockedSkills.has(skillId)
            );
            
            if (unlockedTierSkills.length === tierSkills.length) {
                this.showNotification(`🏆 Tier ${tier} completo! Todas as habilidades desbloqueadas!`, 'tier-complete');
            }
        });
    }
    
    showSkillInfo(skillId) {
        const skill = this.skillData[skillId];
        if (!skill) return;
        
        const infoElement = document.getElementById('skill-info');
        const contentElement = document.getElementById('skill-info-content');
        
        let status = '';
        if (this.unlockedSkills.has(skillId)) {
            status = '<span class="status-unlocked">✅ Conhecida</span>';
        } else if (this.canUnlockSkill(skillId)) {
            status = '<span class="status-available">🔓 Disponível</span>';
        } else {
            status = '<span class="status-locked">🔒 Bloqueada</span>';
        }
        
        let prerequisitesText = '';
        if (skill.prerequisites.length > 0) {
            const prereqNames = skill.prerequisites.map(prereq => 
                this.skillData[prereq].name
            );
            prerequisitesText = `<strong>Pré-requisitos:</strong> ${prereqNames.join(', ')}`;
        } else {
            prerequisitesText = '<strong>Pré-requisitos:</strong> Nenhum';
        }
        
        contentElement.innerHTML = `
            <div class="skill-info-header">
                <div class="skill-info-icon">${skill.icon}</div>
                <div class="skill-info-title">${skill.name}</div>
                <div class="skill-info-status">${status}</div>
            </div>
            <div class="skill-info-description">${skill.description}</div>
            <div class="skill-info-details">
                <div class="skill-info-cost"><strong>Custo:</strong> ${skill.cost} ponto(s)</div>
                <div class="skill-info-tier"><strong>Tier:</strong> ${skill.tier}</div>
                <div class="skill-info-prereq">${prerequisitesText}</div>
            </div>
            <div class="skill-info-benefits">
                <strong>Benefícios:</strong>
                <ul>
                    ${skill.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                </ul>
            </div>
        `;
        
        infoElement.classList.remove('hidden');
    }
    
    hideSkillInfo() {
        document.getElementById('skill-info').classList.add('hidden');
    }
    
    showSkillRequirements(skillId) {
        const skill = this.skillData[skillId];
        if (!skill) return;
        
        let message = `Para desbloquear ${skill.name}, você precisa:\n\n`;
        
        if (this.skillPoints < skill.cost) {
            message += `• ${skill.cost - this.skillPoints} ponto(s) de habilidade adicional(is)\n`;
        }
        
        if (skill.prerequisites.length > 0) {
            const missingPrereqs = skill.prerequisites.filter(prereq => 
                !this.unlockedSkills.has(prereq)
            );
            
            if (missingPrereqs.length > 0) {
                message += `• Desbloquear: ${missingPrereqs.map(prereq => 
                    this.skillData[prereq].name
                ).join(', ')}\n`;
            }
        }
        
        this.showNotification(message, 'info');
    }
    
    showSkillDetails(skillId) {
        const skill = this.skillData[skillId];
        if (!skill) return;
        
        this.showNotification(`📚 ${skill.name}: ${skill.description}`, 'info');
    }
    
    toggleHelp() {
        const helpPanel = document.getElementById('help-panel');
        helpPanel.classList.toggle('hidden');
        
        const button = document.getElementById('toggle-help');
        if (helpPanel.classList.contains('hidden')) {
            button.textContent = '❓ Ajuda';
        } else {
            button.textContent = '❌ Fechar';
        }
    }
    
    resetTree() {
        if (confirm('Tem certeza que deseja resetar toda a skill tree? Isso não pode ser desfeito!')) {
            this.unlockedSkills.clear();
            this.availableSkills.clear();
            this.skillPoints = 5;
            this.experience = 0;
            this.playerLevel = 1;
            this.nextLevelXP = 100;
            
            this.updateUI();
            this.updateSkillStates();
            this.updateProgressBars();
            this.updateFilterCounts();
            this.saveGameState();
            
            this.showNotification('🔄 Skill tree resetada! Comece sua jornada novamente!', 'reset');
        }
    }
    
    showGameInfo() {
        const totalSkills = Object.keys(this.skillData).length;
        const unlockedCount = this.unlockedSkills.size;
        const completionPercentage = Math.round((unlockedCount / totalSkills) * 100);
        
        const info = `
🎯 <strong>Informações do Jogo</strong>

📊 <strong>Progresso:</strong> ${unlockedCount}/${totalSkills} habilidades (${completionPercentage}%)
🎮 <strong>Nível:</strong> ${this.playerLevel}
⭐ <strong>Pontos de Habilidade:</strong> ${this.skillPoints}
💎 <strong>XP Total:</strong> ${this.experience}

🏆 <strong>Objetivo:</strong> Desbloqueie todas as habilidades para se tornar um Guru de Banco de Dados!

💡 <strong>Dica:</strong> Use os filtros para focar no que você quer ver e a busca para encontrar habilidades específicas!
        `;
        
        this.showNotification(info, 'game-info');
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = message.replace(/\n/g, '<br>');
        
        // Adicionar estilos específicos para cada tipo
        const styles = {
            'success': 'background: linear-gradient(45deg, #4CAF50, #388E3C);',
            'levelup': 'background: linear-gradient(45deg, #FF9800, #F57C00); animation: levelUpPulse 2s infinite;',
            'tier-complete': 'background: linear-gradient(45deg, #9C27B0, #7B1FA2);',
            'reset': 'background: linear-gradient(45deg, #F44336, #D32F2F);',
            'game-info': 'background: linear-gradient(45deg, #2196F3, #1976D2); max-width: 400px; text-align: left;',
            'info': 'background: linear-gradient(45deg, #2196F3, #1976D2);'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 20px;
            border-radius: 10px;
            color: white;
            font-weight: 600;
            z-index: 10000;
            max-width: 300px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            transform: translateX(400px);
            transition: transform 0.3s ease;
            ${styles[type] || styles.info}
        `;
        
        document.body.appendChild(notification);
        
        // Animar entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto-remover após 5 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
    
    showWelcomeMessage() {
        setTimeout(() => {
            this.showNotification(`
🎮 <strong>Bem-vindo à Skill Tree de Bancos de Dados!</strong>

🔍 <strong>Como navegar:</strong>
• <strong>Filtros</strong> para focar no que interessa
• <strong>Busca</strong> para encontrar habilidades específicas
• <strong>Progresso por tier</strong> para acompanhar seu avanço
• <strong>Próximos objetivos</strong> sempre visíveis

🚀 <strong>Comece explorando suas habilidades!</strong>
            `, 'game-info');
        }, 1000);
    }
    
    saveGameState() {
        const gameState = {
            playerLevel: this.playerLevel,
            skillPoints: this.skillPoints,
            experience: this.experience,
            nextLevelXP: this.nextLevelXP,
            unlockedSkills: Array.from(this.unlockedSkills)
        };
        
        localStorage.setItem('databaseSkillTree', JSON.stringify(gameState));
    }
    
    loadGameState() {
        const savedState = localStorage.getItem('databaseSkillTree');
        if (savedState) {
            try {
                const gameState = JSON.parse(savedState);
                this.playerLevel = gameState.playerLevel || 1;
                this.skillPoints = gameState.skillPoints || 5;
                this.experience = gameState.experience || 0;
                this.nextLevelXP = gameState.nextLevelXP || 100;
                this.unlockedSkills = new Set(gameState.unlockedSkills || []);
            } catch (e) {
                console.error('Erro ao carregar estado do jogo:', e);
            }
        }
    }
}

// Adicionar estilos CSS dinâmicos para notificações e partículas
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes particle-explosion {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(var(--final-x) - 50%), calc(var(--final-y) - 50%)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes levelUpEffect {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(1.3) saturate(1.5); }
    }
    
    @keyframes levelUpPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    .notification {
        font-family: 'Exo 2', sans-serif;
        line-height: 1.5;
    }
    
    .skill-info-header {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 20px;
        padding-bottom: 15px;
        border-bottom: 2px solid #4a90e2;
    }
    
    .skill-info-icon {
        font-size: 3rem;
    }
    
    .skill-info-title {
        font-family: 'Orbitron', monospace;
        font-size: 1.5rem;
        font-weight: 700;
        flex-grow: 1;
    }
    
    .skill-info-status {
        padding: 5px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 600;
    }
    
    .status-unlocked {
        background: #4CAF50;
        color: white;
    }
    
    .status-available {
        background: #FF9800;
        color: white;
    }
    
    .status-locked {
        background: #F44336;
        color: white;
    }
    
    .skill-info-description {
        font-size: 1.1rem;
        margin-bottom: 20px;
        color: #b0b0b0;
        line-height: 1.6;
    }
    
    .skill-info-details {
        background: rgba(0, 0, 0, 0.3);
        padding: 15px;
        border-radius: 10px;
        margin-bottom: 20px;
        border: 1px solid #4a90e2;
    }
    
    .skill-info-details > div {
        margin-bottom: 10px;
    }
    
    .skill-info-benefits {
        background: rgba(76, 175, 80, 0.1);
        padding: 15px;
        border-radius: 10px;
        border: 1px solid #4CAF50;
    }
    
    .skill-info-benefits ul {
        margin-top: 10px;
        padding-left: 20px;
    }
    
    .skill-info-benefits li {
        margin-bottom: 5px;
        color: #b0b0b0;
    }
`;

document.head.appendChild(dynamicStyles);

// Inicializar a skill tree quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    window.skillTree = new DatabaseSkillTree();
});
