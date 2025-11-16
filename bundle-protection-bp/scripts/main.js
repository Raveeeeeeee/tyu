import { world, system, BlockInventoryComponent, EntityInventoryComponent } from "@minecraft/server";

const BUNDLE_ITEM_ID = "minecraft:bundle";

const CONTAINER_BLOCKS = [
  "minecraft:chest",
  "minecraft:trapped_chest",
  "minecraft:barrel",
  "minecraft:hopper",
  "minecraft:dispenser",
  "minecraft:dropper",
  "minecraft:furnace",
  "minecraft:blast_furnace",
  "minecraft:smoker",
  "minecraft:shulker_box",
  "minecraft:ender_chest",
  "minecraft:brewing_stand"
];

const CONTAINER_ENTITIES = [
  "minecraft:hopper_minecart",
  "minecraft:chest_minecart"
];

const lastNotifiedPlayer = new Map();
const recentContainers = new Map();
const CONTAINER_TRACK_TIME = 3000;

function notifyPlayer(player, message) {
  const now = Date.now();
  const lastTime = lastNotifiedPlayer.get(player.id) || 0;
  
  if (now - lastTime > 1500) {
    player.sendMessage(message);
    lastNotifiedPlayer.set(player.id, now);
  }
}

function trackContainer(location) {
  const key = `${location.x},${location.y},${location.z}`;
  recentContainers.set(key, Date.now());
}

function checkAndRemoveBundlesFromContainer(container, location, nearbyPlayers = []) {
  if (!container) return false;
  
  let bundlesFound = false;
  const size = container.size;
  
  for (let i = 0; i < size; i++) {
    try {
      const slot = container.getSlot(i);
      if (slot && slot.hasItem()) {
        const item = slot.getItem();
        if (item && item.typeId === BUNDLE_ITEM_ID) {
          slot.setItem(undefined);
          bundlesFound = true;
        }
      }
    } catch (e) {
    }
  }
  
  if (bundlesFound && nearbyPlayers.length > 0) {
    for (const player of nearbyPlayers) {
      notifyPlayer(player, "§c§lBundle Protection: §rBundle removed from container to prevent duplication exploits!");
    }
  }
  
  return bundlesFound;
}

world.beforeEvents.itemUseOn.subscribe((event) => {
  const itemStack = event.itemStack;
  const block = event.block;
  
  if (!itemStack || itemStack.typeId !== BUNDLE_ITEM_ID) {
    return;
  }
  
  if (CONTAINER_BLOCKS.includes(block.typeId)) {
    event.cancel = true;
  }
});

world.afterEvents.playerInteractWithBlock.subscribe((event) => {
  const player = event.player;
  const block = event.block;
  const itemStack = event.itemStack;
  
  if (CONTAINER_BLOCKS.includes(block.typeId)) {
    trackContainer(block.location);
    
    system.run(() => {
      try {
        const inventoryComp = block.getComponent(BlockInventoryComponent.componentId);
        if (inventoryComp && inventoryComp.container) {
          checkAndRemoveBundlesFromContainer(inventoryComp.container, block.location, [player]);
        }
      } catch (e) {
      }
    });
    
    if (itemStack && itemStack.typeId === BUNDLE_ITEM_ID) {
      system.run(() => {
        notifyPlayer(player, "§c§lBundle Protection: §rBundles cannot be placed in containers!");
      });
    }
  }
});

world.afterEvents.playerInteractWithEntity.subscribe((event) => {
  const player = event.player;
  const target = event.target;
  const itemStack = event.itemStack;
  
  if (CONTAINER_ENTITIES.includes(target.typeId)) {
    system.run(() => {
      try {
        const inventoryComp = target.getComponent(EntityInventoryComponent.componentId);
        if (inventoryComp && inventoryComp.container) {
          checkAndRemoveBundlesFromContainer(inventoryComp.container, target.location, [player]);
        }
      } catch (e) {
      }
    });
    
    if (itemStack && itemStack.typeId === BUNDLE_ITEM_ID) {
      system.run(() => {
        notifyPlayer(player, "§c§lBundle Protection: §rBundles cannot be placed in container minecarts!");
      });
    }
  }
});

function monitorContainers() {
  const now = Date.now();
  const containersToRemove = [];
  
  for (const [key, timestamp] of recentContainers.entries()) {
    if (now - timestamp > CONTAINER_TRACK_TIME * 20) {
      containersToRemove.push(key);
      continue;
    }
    
    const [x, y, z] = key.split(',').map(Number);
    
    for (const dimension of [world.getDimension("overworld"), world.getDimension("nether"), world.getDimension("the_end")]) {
      try {
        const block = dimension.getBlock({ x, y, z });
        if (block && CONTAINER_BLOCKS.includes(block.typeId)) {
          const inventoryComp = block.getComponent(BlockInventoryComponent.componentId);
          if (inventoryComp && inventoryComp.container) {
            const nearbyPlayers = dimension.getPlayers({ location: { x, y, z }, maxDistance: 8 });
            
            if (nearbyPlayers.length > 0) {
              recentContainers.set(key, now);
            }
            
            checkAndRemoveBundlesFromContainer(inventoryComp.container, { x, y, z }, nearbyPlayers);
          }
        }
      } catch (e) {
      }
    }
  }
  
  for (const key of containersToRemove) {
    recentContainers.delete(key);
  }
  
  for (const dimension of [world.getDimension("overworld"), world.getDimension("nether"), world.getDimension("the_end")]) {
    try {
      const players = dimension.getPlayers();
      for (const player of players) {
        const entities = dimension.getEntities({ 
          location: player.location, 
          maxDistance: 6,
          families: ["minecart"]
        });
        
        for (const entity of entities) {
          if (CONTAINER_ENTITIES.includes(entity.typeId)) {
            const inventoryComp = entity.getComponent(EntityInventoryComponent.componentId);
            if (inventoryComp && inventoryComp.container) {
              checkAndRemoveBundlesFromContainer(inventoryComp.container, entity.location, [player]);
            }
          }
        }
      }
    } catch (e) {
    }
  }
  
  system.run(monitorContainers);
}

system.run(monitorContainers);

console.warn("[Bundle Protection] Pack loaded successfully! Ultra-fast monitoring enabled - scanning every tick (~50ms).");
