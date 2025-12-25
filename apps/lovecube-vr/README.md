# LoveCube VR Client

Unity-based VR client for immersive virtual world experiences.

## Features

- Cross-platform VR support (Meta Quest, PCVR, PlayStation VR)
- Avatar system with customization
- Hand/controller tracking
- Voice chat integration
- Spatial audio
- Real-time world synchronization
- Social features

## Requirements

- Unity 2022.3 LTS or later
- VR SDK (Oculus Integration, SteamVR, etc.)
- Supported VR headset

## Setup

1. Open project in Unity
2. Import required VR SDK packages
3. Configure build settings for target platform
4. Set up environment variables in `Config/settings.json`

## Project Structure

```
Assets/
├── Scripts/
│   ├── Core/          # Core systems
│   ├── Network/       # Networking
│   ├── Player/        # Player controller
│   ├── World/         # World interaction
│   └── UI/            # UI systems
├── Prefabs/
├── Scenes/
├── Materials/
└── Resources/
```

## Build

### Meta Quest
```bash
# Switch to Android platform
# Build and deploy to device
```

### PCVR (SteamVR)
```bash
# Switch to Windows platform
# Build standalone executable
```

## Configuration

Edit `Assets/Resources/Config/settings.json`:

```json
{
  "serverUrl": "wss://world.loveagent.io",
  "voiceEnabled": true,
  "graphicsQuality": "high"
}
```

## Development

- Use Unity Editor for development
- Test in VR simulator or actual device
- Follow Unity C# coding conventions
- Use Unity's XR Interaction Toolkit

## Networking

Connects to `lovecube-world` server via WebSocket for real-time synchronization.

## License

See LICENSE file in root directory.
