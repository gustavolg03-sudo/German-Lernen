/**
 * Deutsch Lernen - Aplicativo de Estudo de Alemão
 * Arquivo principal da aplicação
 */

// Importar módulos
import { StorageManager } from './modules/storage.js';
import { ProgressManager } from './modules/progress.js';
import { ExerciseManager } from './modules/exercises.js';
import { VoiceRecognition } from './modules/voice.js';
import { ConversationManager } from './modules/conversation.js';
import { SentenceCorrector } from './modules/corrector.js';
import { StoryManager } from './modules/stories.js';
import { SurvivalMode } from './modules/survival.js';
import { SpacedRepetition } from './modules/spaced-repetition.js';
import { ThemeManager } from './modules/theme.js';
import { loadLessons } from './modules/lessons-loader.js';

// Instâncias globais
let storageManager;
let progressManager;
let exerciseManager;
let voiceRecognition;
let conversationManager;
let sentenceCorrector;
let storyManager;
let survivalMode;
let spacedRepetition;
let themeManager;

// Estado da aplicação
const appState = {
    currentPage: 'dashboard',
    currentLevel: 'A1',
    lessons: {},
    userProgress: null
};

/**
 * Inicialização da aplicação
 */
async function init() {
    try {
        console.log('🇩🇪 Inicializando Deutsch Lernen...');
        
        // Verificar se estamos em um servidor HTTP (necessário para módulos ES6)
        if (location.protocol === 'file:') {
            console.warn('⚠️ Módulos ES6 requerem servidor HTTP. Use: python -m http.server 8000');
            alert('⚠️ Este aplicativo precisa ser executado em um servidor HTTP.\n\nUse: python -m http.server 8000\nDepois acesse: http://localhost:8000');
            return;
        }
        
        // Inicializar gerenciadores
        storageManager = new StorageManager();
        progressManager = new ProgressManager(storageManager);
        exerciseManager = new ExerciseManager(progressManager);
        voiceRecognition = new VoiceRecognition();
        sentenceCorrector = new SentenceCorrector();
        conversationManager = new ConversationManager(sentenceCorrector, voiceRecognition);
        storyManager = new StoryManager(progressManager);
        survivalMode = new SurvivalMode(progressManager);
        spacedRepetition = new SpacedRepetition(storageManager);
        themeManager = new ThemeManager();
        
        // Carregar dados
        await loadLessonsData();
        
        // Configurar eventos
        setupEventListeners();
        
        // Carregar progresso do usuário
        appState.userProgress = progressManager.getUserProgress();
        
        // Atualizar UI inicial
        updateDashboard();
        updateNavigation();
        
        // Aplicar tema salvo
        themeManager.init();
        
        console.log('✅ Aplicativo inicializado com sucesso!');
    } catch (error) {
        console.error('❌ Erro na inicialização:', error);
        alert('Erro ao inicializar aplicativo. Verifique o console para mais detalhes.');
    }
}

/**
 * Carregar dados das lições
 */
async function loadLessonsData() {
    try {
        appState.lessons = await loadLessons();
        console.log('✅ Lições carregadas:', Object.keys(appState.lessons));
    } catch (error) {
        console.error('❌ Erro ao carregar lições:', error);
        // Criar dados padrão se não existirem
        appState.lessons = getDefaultLessons();
    }
}

/**
 * Configurar event listeners
 */
function setupEventListeners() {
    // Navegação
    const navButtons = document.querySelectorAll('.nav-btn');
    if (navButtons.length === 0) {
        console.error('Botões de navegação não encontrados!');
        return;
    }
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const page = e.target.dataset.page || e.target.closest('.nav-btn')?.dataset.page;
            if (page) {
                navigateToPage(page);
            }
        });
    });
    
    // Dashboard - ações rápidas
    document.getElementById('start-review')?.addEventListener('click', () => {
        navigateToPage('review');
    });
    
    document.getElementById('start-lesson')?.addEventListener('click', () => {
        navigateToPage('lessons');
    });
    
    document.getElementById('start-conversation')?.addEventListener('click', () => {
        navigateToPage('conversation');
    });
    
    document.getElementById('start-survival')?.addEventListener('click', () => {
        navigateToPage('survival');
    });
    
    // Seletor de nível
    document.getElementById('level-select')?.addEventListener('change', (e) => {
        appState.currentLevel = e.target.value;
        displayLessons(appState.currentLevel);
    });
    
    // Chat
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');
    const voiceBtn = document.getElementById('voice-input-btn');
    
    sendBtn?.addEventListener('click', handleChatSend);
    chatInput?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleChatSend();
        }
    });
    
    voiceBtn?.addEventListener('click', handleVoiceInput);
    document.getElementById('hint-btn')?.addEventListener('click', handleHint);
    
    // Sobrevivência
    document.getElementById('start-survival-btn')?.addEventListener('click', () => {
        survivalMode.start();
    });
    
    document.getElementById('pause-survival-btn')?.addEventListener('click', () => {
        survivalMode.pause();
    });
    
    // Configurações
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
        themeManager.toggle();
    });
    
    document.getElementById('export-data')?.addEventListener('click', exportData);
    document.getElementById('import-data')?.addEventListener('click', () => {
        document.getElementById('import-file').click();
    });
    
    document.getElementById('import-file')?.addEventListener('change', importData);
    document.getElementById('reset-data')?.addEventListener('click', resetData);
    
    // Modais
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    document.getElementById('open-brasil-tips')?.addEventListener('click', () => {
        const modal = document.getElementById('brasil-tips-modal');
        if (modal) modal.classList.add('show');
    });
    
    // Fechar modal ao clicar fora
    window.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                closeModal();
            }
        });
    });
}

