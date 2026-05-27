using UnityEngine;

public class Swordsman : Unit
{
    protected override void Start()
    {
        maxHealth = 40f;
        speed = 4f;
        attackDamage = 8f;
        attackRange = 1.5f;
        attackCooldown = 0.8f;

        base.Start();
    }
}
