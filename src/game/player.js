import { TILE_SIZE, WORLD_WIDTH, SURFACE_Y, UPGRADE_DEFS, TILE_TYPES, TEMP_EQUIPMENT_TYPES, TEMP_EQUIPMENT_DURABILITY_TYPE } from './constants.js';

export class Player {
  constructor(startX, startY) {
    this.x = startX * TILE_SIZE + TILE_SIZE / 2;
    this.y = startY * TILE_SIZE + TILE_SIZE / 2;
    this.tileX = startX;
    this.tileY = startY;
    this.vx = 0;
    this.vy = 0;
    this.width = TILE_SIZE * 0.8;
    this.height = TILE_SIZE * 0.8;
    this.facing = 'down';
    this.moving = false;

    this.upgrades = {
      engine: 0,
      drill: 0,
      cargo: 0,
      fuel_tank: 0,
      oxygen_tank: 0,
      cooling: 0,
      armor: 0,
      weapon: 0
    };

    this.maxFuel = 100 + this.upgrades.fuel_tank * 40;
    this.fuel = this.maxFuel;
    this.maxOxygen = 100 + this.upgrades.oxygen_tank * 40;
    this.oxygen = this.maxOxygen;
    this.maxHeat = 100;
    this.heat = 20;
    this.maxCargo = 50 + this.upgrades.cargo * 30;
    this.cargoUsed = 0;
    this.maxHealth = 100 + this.upgrades.armor * 30;
    this.health = this.maxHealth;

    this.speed = 3 + this.upgrades.engine * 0.6;
    this.drillPower = 1 + this.upgrades.drill;
    this.heatGeneration = 0.15 - this.upgrades.cooling * 0.02;
    this.coolingRate = 0.08 + this.upgrades.cooling * 0.03;
    this.fuelConsumption = 0.03 - this.upgrades.engine * 0.004;
    this.oxygenConsumption = 0.02;
    this.damageReduction = this.upgrades.armor * 0.1;
    this.weaponDamage = 10 + this.upgrades.weapon * 8;
    this.weaponCooldown = Math.max(150, 500 - this.upgrades.weapon * 70);
    this.lastShot = 0;

    this.gold = 0;
    this.cargo = {
      coal: 0,
      iron: 0,
      gold: 0,
      emerald: 0,
      ruby: 0,
      diamond: 0
    };

    this.maxDepth = 0;
    this.damageFlash = 0;
    this.diggingTarget = null;
    this.diggingProgress = 0;

    this.activeTempEquipment = {};
    this._tempEquipEffectsDirty = true;
    this._cachedEffects = null;
  }

  equipTempEquipment(equipment) {
    const type = equipment.type;
    const existing = this.activeTempEquipment[type];
    if (existing) {
      this.activeTempEquipment[type] = {
        ...equipment,
        remainingDurability: equipment.durability,
        stacked: true,
        prevEquipment: existing
      };
    } else {
      this.activeTempEquipment[type] = {
        ...equipment,
        remainingDurability: equipment.durability
      };
    }
    this._tempEquipEffectsDirty = true;
    return true;
  }

  getActiveEquipment() {
    return Object.values(this.activeTempEquipment).filter(e => e.remainingDurability > 0);
  }

  _recalculateTempEffects() {
    const effects = {
      drillPowerBonus: 0,
      digSpeedMultiplier: 1,
      speedMultiplier: 1,
      fuelConsumptionMultiplier: 1,
      damageReductionBonus: 0,
      poisonImmune: false,
      lavaImmune: false,
      heatDamageReduction: 0,
      invincibility: false,
      shieldCharges: 0,
      lightRadiusMultiplier: 1
    };

    for (const equip of this.getActiveEquipment()) {
      const e = equip.effects || {};
      if (e.drillPowerBonus) effects.drillPowerBonus += e.drillPowerBonus;
      if (e.digSpeedMultiplier) effects.digSpeedMultiplier = Math.max(effects.digSpeedMultiplier, e.digSpeedMultiplier);
      if (e.speedMultiplier) effects.speedMultiplier = Math.max(effects.speedMultiplier, e.speedMultiplier);
      if (e.fuelConsumptionMultiplier) effects.fuelConsumptionMultiplier = Math.min(effects.fuelConsumptionMultiplier, e.fuelConsumptionMultiplier);
      if (e.damageReductionBonus) effects.damageReductionBonus = Math.min(0.95, effects.damageReductionBonus + e.damageReductionBonus);
      if (e.poisonImmune) effects.poisonImmune = true;
      if (e.lavaImmune) effects.lavaImmune = true;
      if (e.heatDamageReduction) effects.heatDamageReduction = Math.min(1, effects.heatDamageReduction + e.heatDamageReduction);
      if (e.invincibility) effects.invincibility = true;
      if (e.shieldCharges) effects.shieldCharges += e.shieldCharges;
      if (e.lightRadiusMultiplier) effects.lightRadiusMultiplier = Math.max(effects.lightRadiusMultiplier, e.lightRadiusMultiplier);
    }

    this._cachedEffects = effects;
    this._tempEquipEffectsDirty = false;
  }