/**
 * Navegar para uma página
 */
function navigateToPage(page) {
    if (!page) {
        console.error('Página não especificada');
        return;
    }
    
    try {
        // Esconder todas as páginas
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        
        // Mostrar página selecionada
        const targetPage = document.getElementById(page);
        if (targetPage) {
            targetPage.classList.add('active');
            appState.currentPage = page;
            
            // Atualizar navegação
            updateNavigation();
            
            // Carregar conteúdo específico da página
            loadPageContent(page);
        } else {
            console.error(`Página "${page}" não encontrada!`);
        }
    } catch (error) {
        console.error('Erro ao navegar:', error);
    }
}

/**
 * Atualizar navegação ativa
 */
function updateNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (btn.dataset.page === appState.currentPage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

/**
 * Carregar conteúdo específico da página
 */
function loadPageContent(page) {
    switch(page) {
        case 'dashboard':
            updateDashboard();
            break;
        case 'lessons':
            displayLessons(appState.currentLevel);
            break;
        case 'review':
            loadReviewItems();
            break;
        case 'conversation':
            conversationManager.init();
            break;
        case 'stories':
            displayStories();
            // Configurar filtro de nível
            const storyLevelSelect = document.getElementById('story-level-select');
            if (storyLevelSelect) {
                storyLevelSelect.addEventListener('change', (e) => {
                    displayStories();
                });
            }
            break;
        case 'survival':
            // Já inicializado
            break;
        case 'stats':
            updateStats();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

/**
 * Atualizar dashboard
 */
function updateDashboard() {
    const progress = progressManager.getOverallProgress();
    const stats = progressManager.getStats();
    
    // Progresso geral
    const progressElement = document.getElementById('overall-progress');
    if (progressElement) {
        progressElement.textContent = Math.round(progress);
        updateProgressRing(progress);
    }
    
    // Badges de nível
    updateLevelBadges();
    
    // Estatísticas
    document.getElementById('words-learned')?.textContent = stats.wordsLearned || 0;
    document.getElementById('time-studied')?.textContent = formatTime(stats.timeStudied || 0);
    document.getElementById('accuracy-rate')?.textContent = `${stats.accuracyRate || 0}%`;
    document.getElementById('total-xp')?.textContent = stats.totalXP || 0;
    
    // Streak
    const streak = progressManager.getStreak();
    document.getElementById('streak-days')?.textContent = streak.days || 0;
    
    // Meta diária
    updateDailyGoal();
}

/**
 * Atualizar anel de progresso
 */
function updateProgressRing(percentage) {
    const circle = document.querySelector('.progress-ring-circle.progress');
    if (circle) {
        const circumference = 2 * Math.PI * 54; // raio = 54
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
        if (!circle.classList.contains('progress')) {
            circle.classList.add('progress');
        }
    }
}

/**
 * Atualizar badges de nível
 */
function updateLevelBadges() {
    const badges = document.querySelectorAll('.level-badge');
    badges.forEach(badge => {
        const level = badge.dataset.level;
        const levelProgress = progressManager.getLevelProgress(level);
        
        badge.classList.remove('completed', 'in-progress');
        
        if (levelProgress >= 100) {
            badge.classList.add('completed');
        } else if (levelProgress > 0) {
            badge.classList.add('in-progress');
        }
    });
}

/**
 * Atualizar meta diária
 */
function updateDailyGoal() {
    const goal = progressManager.getDailyGoal();
    const current = progressManager.getTodayXP();
    const percentage = goal.target > 0 ? (current / goal.target) * 100 : 0;
    
    document.getElementById('goal-fill').style.width = `${Math.min(percentage, 100)}%`;
    document.getElementById('goal-text').textContent = `${current} / ${goal.target} XP`;
}

/**
 * Exibir lições
 */
function displayLessons(level) {
    const container = document.getElementById('lessons-list');
    if (!container) return;
    
    const lessons = appState.lessons[level] || [];
    container.innerHTML = '';
    
    if (lessons.length === 0) {
        container.innerHTML = '<p class="text-center">Nenhuma lição disponível para este nível.</p>';
        return;
    }
    
    lessons.forEach((lesson, index) => {
        const progress = progressManager.getLessonProgress(level, index);
        const card = createLessonCard(lesson, level, index, progress);
        container.appendChild(card);
    });
}

/**
 * Criar card de lição
 */
function createLessonCard(lesson, level, index, progress) {
    const card = document.createElement('div');
    card.className = 'lesson-card';
    card.innerHTML = `
        <h3>${lesson.title}</h3>
        <p>${lesson.description || ''}</p>
        <div class="lesson-progress">
            <div class="lesson-progress-fill" style="width: ${progress}%"></div>
        </div>
    `;
    
    card.addEventListener('click', () => {
        startLesson(level, index);
    });
    
    return card;
}

/**
 * Iniciar lição
 */
function startLesson(level, index) {
    const lesson = appState.lessons[level]?.[index];
    if (!lesson) return;
    
    exerciseManager.startLesson(lesson, level, index, (completed) => {
        if (completed) {
            progressManager.completeLesson(level, index);
            updateDashboard();
            displayLessons(level);
        }
    });
}

/**
 * Carregar itens para revisão
 */
function loadReviewItems() {
    const items = spacedRepetition.getItemsForReview();
    const container = document.getElementById('review-container');
    const countElement = document.getElementById('review-count');
    
    if (countElement) {
        countElement.textContent = items.length;
    }
    
    if (!container) return;
    
    container.innerHTML = '';
    
    if (items.length === 0) {
        container.innerHTML = '<p class="text-center">Nenhum item para revisar no momento. Continue estudando!</p>';
        return;
    }
    
    items.forEach(item => {
        const card = createReviewCard(item);
        container.appendChild(card);
    });
}

/**
 * Criar card de revisão
 */
function createReviewCard(item) {
    const card = document.createElement('div');
    card.className = 'review-card';
    
    const isFlashcard = item.type === 'vocabulary';
    
    if (isFlashcard) {
        card.innerHTML = `
            <div class="flashcard" id="flashcard-${item.id}">
                <div class="flashcard-inner">
                    <div class="flashcard-front">
                        <div class="flashcard-text">${item.front}</div>
                    </div>
                    <div class="flashcard-back">
                        <div class="flashcard-text">${item.back}</div>
                    </div>
                </div>
            </div>
            <div class="flashcard-actions">
                <button class="action-btn" onclick="flipCard('${item.id}')">Virar</button>
                <button class="action-btn" onclick="reviewAnswer('${item.id}', 'again')">Difícil</button>
                <button class="action-btn" onclick="reviewAnswer('${item.id}', 'hard')">Médio</button>
                <button class="action-btn" onclick="reviewAnswer('${item.id}', 'easy')">Fácil</button>
            </div>
        `;
    } else {
        card.innerHTML = `
            <h3>${item.question}</h3>
            <p>${item.instruction || ''}</p>
            <div class="exercise-container"></div>
        `;
    }
    
    return card;
}

/**
 * Virar card
 */
window.flipCard = function(id) {
    const card = document.getElementById(`flashcard-${id}`);
    if (card) {
        card.classList.toggle('flipped');
    }
};

/**
 * Responder revisão
 */
window.reviewAnswer = function(id, quality) {
    spacedRepetition.reviewItem(id, quality);
    loadReviewItems();
    updateDashboard();
};

/**
 * Exibir histórias
 */
function displayStories() {
    const container = document.getElementById('stories-list');
    if (!container) return;
    
    const levelFilter = document.getElementById('story-level-select')?.value || 'all';
    storyManager.displayStories(container, levelFilter);
}

/**
 * Atualizar estatísticas
 */
function updateStats() {
    const stats = progressManager.getDetailedStats();
    
    // Progresso por nível
    updateLevelProgressChart(stats.levelProgress);
    
    // Pontos fracos
    updateWeakAreas(stats.weakAreas);
    
    // Histórico
    updateStudyHistory(stats.history);
}

/**
 * Atualizar gráfico de progresso por nível
 */
function updateLevelProgressChart(levelProgress) {
    const container = document.getElementById('level-progress-chart');
    if (!container) return;
    
    container.innerHTML = '';
    
    Object.entries(levelProgress).forEach(([level, progress]) => {
        const item = document.createElement('div');
        item.className = 'stat-item';
        item.innerHTML = `
            <span class="stat-label">${level}</span>
            <span class="stat-value">${Math.round(progress)}%</span>
        `;
        container.appendChild(item);
    });
}

/**
 * Atualizar pontos fracos
 */
function updateWeakAreas(weakAreas) {
    const container = document.getElementById('weak-areas');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (weakAreas.length === 0) {
        container.innerHTML = '<p>Nenhum ponto fraco identificado ainda. Continue estudando!</p>';
        return;
    }
    
    weakAreas.forEach(area => {
        const item = document.createElement('div');
        item.className = 'stat-item';
        item.innerHTML = `
            <span class="stat-label">${area.topic}</span>
            <span class="stat-value">${area.errorRate}% erro</span>
        `;
        container.appendChild(item);
    });
}

/**
 * Atualizar histórico de estudo
 */
function updateStudyHistory(history) {
    const container = document.getElementById('study-history');
    if (!container) return;
    
    container.innerHTML = '';
    
    history.forEach(entry => {
        const item = document.createElement('div');
        item.className = 'stat-item';
        item.innerHTML = `
            <span class="stat-label">${entry.date}</span>
            <span class="stat-value">${entry.xp} XP</span>
        `;
        container.appendChild(item);
    });
}

/**
 * Carregar configurações
 */
function loadSettings() {
    const settings = storageManager.getSettings();
    
    document.getElementById('immersion-mode').checked = settings.immersionMode || false;
    document.getElementById('audio-enabled').checked = settings.audioEnabled !== false;
    document.getElementById('notifications-enabled').checked = settings.notificationsEnabled || false;
    
    // Event listeners para salvar
    document.getElementById('immersion-mode').addEventListener('change', (e) => {
        storageManager.saveSettings({ immersionMode: e.target.checked });
    });
    
    document.getElementById('audio-enabled').addEventListener('change', (e) => {
        storageManager.saveSettings({ audioEnabled: e.target.checked });
    });
    
    document.getElementById('notifications-enabled').addEventListener('change', (e) => {
        storageManager.saveSettings({ notificationsEnabled: e.target.checked });
    });
}

/**
 * Chat - enviar mensagem
 */
function handleChatSend() {
    const input = document.getElementById('chat-input');
    const message = input?.value.trim();
    
    if (!message) return;
    
    conversationManager.sendMessage(message);
    input.value = '';
}

/**
 * Chat - entrada de voz
 */
function handleVoiceInput() {
    voiceRecognition.start((text) => {
        document.getElementById('chat-input').value = text;
        handleChatSend();
    });
}

/**
 * Chat - dica
 */
function handleHint() {
    conversationManager.showHint();
}

/**
 * Exportar dados
 */
function exportData() {
    const data = storageManager.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `deutsch-lernen-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

/**
 * Importar dados
 */
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            storageManager.importAll(data);
            alert('Dados importados com sucesso!');
            location.reload();
        } catch (error) {
            alert('Erro ao importar dados: ' + error.message);
        }
    };
    reader.readAsText(file);
}

/**
 * Resetar dados
 */
function resetData() {
    if (confirm('Tem certeza que deseja resetar todos os dados? Esta ação não pode ser desfeita.')) {
        storageManager.clearAll();
        alert('Dados resetados. A página será recarregada.');
        location.reload();
    }
}

/**
 * Fechar modal
 */
function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('show');
    });
}

/**
 * Abrir modal
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

/**
 * Formatar tempo
 */
function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
}

/**
 * Dados padrão de lições (fallback)
 */
function getDefaultLessons() {
    return {
        A1: [
            {
                title: 'Saudações e Apresentações',
                description: 'Aprenda a cumprimentar e se apresentar em alemão',
                type: 'vocabulary',
                content: {
                    vocabulary: [
                        { german: 'Hallo', portuguese: 'Olá', audio: null },
                        { german: 'Guten Tag', portuguese: 'Bom dia', audio: null },
                        { german: 'Wie geht\'s?', portuguese: 'Como vai?', audio: null }
                    ],
                    phrases: [
                        { german: 'Ich heiße...', portuguese: 'Meu nome é...', audio: null },
                        { german: 'Wie heißt du?', portuguese: 'Qual é o seu nome?', audio: null }
                    ]
                },
                exercises: []
            }
        ]
    };
}

// Aguardar carregamento completo antes de inicializar
document.addEventListener('DOMContentLoaded', () => {
    // Pequeno delay para garantir que todos os elementos estão no DOM
    setTimeout(init, 100);
});

// Exportar para uso global
window.app = {
    navigateToPage,
    openModal,
    closeModal,
    progressManager: () => progressManager,
    exerciseManager: () => exerciseManager
};
