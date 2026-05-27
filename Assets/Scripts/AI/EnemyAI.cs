using UnityEngine;
using System.Collections;

public class EnemyAI : MonoBehaviour
{
    [SerializeField] private float goldPerSecond = 1f;
    [SerializeField] private float spawnCheckInterval = 3f;

    private float goldAccumulator = 0f;
    private float spawnCheckTimer = 0f;

    private void Update()
    {
        // Generate gold over time
        goldAccumulator += goldPerSecond * Time.deltaTime;
        if (goldAccumulator >= 1f)
        {
            GameManager.Instance.AddEnemyGold(goldAccumulator);
            goldAccumulator = 0f;
        }

        // Periodically spawn units
        spawnCheckTimer += Time.deltaTime;
        if (spawnCheckTimer >= spawnCheckInterval)
        {
            spawnCheckTimer = 0f;
            TrySpawnUnit();
        }
    }

    private void TrySpawnUnit()
    {
        float enemyGold = GameManager.Instance.GetEnemyGold();
        
        // Simple AI: spawn swordsmen when enough gold
        if (enemyGold >= 100f)
        {
            GameManager.Instance.AddEnemyGold(-100f);
            Debug.Log("Enemy spawned a unit");
        }
    }
}
