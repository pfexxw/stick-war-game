using UnityEngine;

public class UnitSpawner : MonoBehaviour
{
    [SerializeField] private GameObject swordsmanPrefab;
    [SerializeField] private GameObject archerPrefab;
    [SerializeField] private float swordsmanCost = 100f;
    [SerializeField] private float archerCost = 150f;
    [SerializeField] private Transform spawnPoint;

    public void SpawnSwordsman()
    {
        if (GameManager.Instance.TrySpendPlayerGold(swordsmanCost))
        {
            Instantiate(swordsmanPrefab, spawnPoint.position, Quaternion.identity);
            Debug.Log("Swordsman spawned!");
        }
        else
        {
            Debug.Log("Not enough gold!");
        }
    }

    public void SpawnArcher()
    {
        if (GameManager.Instance.TrySpendPlayerGold(archerCost))
        {
            Instantiate(archerPrefab, spawnPoint.position, Quaternion.identity);
            Debug.Log("Archer spawned!");
        }
        else
        {
            Debug.Log("Not enough gold!");
        }
    }
}
