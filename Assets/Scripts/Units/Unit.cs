using UnityEngine;

public class Unit : MonoBehaviour
{
    [SerializeField] protected float maxHealth = 30f;
    [SerializeField] protected float currentHealth;
    [SerializeField] protected float speed = 5f;
    [SerializeField] protected float attackDamage = 5f;
    [SerializeField] protected float attackRange = 1f;
    [SerializeField] protected float attackCooldown = 1f;
    [SerializeField] protected bool isPlayerUnit = true;

    protected float attackTimer = 0f;
    protected Unit targetUnit;
    protected Transform targetBase;
    protected Rigidbody2D rb;
    protected bool isAlive = true;

    protected virtual void Start()
    {
        currentHealth = maxHealth;
        rb = GetComponent<Rigidbody2D>();

        if (isPlayerUnit)
            GameManager.Instance.AddPlayerUnit(this);
        else
            GameManager.Instance.AddEnemyUnit(this);
    }

    protected virtual void Update()
    {
        if (!isAlive) return;

        attackTimer -= Time.deltaTime;
        FindTarget();
        MoveTowardTarget();
        AttackTarget();
    }

    protected virtual void FindTarget()
    {
        // Find nearest enemy unit or go to enemy base
        if (isPlayerUnit)
        {
            var enemyUnits = GameManager.Instance.GetEnemyUnits();
            if (enemyUnits.Count > 0)
            {
                targetUnit = enemyUnits[0];
                foreach (var enemy in enemyUnits)
                {
                    if (Vector2.Distance(transform.position, enemy.transform.position) < 
                        Vector2.Distance(transform.position, targetUnit.transform.position))
                    {
                        targetUnit = enemy;
                    }
                }
                targetBase = null;
            }
            else
            {
                targetUnit = null;
                targetBase = GameManager.Instance.GetEnemyBase();
            }
        }
        else
        {
            var playerUnits = GameManager.Instance.GetPlayerUnits();
            if (playerUnits.Count > 0)
            {
                targetUnit = playerUnits[0];
                foreach (var player in playerUnits)
                {
                    if (Vector2.Distance(transform.position, player.transform.position) < 
                        Vector2.Distance(transform.position, targetUnit.transform.position))
                    {
                        targetUnit = player;
                    }
                }
                targetBase = null;
            }
            else
            {
                targetUnit = null;
                targetBase = GameManager.Instance.GetPlayerBase();
            }
        }
    }

    protected virtual void MoveTowardTarget()
    {
        Vector2 direction = Vector2.zero;

        if (targetUnit != null && targetUnit.isAlive)
        {
            direction = (targetUnit.transform.position - transform.position).normalized;
        }
        else if (targetBase != null)
        {
            direction = (targetBase.position - transform.position).normalized;
        }

        rb.velocity = direction * speed;
    }

    protected virtual void AttackTarget()
    {
        if (attackTimer > 0) return;

        if (targetUnit != null && targetUnit.isAlive)
        {
            float distance = Vector2.Distance(transform.position, targetUnit.transform.position);
            if (distance <= attackRange)
            {
                targetUnit.TakeDamage(attackDamage);
                attackTimer = attackCooldown;
            }
        }
        else if (targetBase != null)
        {
            float distance = Vector2.Distance(transform.position, targetBase.position);
            if (distance <= attackRange)
            {
                Base baseComponent = targetBase.GetComponent<Base>();
                if (baseComponent != null)
                {
                    baseComponent.TakeDamage(attackDamage);
                    attackTimer = attackCooldown;
                }
            }
        }
    }

    public virtual void TakeDamage(float damage)
    {
        currentHealth -= damage;
        if (currentHealth <= 0)
        {
            Die();
        }
    }

    protected virtual void Die()
    {
        isAlive = false;
        if (isPlayerUnit)
            GameManager.Instance.RemovePlayerUnit(this);
        else
            GameManager.Instance.RemoveEnemyUnit(this);
        Destroy(gameObject);
    }

    public float GetHealth() => currentHealth;
    public float GetMaxHealth() => maxHealth;
}
