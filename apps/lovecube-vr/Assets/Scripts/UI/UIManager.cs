using UnityEngine;
using UnityEngine.UI;

namespace LoveCube.VR.Core
{
    /// <summary>
    /// Manages UI elements and menus
    /// </summary>
    public class UIManager : MonoBehaviour
    {
        [Header("UI Panels")]
        public Canvas mainCanvas;
        public GameObject mainMenuPanel;
        public GameObject settingsPanel;
        public GameObject socialPanel;

        private void Start()
        {
            InitializeUI();
        }

        private void InitializeUI()
        {
            Debug.Log("[UIManager] Initializing UI...");

            // Create canvas if not present
            if (mainCanvas == null)
            {
                GameObject canvasObj = new GameObject("MainCanvas");
                mainCanvas = canvasObj.AddComponent<Canvas>();
                mainCanvas.renderMode = RenderMode.WorldSpace;

                // Position in front of player
                canvasObj.transform.position = new Vector3(0, 1.5f, 2f);
                canvasObj.transform.localScale = Vector3.one * 0.001f;

                // Add graphic raycaster for VR interaction
                canvasObj.AddComponent<GraphicRaycaster>();
            }
        }

        public void ShowMainMenu()
        {
            HideAllPanels();
            if (mainMenuPanel != null)
                mainMenuPanel.SetActive(true);
        }

        public void ShowSettings()
        {
            HideAllPanels();
            if (settingsPanel != null)
                settingsPanel.SetActive(true);
        }

        public void ShowSocial()
        {
            HideAllPanels();
            if (socialPanel != null)
                socialPanel.SetActive(true);
        }

        public void HideAllPanels()
        {
            if (mainMenuPanel != null)
                mainMenuPanel.SetActive(false);
            if (settingsPanel != null)
                settingsPanel.SetActive(false);
            if (socialPanel != null)
                socialPanel.SetActive(false);
        }

        public void ShowNotification(string message, float duration = 3f)
        {
            Debug.Log($"[UIManager] Notification: {message}");
            // TODO: Implement notification system
        }

        public void ShowError(string error)
        {
            Debug.LogError($"[UIManager] Error: {error}");
            // TODO: Implement error dialog
        }
    }
}
