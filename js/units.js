class Unit {
    constructor(type, x, y, isPlayer) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.isPlayer = isPlayer;
        
        const stats = UNIT_STATS[type];
        this.health = stats.health;
        this.maxHealth = stats.health;
        this.speed = stats.speed;
        this.damage = stats.damage;
        this.range = stats.range;
        this.attackSpeed = stats.attackSpeed;
        this.size = stats.size;
        
        this.alive = true;
        this.target = null;
        this.attackTimer = 0;
        this.vx = 0;
        this.vy = 0;
    }

    update(deltaTime) {
        if (!this.alive) return;

        // Find target
        this.findTarget();
        
        // Move towards target
        this.moveTowardTarget();
        
        // Attack target
        this.attackTarget(deltaTime);
        
        // Update position
        this.x += this.vx;
        this.y += this.vy;

        // Keep in bounds
        if (this.y > canvas.height - 30) this.y = canvas.height - 30;
        if (this.y < 30) this.y = 30;
    }

    findTarget() {
        const enemies = this.isPlayer ? gameManager.enemyUnits : gameManager.playerUnits;
        
        if (enemies.length > 0) {
            // Find nearest enemy
            let nearest = enemies[0];
            let minDist = this.distance(nearest);
            
            for (let enemy of enemies) {
                const dist = this.distance(enemy);
                if (dist < minDist) {
                    nearest = enemy;
                    minDist = dist;
                }
            }
            
            this.target = nearest;
        } else {
            this.target = null;
        }
    }

    moveTowardTarget() {
        let targetX, targetY;
        
        if (this.target && this.target.alive) {
            const dist = this.distance(this.target);
            if (dist > this.range * 10) {
                targetX = this.target.x;
                targetY = this.target.y;
            }
        } else {
            // Move towards enemy base
            targetX = this.isPlayer ? canvas.width - 50 : 50;
            targetY = canvas.height * 0.5;
        }

        if (targetX !== undefined) {
            const dx = targetX - this.x;
            const dy = targetY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist > 5) {
                this.vx = (dx / dist) * this.speed;
                this.vy = (dy / dist) * this.speed;
            } else {
                this.vx = 0;
                this.vy = 0;
            }
        }
    }

    attackTarget(deltaTime) {
        this.attackTimer -= deltaTime;
        
        if (this.target && this.target.alive) {
            const dist = this.distance(this.target);
            
            if (dist <= this.range * 10 && this.attackTimer <= 0) {
                this.target.takeDamage(this.damage);
                this.attackTimer = 1 / this.attackSpeed;
            }
        } else {
            // Attack base
            const baseX = this.isPlayer ? canvas.width - 50 : 50;
            const baseY = canvas.height * 0.5;
            const dist = Math.sqrt(Math.pow(this.x - baseX, 2) + Math.pow(this.y - baseY, 2));
            
            if (dist <= this.range * 10 && this.attackTimer <= 0) {
                if (this.isPlayer) {
                    gameManager.damageEnemyBase(this.damage);
                } else {
                    gameManager.damagePlayerBase(this.damage);
                }
                this.attackTimer = 1 / this.attackSpeed;
            }
        }
    }

    distance(other) {
        const dx = this.x - other.x;
        const dy = this.y - other.y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    takeDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            this.alive = false;
        }
    }

    draw(ctx, canvas) {
        // Draw unit
        ctx.fillStyle = this.isPlayer ? '#4472ca' : '#e74c3c';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw unit type icon
        ctx.fillStyle = '#fff';
        ctx.font = `${this.size * 1.5}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        let icon;
        if (this.type === 'swordsman') icon = '🗡️';
        else if (this.type === 'archer') icon = '🏹';
        else if (this.type === 'mage') icon = '🔮';
        
        ctx.fillText(icon, this.x, this.y - 5);
        
        // Draw health bar
        const barWidth = 30;
        const barHeight = 4;
        ctx.fillStyle = '#666';
        ctx.fillRect(this.x - barWidth / 2, this.y - this.size - 10, barWidth, barHeight);
        
        ctx.fillStyle = this.health / this.maxHealth > 0.5 ? '#00ff00' : this.health / this.maxHealth > 0.25 ? '#ffff00' : '#ff0000';
        ctx.fillRect(this.x - barWidth / 2, this.y - this.size - 10, (this.health / this.maxHealth) * barWidth, barHeight);
    }
}
