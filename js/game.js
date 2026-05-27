// Game configuration
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 400;
const FPS = 60;

const UNIT_COSTS = {
    swordsman: 100,
    archer: 150,
    mage: 200
};

const UNIT_STATS = {
    swordsman: {
        health: 40,
        speed: 3,
        damage: 8,
        range: 1.5,
        attackSpeed: 1,
        size: 15
    },
    archer: {
        health: 20,
        speed: 3.5,
        damage: 6,
        range: 150,
        attackSpeed: 1.2,
        size: 12
    },
    mage: {
        health: 25,
        speed: 2.5,
        damage: 10,
        range: 100,
        attackSpeed: 1.5,
        size: 12
    }
};

class GameManager {
    constructor() {
        this.playerGold = 500;
        this.enemyGold = 500;
        this.playerHealth = 200;
        this.enemyHealth = 200;
        this.maxHealth = 200;
        
        this.playerUnits = [];
        this.enemyUnits = [];
        
        this.gameOver = false;
        this.winner = null;
        
        this.goldTickRate = 0.5; // Gold per second
        this.goldTimer = 0;
    }

    update(deltaTime) {
        // Generate gold
        this.goldTimer += deltaTime;
        if (this.goldTimer >= 1) {
            this.playerGold += this.goldTickRate;
            this.enemyGold += this.goldTickRate;
            this.goldTimer = 0;
        }
    }

    trySpendPlayerGold(amount) {
        if (this.playerGold >= amount) {
            this.playerGold -= amount;
            return true;
        }
        return false;
    }

    damagePlayerBase(damage) {
        this.playerHealth -= damage;
        if (this.playerHealth <= 0) {
            this.gameOver = true;
            this.winner = 'enemy';
            showMessage('¡Enemy ganó! Base destruida', true);
        }
    }

    damageEnemyBase(damage) {
        this.enemyHealth -= damage;
        if (this.enemyHealth <= 0) {
            this.gameOver = true;
            this.winner = 'player';
            showMessage('¡Ganaste! Base enemiga destruida', true);
        }
    }

    updateUI() {
        document.getElementById('playerGold').textContent = Math.floor(this.playerGold);
        document.getElementById('enemyGold').textContent = Math.floor(this.enemyGold);
        document.getElementById('playerHealth').textContent = Math.max(0, Math.floor(this.playerHealth));
        document.getElementById('enemyHealth').textContent = Math.max(0, Math.floor(this.enemyHealth));

        // Update button states
        document.getElementById('swordsmanBtn').disabled = this.playerGold < UNIT_COSTS.swordsman;
        document.getElementById('archerBtn').disabled = this.playerGold < UNIT_COSTS.archer;
        document.getElementById('mageBtn').disabled = this.playerGold < UNIT_COSTS.mage;
    }
}

let gameManager = new GameManager();
let canvas, ctx;
let lastTime = Date.now();
let gameRunning = true;

function initGame() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Set canvas resolution
    canvas.width = Math.min(CANVAS_WIDTH, window.innerWidth - 40);
    canvas.height = CANVAS_HEIGHT * (canvas.width / CANVAS_WIDTH);
    
    gameManager.updateUI();
    gameLoop();
}

function gameLoop() {
    const currentTime = Date.now();
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    // Update
    gameManager.update(deltaTime);
    
    // Update units
    gameManager.playerUnits = gameManager.playerUnits.filter(u => u.alive);
    gameManager.enemyUnits = gameManager.enemyUnits.filter(u => u.alive);
    
    gameManager.playerUnits.forEach(u => u.update(deltaTime));
    gameManager.enemyUnits.forEach(u => u.update(deltaTime));
    
    // Update AI
    updateEnemyAI(deltaTime);
    
    // Draw
    draw();
    gameManager.updateUI();

    if (gameRunning) {
        requestAnimationFrame(gameLoop);
    }
}

function draw() {
    // Clear canvas
    ctx.fillStyle = '#87ceeb';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw terrain
    ctx.fillStyle = '#90ee90';
    ctx.fillRect(0, canvas.height * 0.7, canvas.width, canvas.height * 0.3);
    
    // Draw bases
    drawBase(50, canvas.height * 0.5, 'player');
    drawBase(canvas.width - 50, canvas.height * 0.5, 'enemy');
    
    // Draw units
    gameManager.playerUnits.forEach(u => u.draw(ctx, canvas));
    gameManager.enemyUnits.forEach(u => u.draw(ctx, canvas));
}

function drawBase(x, y, team) {
    const width = 60;
    const height = 80;
    
    // Base body
    ctx.fillStyle = team === 'player' ? '#4472ca' : '#e74c3c';
    ctx.fillRect(x - width / 2, y - height / 2, width, height);
    
    // Base border
    ctx.strokeStyle = team === 'player' ? '#2e5c8a' : '#a93a2a';
    ctx.lineWidth = 3;
    ctx.strokeRect(x - width / 2, y - height / 2, width, height);
    
    // Base tower
    ctx.fillStyle = team === 'player' ? '#5b89d6' : '#f1644d';
    ctx.fillRect(x - 10, y - height / 2 - 20, 20, 20);
    
    // Flag
    ctx.fillStyle = team === 'player' ? '#ffd700' : '#ffed4e';
    ctx.beginPath();
    ctx.moveTo(x, y - height / 2 - 20);
    ctx.lineTo(x + 25, y - height / 2 - 10);
    ctx.lineTo(x, y - height / 2);
    ctx.fill();
}

function spawnSwordsman() {
    if (!gameManager.gameOver && gameManager.trySpendPlayerGold(UNIT_COSTS.swordsman)) {
        const unit = new Unit('swordsman', 100, canvas.height * 0.5, true);
        gameManager.playerUnits.push(unit);
        showMessage('Swordsman creado!');
    }
}

function spawnArcher() {
    if (!gameManager.gameOver && gameManager.trySpendPlayerGold(UNIT_COSTS.archer)) {
        const unit = new Unit('archer', 100, canvas.height * 0.5, true);
        gameManager.playerUnits.push(unit);
        showMessage('Archer creado!');
    }
}

function spawnMage() {
    if (!gameManager.gameOver && gameManager.trySpendPlayerGold(UNIT_COSTS.mage)) {
        const unit = new Unit('mage', 100, canvas.height * 0.5, true);
        gameManager.playerUnits.push(unit);
        showMessage('Mage creado!');
    }
}

function showMessage(msg, isWinner = false) {
    const msgElement = document.getElementById('message');
    msgElement.textContent = msg;
    if (isWinner) {
        msgElement.classList.add('winner');
    } else {
        msgElement.classList.remove('winner');
    }
}

window.addEventListener('load', initGame);
window.addEventListener('resize', () => {
    canvas.width = Math.min(CANVAS_WIDTH, window.innerWidth - 40);
    canvas.height = CANVAS_HEIGHT * (canvas.width / CANVAS_WIDTH);
});
