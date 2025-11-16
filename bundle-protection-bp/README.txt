====================================
Bundle Protection Behavior Pack
====================================

Version: 1.0.0
For Minecraft Bedrock Edition 1.20.10+

WHAT THIS PACK DOES:
--------------------
This behavior pack prevents bundles from being placed in containers
(chests, hoppers, dispensers, etc.) to stop the bundle duplication
glitch that uses hoppers and pistons.

The pack uses two protection methods:
1. Blocks direct bundle placement when right-clicking containers
2. Monitors interacted containers and removes bundles every tick

Note: Due to Bedrock Script API limitations, bundles may enter
containers for ~50ms before removal. Containers remain monitored
as long as players are within 8 blocks, ensuring continuous
protection during interaction sessions.

INSTALLATION:
-------------
1. Zip this entire folder (bundle-protection-bp)
2. Rename the .zip file to .mcpack
3. Double-click the .mcpack file
4. Create/edit a world and enable this behavior pack
5. Make sure to enable "Beta APIs" in world settings!

PROTECTED CONTAINERS:
---------------------
- Chests (regular & trapped)
- Hoppers
- Dispensers & Droppers
- Furnaces (all types)
- Barrels
- Shulker Boxes
- Ender Chests
- Brewing Stands
- Minecart Chests & Hoppers

REQUIREMENTS:
-------------
- Minecraft Bedrock 1.20.10 or newer
- Beta APIs enabled in world settings
- Works on: Windows, Mobile, Console, Realms

HOW IT WORKS:
-------------
- Direct placement is blocked (right-click with bundle)
- Containers are monitored after player interaction
- Bundles are removed almost instantly if detected (~50ms)
- Players get notified when bundles are removed
- Bundles can still be used normally for item storage

TROUBLESHOOTING:
----------------
If the pack doesn't work:
1. Make sure you're on version 1.20.10+
2. Enable "Beta APIs" in world settings
3. Check that the pack is active in behavior packs list
4. Restart Minecraft after installation

For more information, visit the installation guide webpage.
