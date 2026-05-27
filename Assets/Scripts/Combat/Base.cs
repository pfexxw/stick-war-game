using UnityEngine;

public class Base : MonoBehaviour
{
    [SerializeField] private float maxHealth = 200f;
    private float currentHealth;
    [SerializeField] private bool isPlayerBase = true;

    private void Start()
    {
        currentHealth = maxHealth;
    }

    public void TakeDamage(float damage)
    {
        currentHealth -= damage;
        Debug.Log($"{(isPlayerBase ? "Player" : "Enemy")} Base Health: {currentHealth}");

        if (currentHealth <= 0)
        {
            Die();
        }
    }

    private void Die()
    {
        Debug.Log($"{(isPlayerBase ? "Player" : "Enemy")} Base Destroyed!");
        // TODO: End game, show winner screen
        Destroy(gameObject);
    }

    public float GetHealth() => currentHealth;
    public float GetMaxHealth() => maxHealth;
}