  getTempEffects() {
    if (this._tempEquipEffectsDirty || !this._cachedEffects) {
      this._recalculateTempEffects();
    }
    return this._cachedEffects;
  }

  getEffectiveDrillPower() {
    const base = 1 + this.upgrades.drill;
    return base + this.getTempEffects().drillPowerBonus;
  }

  getEffectiveSpeed() {
    const base = 3 + this.upgrades.engine * 0.6;
    return base * this.getTempEffects().speedMultiplier;
  }

  getEffectiveFuelConsumption() {
    const base = 0.03 - this.upgrades.engine * 0.004;
    return Math.max(0, base * this.getTempEffects().fuelConsumptionMultiplier);
  }

  getEffectiveDamageReduction() {
    const base = this.upgrades.armor * 0.1;
    return Math.min(0.95, base + this.getTempEffects().damageReductionBonus);
  }

  isPoisonImmune() {
    return this.getTempEffects().poisonImmune;
  }

  isLavaImmune() {
    return this.getTempEffects().lavaImmune;
  }

  isInvincible() {
    return this.getTempEffects().invincibility;
  }

  getLightRadiusMultiplier() {
    return this.getTempEffects().lightRadiusMultiplier;
  }

  updateTempEquipment(dt) {
    let expired = [];
    let changed = false;

    for (const type of Object.keys(this.activeTempEquipment)) {
      const equip = this.activeTempEquipment[type];
      if (!equip) continue;

      if (equip.durabilityType === TEMP_EQUIPMENT_DURABILITY_TYPE.TIME) {
        equip.remainingDurability -= dt;
        changed = true;
      }

      if (equip.remainingDurability <= 0) {
        expired.push(equip);
        if (equip.prevEquipment) {
          this.activeTempEquipment[type] = equip.prevEquipment;
        } else {
          delete this.activeTempEquipment[type];
        }
        changed = true;
      }
    }

    if (changed) {
      this._tempEquipEffectsDirty = true;
    }

    return expired;
  }

  consumeDrillUse() {
    const drill = this.activeTempEquipment[TEMP_EQUIPMENT_TYPES.DRILL];
    if (drill && drill.durabilityType === TEMP_EQUIPMENT_DURABILITY_TYPE.USES) {
      drill.remainingDurability--;
      if (drill.remainingDurability <= 0) {
        const expired = drill;
        if (drill.prevEquipment) {
          this.activeTempEquipment[TEMP_EQUIPMENT_TYPES.DRILL] = drill.prevEquipment;
        } else {
          delete this.activeTempEquipment[TEMP_EQUIPMENT_TYPES.DRILL];
        }
        this._tempEquipEffectsDirty = true;
        return { expired, justExpired: true };
      }
      this._tempEquipEffectsDirty = true;
      return { expired: null, justExpired: false, remaining: drill.remainingDurability };
    }
    return { expired: null, justExpired: false };
  }

  consumeShieldCharge() {
    const shield = this.activeTempEquipment[TEMP_EQUIPMENT_TYPES.SHIELD];
    if (shield && shield.effects && shield.effects.shieldCharges) {
      if (!shield.currentCharges) shield.currentCharges = shield.effects.shieldCharges;
      shield.currentCharges--;
      if (shield.currentCharges <= 0) {
        const expired = shield;
        if (shield.prevEquipment) {
          this.activeTempEquipment[TEMP_EQUIPMENT_TYPES.SHIELD] = shield.prevEquipment;
        } else {
          delete this.activeTempEquipment[TEMP_EQUIPMENT_TYPES.SHIELD];
        }
        this._tempEquipEffectsDirty = true;
        return { blocked: true, expired, justExpired: true };
      }
      this._tempEquipEffectsDirty = true;
      return { blocked: true, expired: null, justExpired: false, remaining: shield.currentCharges };
    }
    return { blocked: false };
  }

