// Enemy AI
let enemySpawnTimer = 0;
let enemySpawnInterval = 3; // Seconds between spawn attempts

function updateEnemyAI(deltaTime) {
    enemySpawnTimer += deltaTime;
    
    if (enemySpawnTimer >= enemySpawnInterval) {
        enemySpawnTimer = 0;
        
        // Simple AI: spawn units based on available gold and current unit count
        const unitCount = gameManager.enemyUnits.length;
        const playerUnitCount = gameManager.playerUnits.length;
        
        // Decide what to spawn based on strategy
        if (gameManager.enemyGold >= 200 && unitCount <= playerUnitCount + 2) {
            // Spawn mage
            const unit = new Unit('mage', canvas.width - 100, canvas.height * 0.5, false);
            gameManager.enemyUnits.push(unit);
            gameManager.enemyGold -= 200;
        } else if (gameManager.enemyGold >= 150 && unitCount <= playerUnitCount + 1) {
            // Spawn archer
            const unit = new Unit('archer', canvas.width - 100, canvas.height * 0.5, false);
            gameManager.enemyUnits.push(unit);
            gameManager.enemyGold -= 150;
        } else if (gameManager.enemyGold >= 100 && unitCount <= playerUnitCount * 1.5) {
            // Spawn swordsman
            const unit = new Unit('swordsman', canvas.width - 100, canvas.height * 0.5, false);
            gameManager.enemyUnits.push(unit);
            gameManager.enemyGold -= 100;
        }
    }
}
