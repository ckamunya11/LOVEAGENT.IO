using UnityEngine;
using System;
using System.Collections.Generic;

namespace LoveCube.VR.Core
{
    /// <summary>
    /// Manages network connection to lovecube-world server
    /// </summary>
    public class NetworkManager : MonoBehaviour
    {
        public enum ConnectionState
        {
            Disconnected,
            Connecting,
            Connected,
            Reconnecting,
            Failed
        }

        public ConnectionState State { get; private set; } = ConnectionState.Disconnected;

        public event Action OnConnected;
        public event Action OnDisconnected;
        public event Action<string> OnError;

        private string serverUrl;
        private int reconnectAttempts = 0;
        private float reconnectTimer = 0f;

        // WebSocket placeholder - would use actual WebSocket library
        // private WebSocket ws;

        public void Connect(string url)
        {
            serverUrl = url;
            State = ConnectionState.Connecting;
            Debug.Log($"[NetworkManager] Connecting to {url}...");

            // TODO: Implement actual WebSocket connection
            // For now, simulate connection
            Invoke(nameof(SimulateConnection), 1f);
        }

        private void SimulateConnection()
        {
            State = ConnectionState.Connected;
            Debug.Log("[NetworkManager] Connected to server!");
            OnConnected?.Invoke();
        }

        public void Disconnect()
        {
            if (State == ConnectionState.Disconnected)
                return;

            Debug.Log("[NetworkManager] Disconnecting...");
            State = ConnectionState.Disconnected;

            // TODO: Close WebSocket connection

            OnDisconnected?.Invoke();
        }

        public void SendMessage(string messageType, object data)
        {
            if (State != ConnectionState.Connected)
            {
                Debug.LogWarning("[NetworkManager] Cannot send message - not connected!");
                return;
            }

            // TODO: Serialize and send via WebSocket
            string json = JsonUtility.ToJson(new NetworkMessage
            {
                type = messageType,
                data = JsonUtility.ToJson(data),
                timestamp = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()
            });

            Debug.Log($"[NetworkManager] Sending: {json}");
        }

        private void Update()
        {
            HandleReconnection();
        }

        private void HandleReconnection()
        {
            if (State == ConnectionState.Reconnecting)
            {
                reconnectTimer -= Time.deltaTime;
                if (reconnectTimer <= 0)
                {
                    reconnectAttempts++;
                    if (reconnectAttempts <= GameManager.Instance.config.maxReconnectAttempts)
                    {
                        Debug.Log($"[NetworkManager] Reconnection attempt {reconnectAttempts}...");
                        Connect(serverUrl);
                        reconnectTimer = GameManager.Instance.config.reconnectDelay;
                    }
                    else
                    {
                        State = ConnectionState.Failed;
                        Debug.LogError("[NetworkManager] Max reconnection attempts reached!");
                        OnError?.Invoke("Failed to connect to server");
                    }
                }
            }
        }
    }

    [Serializable]
    public class NetworkMessage
    {
        public string type;
        public string data;
        public long timestamp;
    }
}