  applyUpgrades() {
    const oldMaxHealth = this.maxHealth;
    const oldMaxFuel = this.maxFuel;
    const oldMaxOxygen = this.maxOxygen;
    const oldMaxCargo = this.maxCargo;

    this.maxFuel = 100 + this.upgrades.fuel_tank * 40;
    this.maxOxygen = 100 + this.upgrades.oxygen_tank * 40;
    this.maxCargo = 50 + this.upgrades.cargo * 30;
    this.maxHealth = 100 + this.upgrades.armor * 30;
    
    this.speed = 3 + this.upgrades.engine * 0.6;
    this.drillPower = 1 + this.upgrades.drill;
    this.heatGeneration = 0.15 - this.upgrades.cooling * 0.02;
    this.coolingRate = 0.08 + this.upgrades.cooling * 0.03;
    this.fuelConsumption = 0.03 - this.upgrades.engine * 0.004;
    this.damageReduction = this.upgrades.armor * 0.1;
    this.weaponDamage = 10 + this.upgrades.weapon * 8;
    this.weaponCooldown = Math.max(150, 500 - this.upgrades.weapon * 70);

    this.fuel += (this.maxFuel - oldMaxFuel);
    this.oxygen += (this.maxOxygen - oldMaxOxygen);
    this.health += (this.maxHealth - oldMaxHealth);
    if (this.fuel > this.maxFuel) this.fuel = this.maxFuel;
    if (this.oxygen > this.maxOxygen) this.oxygen = this.maxOxygen;
    if (this.health > this.maxHealth) this.health = this.maxHealth;
  }

  getUpgradeCost(type) {
    const level = this.upgrades[type];
    const def = UPGRADE_DEFS[type];
    if (level >= def.maxLevel) return null;
    return def.costs[level];
  }

  buyUpgrade(type) {
    const cost = this.getUpgradeCost(type);
    if (cost === null || this.gold < cost) return false;
    this.gold -= cost;
    this.upgrades[type]++;
    this.applyUpgrades();
    return true;
  }

  addOre(oreType) {
    if (this.cargoUsed >= this.maxCargo) return false;
    this.cargo[oreType]++;
    this.cargoUsed++;
    return true;
  }

  sellOres(prices, depthBonusMultiplier = 1) {
    let total = 0;
    let bonus = 0;
    for (const [type, count] of Object.entries(this.cargo)) {
      const baseValue = count * prices[type];
      total += baseValue;
      bonus += baseValue * (depthBonusMultiplier - 1);
      this.cargo[type] = 0;
    }
    const finalTotal = Math.floor(total + bonus);
    this.gold += finalTotal;
    this.cargoUsed = 0;
    return { total: finalTotal, base: Math.floor(total), bonus: Math.floor(bonus) };
  }

  sellOre(type, prices, depthBonusMultiplier = 1) {
    const count = this.cargo[type];
    if (count <= 0) return { total: 0, base: 0, bonus: 0 };
    const baseValue = count * prices[type];
    const bonus = baseValue * (depthBonusMultiplier - 1);
    const finalValue = Math.floor(baseValue + bonus);
    this.gold += finalValue;
    this.cargoUsed -= count;
    this.cargo[type] = 0;
    return { total: finalValue, base: Math.floor(baseValue), bonus: Math.floor(bonus) };
  }

  takeDamage(amount) {
    if (this.isInvincible()) {
      this.damageFlash = 0.3;
      return 0;
    }

    const shieldResult = this.consumeShieldCharge();
    if (shieldResult.blocked) {
      this.damageFlash = 0.3;
      return 0;
    }

    const reduced = amount * (1 - this.getEffectiveDamageReduction());
    this.health -= reduced;
    this.damageFlash = 0.5;
    if (this.health < 0) this.health = 0;
    return reduced;
  }

