using UnityEngine;

namespace LoveCube.VR.Core
{
    /// <summary>
    /// Manages world state and entities
    /// </summary>
    public class WorldManager : MonoBehaviour
    {
        public Transform worldRoot;

        private void Start()
        {
            if (worldRoot == null)
            {
                worldRoot = new GameObject("World").transform;
            }

            Debug.Log("[WorldManager] Initialized");
        }

        public void LoadWorld(string worldId)
        {
            Debug.Log($"[WorldManager] Loading world: {worldId}");
            // TODO: Load world data from server
            // TODO: Instantiate world geometry
            // TODO: Set up collision and physics
        }

        public void UnloadWorld()
        {
            Debug.Log("[WorldManager] Unloading world...");
            // TODO: Clear all world entities
            // TODO: Cleanup resources
        }

        public GameObject SpawnEntity(string entityType, Vector3 position, Quaternion rotation)
        {
            Debug.Log($"[WorldManager] Spawning entity: {entityType}");

            GameObject entity = GameObject.CreatePrimitive(PrimitiveType.Cube);
            entity.transform.position = position;
            entity.transform.rotation = rotation;
            entity.transform.parent = worldRoot;

            return entity;
        }

        public void DespawnEntity(GameObject entity)
        {
            if (entity != null)
            {
                Destroy(entity);
            }
        }
    }
}
