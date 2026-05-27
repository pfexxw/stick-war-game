using UnityEngine;
using System.Collections.Generic;

public class GameManager : MonoBehaviour
{
    public static GameManager Instance { get; private set; }

    [SerializeField] private float playerGold = 500f;
    [SerializeField] private float enemyGold = 500f;
    [SerializeField] private Transform playerBase;
    [SerializeField] private Transform enemyBase;

    private List<Unit> playerUnits = new List<Unit>();
    private List<Unit> enemyUnits = new List<Unit>();

    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }
        Instance = this;
        DontDestroyOnLoad(gameObject);
    }

    public void AddPlayerUnit(Unit unit)
    {
        playerUnits.Add(unit);
    }

    public void RemovePlayerUnit(Unit unit)
    {
        playerUnits.Remove(unit);
    }

    public void AddEnemyUnit(Unit unit)
    {
        enemyUnits.Add(unit);
    }

    public void RemoveEnemyUnit(Unit unit)
    {
        enemyUnits.Remove(unit);
    }

    public bool TrySpendPlayerGold(float amount)
    {
        if (playerGold >= amount)
        {
            playerGold -= amount;
            return true;
        }
        return false;
    }

    public void AddPlayerGold(float amount)
    {
        playerGold += amount;
    }

    public void AddEnemyGold(float amount)
    {
        enemyGold += amount;
    }

    public float GetPlayerGold() => playerGold;
    public float GetEnemyGold() => enemyGold;

    public List<Unit> GetPlayerUnits() => playerUnits;
    public List<Unit> GetEnemyUnits() => enemyUnits;

    public Transform GetPlayerBase() => playerBase;
    public Transform GetEnemyBase() => enemyBase;
}
