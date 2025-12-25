# Unity Project Settings

## Unity Version
- Recommended: Unity 2022.3 LTS or later

## Required Packages

Install via Unity Package Manager:

```
com.unity.xr.management
com.unity.xr.interaction.toolkit
com.unity.inputsystem
com.unity.textmeshpro
```

### Platform-Specific SDKs

**Meta Quest:**
```
com.unity.xr.oculus
```

**SteamVR:**
- Import SteamVR Plugin from Asset Store

## Project Settings Configuration

### Player Settings
- **Company Name**: LoveAgent.io
- **Product Name**: LoveCube VR
- **Version**: 1.0.0

### XR Settings
- **Initialize XR on Startup**: Enabled
- **Plug-in Providers**:
  - Oculus (for Quest)
  - OpenXR (for cross-platform)

### Graphics Settings
- **Color Space**: Linear
- **Graphics API**:
  - Android: OpenGLES3, Vulkan
  - Windows: Direct3D11, Vulkan

### Quality Settings
- **VSync Count**: Don't Sync (VR handles this)
- **Texture Quality**: Full Res
- **Shadow Quality**: Medium-High
- **Anti Aliasing**: 4x MSAA

### Physics Settings
- **Fixed Timestep**: 0.0111 (90 FPS)
- **Default Solver Iterations**: 10

### Audio Settings
- **DSP Buffer Size**: Best Performance
- **Spatializer Plugin**: Oculus Spatializer or Steam Audio

## Build Settings

### Android (Meta Quest)
- **Minimum API Level**: Android 10.0 (API 29)
- **Target API Level**: Android 12.0 (API 31)
- **Install Location**: Auto
- **Write Permission**: External (SDCard)

### Windows (PCVR)
- **Architecture**: x86_64
- **Scripting Backend**: IL2CPP (for performance)

## Input System

Configure Input Actions for:
- VR Controller tracking
- Grip/Trigger buttons
- Thumbstick movement
- Menu buttons
- Hand tracking (optional)

## Layers

Create custom layers:
- `Player`
- `RemotePlayer`
- `World`
- `Interactable`
- `UI`

## Tags

Create custom tags:
- `LocalPlayer`
- `RemotePlayer`
- `NPC`
- `Interactable`
