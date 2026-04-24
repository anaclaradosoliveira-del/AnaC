// Variáveis Globais
let isLoginMode = true;
let currentUser = null;
let timerInterval;

// 1. Gerenciamento de Telas
function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(`${sectionId}-section`).classList.remove('hidden');
}

// 2. Autenticação (Simulada)
function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    document.getElementById('auth-title').innerText = isLoginMode ? "Login" : "Cadastro";
    document.getElementById('auth-btn').innerText = isLoginMode ? "Entrar" : "Criar Conta";
    document.getElementById('auth-toggle').innerText = isLoginMode ? "Não tem conta? Cadastre-se" : "Já tem conta? Logar";
}

function handleAuth() {
    const user = document.getElementById('auth-user').value;
    const pass = document.getElementById('auth-pass').value;

    if (!user || !pass) return alert("Preencha todos os campos");

    if (isLoginMode) {
        // Simula login
        currentUser = user;
        loginSuccess();
    } else {
        // Simula cadastro
        alert("Conta criada com sucesso! Agora faça login.");
        toggleAuthMode();
    }
}

function loginSuccess() {
    document.getElementById('auth-section').classList.add('hidden');
    document.getElementById('main-nav').classList.remove('hidden');
    document.getElementById('profile-name').innerText = currentUser;
    showSection('tasks');
}

function logout() {
    location.reload(); // Reinicia o app para o estado inicial
}

// 3. Caso de Uso 1: Lista de Estudos
function addTask() {
    const input = document.getElementById('task-input');
    if (!input.value) return;

    const li = document.createElement('li');
    li.innerHTML = `${input.value} <button onclick="this.parentElement.remove()" style="padding:2px 8px">X</button>`;
    document.getElementById('task-list').appendChild(li);
    input.value = "";
}

// 4. Caso de Uso 2: Pomodoro
let timeLeft = 25 * 60;
function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Tempo esgotado! Descanse um pouco.");
            return;
        }
        timeLeft--;
        updateTimerDisplay();
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    document.getElementById('timer').innerText =
        `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}