using UnityEngine;

public class Archer : Unit
{
    protected override void Start()
    {
        maxHealth = 20f;
        speed = 5.5f;
        attackDamage = 6f;
        attackRange = 5f;
        attackCooldown = 1.2f;

        base.Start();
    }
}
