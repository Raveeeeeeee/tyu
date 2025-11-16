# Bundle Protection Pack - Minecraft Bedrock

## Project Overview
A Minecraft Bedrock Edition behavior pack that prevents bundles from being placed in containers to stop the bundle duplication glitch exploit (hopper + piston method).

## Purpose
- **Goal**: Prevent the bundle duplication glitch that works in Bedrock 1.21+
- **Method**: Use Script API to block bundle placement in all container types
- **Current State**: Fully functional behavior pack ready for installation

## Recent Changes
- **November 16, 2025**: Complete pack creation with optimized protection
  - Created manifest.json with proper UUIDs and Script API dependencies (v1.14.0-beta)
  - Implemented main.js with multi-layer bundle protection:
    * Direct placement prevention via beforeEvents.itemUseOn
    * Active container monitoring with 60-second tracking window
    * Automatic timestamp refresh while players remain within 8 blocks
    * Minecart container scanning within 6-block radius
  - Added comprehensive documentation in README.txt and index.html
  - Created installation guide web page with technical details
  - Set up Python web server with port reuse configuration

## Project Structure

```
bundle-protection-bp/          # The actual Minecraft behavior pack
├── manifest.json              # Pack metadata and configuration
├── scripts/
│   └── main.js               # Bundle protection logic (Script API)
└── README.txt                # Pack documentation

index.html                    # Installation guide webpage
server.py                     # Simple Python HTTP server
```

## Technical Details

### Behavior Pack Configuration
- **Format Version**: 2
- **Minimum Minecraft Version**: 1.20.10+
- **Script API**: @minecraft/server v1.14.0-beta
- **Platforms**: All Bedrock platforms (Windows, Mobile, Console, Realms)

### Protection Mechanism
The pack uses three Script API event listeners:
1. `playerInteractWithBlock` - Detects bundle interactions with container blocks
2. `playerInteractWithEntity` - Detects bundle interactions with minecart containers
3. `itemUseOn` - Cancels bundle placement attempts (beforeEvent)

### Protected Container Types
- Chests (regular, trapped, ender)
- Hoppers
- Dispensers & Droppers
- Furnaces (regular, blast, smoker)
- Barrels
- Shulker Boxes
- Brewing Stands
- Minecart containers

## Installation for Users

### Quick Method (Recommended)
1. Download the `bundle-protection-bp` folder
2. Zip the entire folder
3. Rename from `.zip` to `.mcpack`
4. Double-click to import into Minecraft
5. Enable in world settings with Beta APIs enabled

### Manual Method
Copy the `bundle-protection-bp` folder to Minecraft's behavior_packs directory:
- **Windows**: `%localappdata%\Packages\Microsoft.MinecraftUWP_8wekyb3d8bbwe\LocalState\games\com.mojang\behavior_packs\`
- **Android**: `/storage/emulated/0/games/com.mojang/behavior_packs/`
- **iOS**: `Apps/com.mojang/behavior_packs/`

## Web Server
A Python HTTP server runs on port 5000 to display the installation guide webpage.

## Architecture Notes
- Uses JavaScript Script API (modern Minecraft Bedrock approach)
- No resource pack needed
- Lightweight with minimal performance impact
- Event-driven architecture for real-time protection

## User Preferences
None specified yet.
