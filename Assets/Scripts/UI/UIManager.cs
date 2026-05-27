using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class UIManager : MonoBehaviour
{
    [SerializeField] private TextMeshProUGUI playerGoldText;
    [SerializeField] private TextMeshProUGUI enemyGoldText;
    [SerializeField] private TextMeshProUGUI playerBaseHealthText;
    [SerializeField] private TextMeshProUGUI enemyBaseHealthText;
    [SerializeField] private Slider playerBaseHealthBar;
    [SerializeField] private Slider enemyBaseHealthBar;
    [SerializeField] private Base playerBase;
    [SerializeField] private Base enemyBase;

    private void Update()
    {
        UpdateGoldDisplay();
        UpdateBaseHealthDisplay();
    }

    private void UpdateGoldDisplay()
    {
        playerGoldText.text = $"Gold: {GameManager.Instance.GetPlayerGold():F0}";
        enemyGoldText.text = $"Enemy Gold: {GameManager.Instance.GetEnemyGold():F0}";
    }

    private void UpdateBaseHealthDisplay()
    {
        if (playerBase != null)
        {
            playerBaseHealthText.text = $"HP: {playerBase.GetHealth():F0}";
            playerBaseHealthBar.maxValue = playerBase.GetMaxHealth();
            playerBaseHealthBar.value = playerBase.GetHealth();
        }

        if (enemyBase != null)
        {
            enemyBaseHealthText.text = $"Enemy HP: {enemyBase.GetHealth():F0}";
            enemyBaseHealthBar.maxValue = enemyBase.GetMaxHealth();
            enemyBaseHealthBar.value = enemyBase.GetHealth();
        }
    }
}
