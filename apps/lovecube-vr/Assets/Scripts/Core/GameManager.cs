using UnityEngine;
using System;

namespace LoveCube.VR.Core
{
    /// <summary>
    /// Main game manager - singleton that coordinates all game systems
    /// </summary>
    public class GameManager : MonoBehaviour
    {
        private static GameManager _instance;
        public static GameManager Instance
        {
            get
            {
                if (_instance == null)
                {
                    _instance = FindObjectOfType<GameManager>();
                    if (_instance == null)
                    {
                        GameObject go = new GameObject("GameManager");
                        _instance = go.AddComponent<GameManager>();
                    }
                }
                return _instance;
            }
        }

        [Header("Configuration")]
        public GameConfig config;

        [Header("Managers")]
        public NetworkManager networkManager;
        public PlayerManager playerManager;
        public WorldManager worldManager;
        public AudioManager audioManager;
        public UIManager uiManager;

        private void Awake()
        {
            if (_instance != null && _instance != this)
            {
                Destroy(gameObject);
                return;
            }

            _instance = this;
            DontDestroyOnLoad(gameObject);

            InitializeManagers();
        }

        private void Start()
        {
            LoadConfiguration();
            ConnectToServer();
        }

        private void InitializeManagers()
        {
            Debug.Log("[GameManager] Initializing managers...");

            // Initialize all manager components
            if (networkManager == null)
                networkManager = gameObject.AddComponent<NetworkManager>();

            if (playerManager == null)
                playerManager = gameObject.AddComponent<PlayerManager>();

            if (worldManager == null)
                worldManager = gameObject.AddComponent<WorldManager>();

            if (audioManager == null)
                audioManager = gameObject.AddComponent<AudioManager>();

            if (uiManager == null)
                uiManager = gameObject.AddComponent<UIManager>();
        }

        private void LoadConfiguration()
        {
            Debug.Log("[GameManager] Loading configuration...");

            // Load config from Resources
            config = Resources.Load<GameConfig>("Config/GameConfig");
            if (config == null)
            {
                Debug.LogError("[GameManager] Failed to load GameConfig!");
                config = ScriptableObject.CreateInstance<GameConfig>();
            }
        }

        private void ConnectToServer()
        {
            Debug.Log($"[GameManager] Connecting to server: {config.serverUrl}");
            networkManager.Connect(config.serverUrl);
        }

        private void OnApplicationQuit()
        {
            Debug.Log("[GameManager] Application quitting...");
            networkManager?.Disconnect();
        }

        public void QuitApplication()
        {
            Application.Quit();
        }
    }
}
