using UnityEngine;
using System.Collections.Generic;

namespace LoveCube.VR.Core
{
    /// <summary>
    /// Manages local and remote players
    /// </summary>
    public class PlayerManager : MonoBehaviour
    {
        [Header("Prefabs")]
        public GameObject localPlayerPrefab;
        public GameObject remotePlayerPrefab;

        private GameObject localPlayer;
        private Dictionary<string, GameObject> remotePlayers = new Dictionary<string, GameObject>();

        private void Start()
        {
            // Wait for network connection
            GameManager.Instance.networkManager.OnConnected += SpawnLocalPlayer;
        }

        private void SpawnLocalPlayer()
        {
            if (localPlayer != null)
                return;

            Debug.Log("[PlayerManager] Spawning local player...");

            if (localPlayerPrefab != null)
            {
                localPlayer = Instantiate(localPlayerPrefab, Vector3.zero, Quaternion.identity);
                localPlayer.name = "LocalPlayer";
            }
            else
            {
                // Create basic player object
                localPlayer = new GameObject("LocalPlayer");
                localPlayer.transform.position = Vector3.zero;

                // Add basic VR rig components (would use Unity XR Toolkit in production)
                Camera playerCamera = localPlayer.AddComponent<Camera>();
                playerCamera.nearClipPlane = 0.01f;
            }

            // Notify server about player spawn
            GameManager.Instance.networkManager.SendMessage("playerSpawn", new
            {
                playerId = SystemInfo.deviceUniqueIdentifier,
                position = localPlayer.transform.position,
                rotation = localPlayer.transform.rotation
            });
        }

        public void SpawnRemotePlayer(string playerId, Vector3 position, Quaternion rotation)
        {
            if (remotePlayers.ContainsKey(playerId))
                return;

            Debug.Log($"[PlayerManager] Spawning remote player: {playerId}");

            GameObject remotePlayer;
            if (remotePlayerPrefab != null)
            {
                remotePlayer = Instantiate(remotePlayerPrefab, position, rotation);
            }
            else
            {
                remotePlayer = GameObject.CreatePrimitive(PrimitiveType.Capsule);
                remotePlayer.transform.position = position;
                remotePlayer.transform.rotation = rotation;
            }

            remotePlayer.name = $"RemotePlayer_{playerId}";
            remotePlayers[playerId] = remotePlayer;
        }

        public void DespawnRemotePlayer(string playerId)
        {
            if (!remotePlayers.ContainsKey(playerId))
                return;

            Debug.Log($"[PlayerManager] Despawning remote player: {playerId}");
            Destroy(remotePlayers[playerId]);
            remotePlayers.Remove(playerId);
        }

        public void UpdateRemotePlayer(string playerId, Vector3 position, Quaternion rotation)
        {
            if (!remotePlayers.ContainsKey(playerId))
                return;

            // Smooth interpolation would be implemented here
            GameObject player = remotePlayers[playerId];
            player.transform.position = Vector3.Lerp(player.transform.position, position, Time.deltaTime * 10f);
            player.transform.rotation = Quaternion.Slerp(player.transform.rotation, rotation, Time.deltaTime * 10f);
        }

        private void OnDestroy()
        {
            if (GameManager.Instance?.networkManager != null)
            {
                GameManager.Instance.networkManager.OnConnected -= SpawnLocalPlayer;
            }
        }
    }
}
