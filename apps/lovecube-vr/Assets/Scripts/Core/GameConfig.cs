using UnityEngine;

namespace LoveCube.VR.Core
{
    /// <summary>
    /// Scriptable object for game configuration
    /// </summary>
    [CreateAssetMenu(fileName = "GameConfig", menuName = "LoveCube/Game Config")]
    public class GameConfig : ScriptableObject
    {
        [Header("Network Settings")]
        public string serverUrl = "wss://world.loveagent.io";
        public int port = 443;
        public float reconnectDelay = 5f;
        public int maxReconnectAttempts = 3;

        [Header("Graphics Settings")]
        public enum GraphicsQuality { Low, Medium, High, Ultra }
        public GraphicsQuality graphicsQuality = GraphicsQuality.High;
        public int targetFrameRate = 90;
        public bool enableAntiAliasing = true;

        [Header("Audio Settings")]
        public bool voiceEnabled = true;
        public bool spatialAudioEnabled = true;
        public float masterVolume = 1f;
        public float voiceVolume = 1f;
        public float effectsVolume = 0.8f;

        [Header("Player Settings")]
        public float playerHeight = 1.7f;
        public float movementSpeed = 2f;
        public float turnSpeed = 45f;
        public bool teleportEnabled = true;
        public bool smoothTurning = true;

        [Header("VR Settings")]
        public bool handTrackingEnabled = true;
        public bool controllerHapticsEnabled = true;
        public float hapticIntensity = 0.5f;

        [Header("Social Settings")]
        public int maxNearbyPlayers = 50;
        public float voiceRange = 10f;
        public bool showPlayerNames = true;
    }
}
