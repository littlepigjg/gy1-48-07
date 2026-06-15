import {
  FORGE_RECIPES,
  TEMP_EQUIPMENT_DEFS,
  TEMP_EQUIPMENT_TYPES,
  TEMP_EQUIPMENT_DURABILITY_TYPE,
  RECIPE_DISCOVERY_CHANCE
} from './constants.js';

export class ForgeSystem {
  constructor() {
    this.discoveredRecipes = new Set();
    this.inventory = {};
    this.maxStackSize = 10;

    for (const [recipeId, recipe] of Object.entries(FORGE_RECIPES)) {
      if (recipe.discovered) {
        this.discoveredRecipes.add(recipeId);
      }
    }
  }

  getDiscoveredRecipes() {
    return Array.from(this.discoveredRecipes).map(id => ({
      id,
      ...FORGE_RECIPES[id],
      equipment: TEMP_EQUIPMENT_DEFS[FORGE_RECIPES[id].equipmentId]
    }));
  }

  tryDiscoverRecipe(currentDepth) {
    const discoveries = [];

    for (const [recipeId, recipe] of Object.entries(FORGE_RECIPES)) {
      if (this.discoveredRecipes.has(recipeId)) continue;
      if (recipe.discoverDepth && currentDepth < recipe.discoverDepth) continue;

      if (Math.random() < RECIPE_DISCOVERY_CHANCE) {
        this.discoveredRecipes.add(recipeId);
        discoveries.push({
          id: recipeId,
          equipment: TEMP_EQUIPMENT_DEFS[recipe.equipmentId]
        });
      }
    }

    return discoveries;
  }

  canCraft(recipeId, player) {
    const recipe = FORGE_RECIPES[recipeId];
    if (!recipe) return { canCraft: false, reason: '未知配方' };
    if (!this.discoveredRecipes.has(recipeId)) return { canCraft: false, reason: '尚未发现配方' };

    for (const [material, amount] of Object.entries(recipe.materials)) {
      if ((player.cargo[material] || 0) < amount) {
        return { canCraft: false, reason: `材料不足: ${material}` };
      }
    }

    if (player.gold < recipe.goldCost) {
      return { canCraft: false, reason: '金币不足' };
    }

    const equipmentId = recipe.equipmentId;
    const currentCount = this.inventory[equipmentId] || 0;
    if (currentCount >= this.maxStackSize) {
      return { canCraft: false, reason: '装备库存已满' };
    }

    return { canCraft: true };
  }

  craft(recipeId, player) {
    const check = this.canCraft(recipeId, player);
    if (!check.canCraft) return check;

    const recipe = FORGE_RECIPES[recipeId];

    for (const [material, amount] of Object.entries(recipe.materials)) {
      player.cargo[material] -= amount;
      player.cargoUsed -= amount;
    }

    player.gold -= recipe.goldCost;

    const equipmentId = recipe.equipmentId;
    this.inventory[equipmentId] = (this.inventory[equipmentId] || 0) + 1;

    return { canCraft: true, equipment: TEMP_EQUIPMENT_DEFS[equipmentId] };
  }

  hasEquipment(equipmentId) {
    return (this.inventory[equipmentId] || 0) > 0;
  }

  getInventoryCount(equipmentId) {
    return this.inventory[equipmentId] || 0;
  }

  getInventory() {
    const items = [];
    for (const [equipmentId, count] of Object.entries(this.inventory)) {
      if (count > 0) {
        items.push({
          id: equipmentId,
          count,
          ...TEMP_EQUIPMENT_DEFS[equipmentId]
        });
      }
    }
    return items;
  }

  useEquipment(equipmentId, player) {
    if (!this.hasEquipment(equipmentId)) return { success: false, reason: '没有该装备' };

    const equipment = TEMP_EQUIPMENT_DEFS[equipmentId];
    if (!equipment) return { success: false, reason: '未知装备' };

    this.inventory[equipmentId]--;
    if (this.inventory[equipmentId] <= 0) {
      delete this.inventory[equipmentId];
    }

    player.equipTempEquipment(equipment);

    return { success: true, equipment };
  }

  getRecipeCost(recipeId) {
    return FORGE_RECIPES[recipeId] || null;
  }
}
