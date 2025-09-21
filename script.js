// Initialize Firebase with your configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// DOM Elements
const createChallengeBtn = document.getElementById('create-challenge');
const joinChallengeBtn = document.getElementById('join-challenge');
const flavorInput = document.getElementById('flavor-input');
const challengeIdInput = document.getElementById('challenge-id-input');
const challengeDisplay = document.getElementById('challenge-display');
const livesDisplay = document.getElementById('lives-display');
const messageDisplay = document.getElementById('message-display');

let currentChallengeId;
let currentFlavor;
let lives = 3;

// Create a new challenge
createChallengeBtn.addEventListener('click', () => {
    currentFlavor = flavorInput.value.toLowerCase();
    if (currentFlavor) {
        const challengeId = firebase.database().ref('challenges').push().key;
        firebase.database().ref('challenges/' + challengeId).set({
            flavor: currentFlavor,
            createdAt: Date.now()
        });
        currentChallengeId = challengeId;
        challengeDisplay.textContent = `Challenge ID: ${currentChallengeId}`;
        flavorInput.value = '';
        lives = 3;
        updateLivesDisplay();
    } else {
        alert('Please enter a flavor!');
    }
});

// Join an existing challenge
joinChallengeBtn.addEventListener('click', () => {
    const challengeId = challengeIdInput.value;
    firebase.database().ref('challenges/' + challengeId).once('value').then(snapshot => {
        if (snapshot.exists()) {
            currentFlavor = snapshot.val().flavor;
            currentChallengeId = challengeId;
            lives = 3;
            updateLivesDisplay();
            messageDisplay.textContent = 'Challenge joined! Start guessing.';
        } else {
            alert('Challenge not found!');
        }
    });
});

// Check guess
document.getElementById('guess-btn').addEventListener('click', () => {
    const guess = document.getElementById('guess-input').value.toLowerCase();
    if (guess === currentFlavor) {
        messageDisplay.textContent = 'Correct! You guessed the flavor!';
    } else {
        lives--;
        updateLivesDisplay();
        if (lives <= 0) {
            messageDisplay.textContent = 'Game over! The flavor was ' + currentFlavor + '.';
        } else {
            messageDisplay.textContent = 'Wrong guess! Try again.';
        }
    }
});

// Update lives display
function updateLivesDisplay() {
    livesDisplay.textContent = 'Lives: ' + lives + ' ❤️'.repeat(lives);
}

// Check for challenge expiration (optional)
setInterval(() => {
    if (currentChallengeId) {
        firebase.database().ref('challenges/' + currentChallengeId).once('value').then(snapshot => {
            if (snapshot.exists()) {
                const createdAt = snapshot.val().createdAt;
                if (Date.now() - createdAt > 60000) { // 1 minute expiration
                    firebase.database().ref('challenges/' + currentChallengeId).remove();
                    messageDisplay.textContent = 'Challenge expired!';
                    currentChallengeId = null;
                }
            }
        });
    }
}, 5000);

// Navegación entre páginas
const navCrear = document.getElementById('navCrear');
const navDiario = document.getElementById('navDiario');
const navUnirme = document.getElementById('navUnirme');
const pageCrear = document.getElementById('pageCrear');
const pageDiario = document.getElementById('pageDiario');
const pageUnirme = document.getElementById('pageUnirme');
const navBtns = [navCrear, navDiario, navUnirme];

function showPage(page) {
    pageCrear.style.display = 'none';
    pageDiario.style.display = 'none';
    pageUnirme.style.display = 'none';
    navBtns.forEach(btn => btn.classList.remove('active'));
    if (page === 'crear') {
        pageCrear.style.display = '';
        navCrear.classList.add('active');
    } else if (page === 'diario') {
        pageDiario.style.display = '';
        navDiario.classList.add('active');
    } else if (page === 'unirme') {
        pageUnirme.style.display = '';
        navUnirme.classList.add('active');
    }
}

navCrear.addEventListener('click', () => showPage('crear'));
navDiario.addEventListener('click', () => showPage('diario'));
navUnirme.addEventListener('click', () => showPage('unirme'));

// Mostrar la página de crear por defecto
showPage('crear');