  addHeat(amount) {
    const heatReduction = this.getTempEffects().heatDamageReduction;
    const actualAmount = amount * (1 - heatReduction);
    this.heat += actualAmount;
    if (this.heat > this.maxHeat) {
      const overflow = (this.heat - this.maxHeat) * (1 - heatReduction);
      this.takeDamage(overflow * 0.5);
      this.heat = this.maxHeat;
    }
  }

  canShoot(now) {
    return now - this.lastShot >= this.weaponCooldown;
  }

  shoot(now, dirX, dirY) {
    if (!this.canShoot(now)) return null;
    this.lastShot = now;
    return {
      x: this.x,
      y: this.y,
      vx: dirX * 10,
      vy: dirY * 10,
      damage: this.weaponDamage,
      life: 60
    };
  }

  update(dt, world, input) {
    this.tileX = Math.floor(this.x / TILE_SIZE);
    this.tileY = Math.floor(this.y / TILE_SIZE);
    
    const depth = this.tileY - SURFACE_Y;
    if (depth > this.maxDepth) this.maxDepth = depth;

    let moveX = 0, moveY = 0;
    if (input.left) moveX -= 1;
    if (input.right) moveX += 1;
    if (input.up) moveY -= 1;
    if (input.down) moveY += 1;

    this.moving = moveX !== 0 || moveY !== 0;

    if (moveX !== 0 || moveY !== 0) {
      const len = Math.sqrt(moveX * moveX + moveY * moveY);
      moveX /= len;
      moveY /= len;
      
      if (Math.abs(moveX) > Math.abs(moveY)) {
        this.facing = moveX > 0 ? 'right' : 'left';
      } else {
        this.facing = moveY > 0 ? 'down' : 'up';
      }
    }

    const moveSpeed = this.getEffectiveSpeed() * dt * 60;
    const newX = this.x + moveX * moveSpeed;
    const newY = this.y + moveY * moveSpeed;

    if (!this.checkCollision(newX, this.y, world)) {
      this.x = newX;
    }
    if (!this.checkCollision(this.x, newY, world)) {
      this.y = newY;
    }

    this.x = Math.max(this.width / 2, Math.min(WORLD_WIDTH * TILE_SIZE - this.width / 2, this.x));
    this.y = Math.max(this.height / 2, this.y);

    const isUnderground = this.tileY >= SURFACE_Y;

    if (this.moving) {
      this.fuel -= this.getEffectiveFuelConsumption() * dt * 60;
    }

    if (isUnderground) {
      this.oxygen -= this.oxygenConsumption * dt * 60;
    } else {
      this.oxygen = Math.min(this.maxOxygen, this.oxygen + this.oxygenConsumption * 3 * dt * 60);
    }

    if (this.moving && isUnderground) {
      this.addHeat(this.heatGeneration * dt * 60);
    } else if (!isUnderground) {
      this.heat = Math.max(20, this.heat - this.coolingRate * 2 * dt * 60);
    } else {
      this.heat = Math.max(20, this.heat - this.coolingRate * dt * 60);
    }

    if (this.fuel < 0) {
      this.fuel = 0;
      this.health -= 0.1 * dt * 60;
    }
    if (this.oxygen < 0) {
      this.oxygen = 0;
      this.health -= 0.3 * dt * 60;
    }

    if (this.damageFlash > 0) {
      this.damageFlash -= dt;
    }
  }

  checkCollision(x, y, world) {
    const halfW = this.width / 2;
    const halfH = this.height / 2;
    
    const left = Math.floor((x - halfW) / TILE_SIZE);
    const right = Math.floor((x + halfW) / TILE_SIZE);
    const top = Math.floor((y - halfH) / TILE_SIZE);
    const bottom = Math.floor((y + halfH) / TILE_SIZE);

    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        const tile = world.getTile(tx, ty);
        if (world.isSolid(tx, ty)) {
          if (tile === TILE_TYPES.LAVA) {
            if (!this.isLavaImmune()) {
              this.takeDamage(2);
              this.addHeat(5);
            }
          }
          return true;
        }
      }
    }
    return false;
  }

  isOnSurface() {
    return this.tileY < SURFACE_Y + 2;
  }

  getDigTarget() {
    let targetX = this.tileX;
    let targetY = this.tileY;

    switch (this.facing) {
      case 'up': targetY -= 1; break;
      case 'down': targetY += 1; break;
      case 'left': targetX -= 1; break;
      case 'right': targetX += 1; break;
    }

    return { x: targetX, y: targetY };
  }
}
