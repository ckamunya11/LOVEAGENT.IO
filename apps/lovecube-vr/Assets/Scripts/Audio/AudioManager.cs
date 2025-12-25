using UnityEngine;

namespace LoveCube.VR.Core
{
    /// <summary>
    /// Manages audio including voice chat and spatial audio
    /// </summary>
    public class AudioManager : MonoBehaviour
    {
        private AudioListener audioListener;

        [Header("Settings")]
        public float masterVolume = 1f;
        public float voiceVolume = 1f;
        public float effectsVolume = 0.8f;

        private void Start()
        {
            InitializeAudio();
        }

        private void InitializeAudio()
        {
            Debug.Log("[AudioManager] Initializing audio system...");

            // Ensure we have an audio listener
            audioListener = FindObjectOfType<AudioListener>();
            if (audioListener == null)
            {
                Camera mainCam = Camera.main;
                if (mainCam != null)
                {
                    audioListener = mainCam.gameObject.AddComponent<AudioListener>();
                }
            }

            // Load settings from config
            if (GameManager.Instance?.config != null)
            {
                masterVolume = GameManager.Instance.config.masterVolume;
                voiceVolume = GameManager.Instance.config.voiceVolume;
                effectsVolume = GameManager.Instance.config.effectsVolume;
            }

            AudioListener.volume = masterVolume;
        }

        public void PlaySound(AudioClip clip, Vector3 position, float volume = 1f)
        {
            if (clip == null)
                return;

            GameObject soundObject = new GameObject("TempAudio");
            soundObject.transform.position = position;

            AudioSource source = soundObject.AddComponent<AudioSource>();
            source.clip = clip;
            source.volume = volume * effectsVolume;
            source.spatialBlend = 1f; // 3D sound
            source.Play();

            Destroy(soundObject, clip.length);
        }

        public void SetMasterVolume(float volume)
        {
            masterVolume = Mathf.Clamp01(volume);
            AudioListener.volume = masterVolume;
        }

        public void SetVoiceVolume(float volume)
        {
            voiceVolume = Mathf.Clamp01(volume);
        }

        public void SetEffectsVolume(float volume)
        {
            effectsVolume = Mathf.Clamp01(volume);
        }

        // Voice chat methods (would integrate with WebRTC or similar)
        public void EnableVoiceChat(bool enable)
        {
            Debug.Log($"[AudioManager] Voice chat {(enable ? "enabled" : "disabled")}");
            // TODO: Integrate voice chat system
        }

        public void MutePlayer(string playerId, bool mute)
        {
            Debug.Log($"[AudioManager] Player {playerId} {(mute ? "muted" : "unmuted")}");
            // TODO: Mute specific player audio
        }
    }
}
