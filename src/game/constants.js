export const TILE_SIZE = 40;
export const WORLD_WIDTH = 200;
export const WORLD_HEIGHT = 500;
export const SURFACE_Y = 20;

export const TILE_TYPES = {
  EMPTY: 0,
  DIRT: 1,
  STONE: 2,
  HARD_STONE: 3,
  LAVA: 4,
  BEDROCK: 5,
  ORE_COAL: 10,
  ORE_IRON: 11,
  ORE_GOLD: 12,
  ORE_EMERALD: 13,
  ORE_RUBY: 14,
  ORE_DIAMOND: 15,
  CAVE: 20,
  POISON_GAS: 21,
  INSTABILITY: 22
};

export const TILE_COLORS = {
  [TILE_TYPES.EMPTY]: null,
  [TILE_TYPES.DIRT]: ['#8B4513', '#A0522D', '#6B3E0A'],
  [TILE_TYPES.STONE]: ['#696969', '#808080', '#555555'],
  [TILE_TYPES.HARD_STONE]: ['#4A4A4A', '#5A5A5A', '#3A3A3A'],
  [TILE_TYPES.LAVA]: ['#FF4500', '#FF6347', '#FF0000'],
  [TILE_TYPES.BEDROCK]: ['#1a1a1a', '#2a2a2a', '#0a0a0a'],
  [TILE_TYPES.ORE_COAL]: ['#2F2F2F', '#1f1f1f', '#3f3f3f'],
  [TILE_TYPES.ORE_IRON]: ['#B87333', '#CD853F', '#A0522D'],
  [TILE_TYPES.ORE_GOLD]: ['#FFD700', '#FFA500', '#FFEC8B'],
  [TILE_TYPES.ORE_EMERALD]: ['#50C878', '#3CB371', '#98FB98'],
  [TILE_TYPES.ORE_RUBY]: ['#E0115F', '#DC143C', '#FF69B4'],
  [TILE_TYPES.ORE_DIAMOND]: ['#00CED1', '#40E0D0', '#AFEEEE'],
  [TILE_TYPES.CAVE]: null,
  [TILE_TYPES.POISON_GAS]: ['#7CFC00', '#90EE90', '#32CD32'],
  [TILE_TYPES.INSTABILITY]: ['#8B0000', '#8B008B', '#FF8C00']
};

export const TILE_HARDNESS = {
  [TILE_TYPES.EMPTY]: 0,
  [TILE_TYPES.DIRT]: 1,
  [TILE_TYPES.STONE]: 2,
  [TILE_TYPES.HARD_STONE]: 4,
  [TILE_TYPES.LAVA]: 999,
  [TILE_TYPES.BEDROCK]: 999,
  [TILE_TYPES.ORE_COAL]: 2,
  [TILE_TYPES.ORE_IRON]: 3,
  [TILE_TYPES.ORE_GOLD]: 3,
  [TILE_TYPES.ORE_EMERALD]: 4,
  [TILE_TYPES.ORE_RUBY]: 4,
  [TILE_TYPES.ORE_DIAMOND]: 5,
  [TILE_TYPES.CAVE]: 0,
  [TILE_TYPES.POISON_GAS]: 1,
  [TILE_TYPES.INSTABILITY]: 2
};

export const ORE_PRICES = {
  coal: 5,
  iron: 15,
  gold: 50,
  emerald: 100,
  ruby: 150,
  diamond: 300
};

export const ORE_NAMES = {
  coal: '煤炭',
  iron: '铁矿',
  gold: '金矿',
  emerald: '祖母绿',
  ruby: '红宝石',
  diamond: '钻石'
};

export const TILE_ORE_MAP = {
  [TILE_TYPES.ORE_COAL]: 'coal',
  [TILE_TYPES.ORE_IRON]: 'iron',
  [TILE_TYPES.ORE_GOLD]: 'gold',
  [TILE_TYPES.ORE_EMERALD]: 'emerald',
  [TILE_TYPES.ORE_RUBY]: 'ruby',
  [TILE_TYPES.ORE_DIAMOND]: 'diamond'
};

export const UPGRADE_DEFS = {
  engine: {
    name: '发动机',
    icon: '🚀',
    description: '提升移动速度，降低燃料消耗',
    maxLevel: 5,
    costs: [200, 500, 1200, 3000, 8000]
  },
  drill: {
    name: '钻头',
    icon: '⛏️',
    description: '提升钻探速度，可挖更硬的矿石',
    maxLevel: 5,
    costs: [300, 800, 2000, 5000, 12000]
  },
  cargo: {
    name: '货仓',
    icon: '📦',
    description: '增加货仓容量',
    maxLevel: 5,
    costs: [150, 400, 1000, 2500, 6000]
  },
  fuel_tank: {
    name: '燃料罐',
    icon: '⛽',
    description: '增加燃料容量',
    maxLevel: 5,
    costs: [100, 300, 800, 2000, 5000]
  },
  oxygen_tank: {
    name: '氧气罐',
    icon: '💨',
    description: '增加氧气容量',
    maxLevel: 5,
    costs: [120, 350, 900, 2200, 5500]
  },
  cooling: {
    name: '冷却系统',
    icon: '❄️',
    description: '提升散热效率，降低温度上升速度',
    maxLevel: 5,
    costs: [180, 450, 1100, 2800, 7000]
  },
  armor: {
    name: '装甲',
    icon: '🛡️',
    description: '增加最大生命值，减少伤害',
    maxLevel: 5,
    costs: [250, 600, 1500, 4000, 10000]
  },
  weapon: {
    name: '武器系统',
    icon: '⚔️',
    description: '提升攻击力和射速',
    maxLevel: 5,
    costs: [350, 800, 2000, 5000, 12000]
  }
};

export const DEPTH_BONUS_MULTIPLIER = 0.003;

export const TELEPORT_COST_BASE = 30;
export const TELEPORT_COST_PER_100M = 20;
export const TELEPORT_DURATION = 2.5;
export const TELEPORT_COOLDOWN = 5;

export const TEMP_EQUIPMENT_TYPES = {
  DRILL: 'drill',
  SUIT: 'suit',
  ENGINE: 'engine',
  SHIELD: 'shield',
  LIGHT: 'light'
};

export const TEMP_EQUIPMENT_DURABILITY_TYPE = {
  USES: 'uses',
  TIME: 'time'
};

export const TEMP_EQUIPMENT_DEFS = {
  iron_drill: {
    id: 'iron_drill',
    name: '铁制钻头',
    icon: '⛏️',
    type: TEMP_EQUIPMENT_TYPES.DRILL,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.USES,
    durability: 50,
    description: '挖掘速度+50%，可挖更硬矿石，使用50次',
    color: '#B87333',
    effects: { drillPowerBonus: 2, digSpeedMultiplier: 1.5 },
    tier: 1,
    unlockDepth: 0
  },
  gold_drill: {
    id: 'gold_drill',
    name: '黄金钻头',
    icon: '💎',
    type: TEMP_EQUIPMENT_TYPES.DRILL,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.USES,
    durability: 80,
    description: '挖掘速度+100%，大幅提升钻探能力，使用80次',
    color: '#FFD700',
    effects: { drillPowerBonus: 3, digSpeedMultiplier: 2 },
    tier: 2,
    unlockDepth: 50
  },
  diamond_drill: {
    id: 'diamond_drill',
    name: '钻石钻头',
    icon: '💠',
    type: TEMP_EQUIPMENT_TYPES.DRILL,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.USES,
    durability: 120,
    description: '终极钻头！挖掘速度+200%，可挖任何矿石，使用120次',
    color: '#00CED1',
    effects: { drillPowerBonus: 5, digSpeedMultiplier: 3 },
    tier: 3,
    unlockDepth: 150
  },
  radiation_suit: {
    id: 'radiation_suit',
    name: '辐射防护服',
    icon: '☢️',
    type: TEMP_EQUIPMENT_TYPES.SUIT,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 120,
    description: '免疫毒气、减少80%过热伤害，持续120秒',
    color: '#7CFC00',
    effects: { poisonImmune: true, heatDamageReduction: 0.8 },
    tier: 2,
    unlockDepth: 80
  },
  heat_suit: {
    id: 'heat_suit',
    name: '耐热装甲',
    icon: '🔥',
    type: TEMP_EQUIPMENT_TYPES.SUIT,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 90,
    description: '完全免疫熔岩伤害，减少50%伤害，持续90秒',
    color: '#FF4500',
    effects: { lavaImmune: true, damageReductionBonus: 0.5 },
    tier: 2,
    unlockDepth: 100
  },
  nano_suit: {
    id: 'nano_suit',
    name: '纳米战斗服',
    icon: '🛡️',
    type: TEMP_EQUIPMENT_TYPES.SUIT,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 180,
    description: '全面防护！免疫伤害+毒气+熔岩，持续180秒',
    color: '#9B59B6',
    effects: { poisonImmune: true, lavaImmune: true, damageReductionBonus: 0.9 },
    tier: 3,
    unlockDepth: 200
  },
  turbo_engine: {
    id: 'turbo_engine',
    name: '涡轮引擎',
    icon: '🚀',
    type: TEMP_EQUIPMENT_TYPES.ENGINE,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 60,
    description: '移动速度+100%，燃料消耗-50%，持续60秒',
    color: '#3498DB',
    effects: { speedMultiplier: 2, fuelConsumptionMultiplier: 0.5 },
    tier: 1,
    unlockDepth: 20
  },
  hyper_engine: {
    id: 'hyper_engine',
    name: '超光速引擎',
    icon: '⚡',
    type: TEMP_EQUIPMENT_TYPES.ENGINE,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 45,
    description: '极速模式！移动速度+200%，零燃料消耗，持续45秒',
    color: '#E91E63',
    effects: { speedMultiplier: 3, fuelConsumptionMultiplier: 0 },
    tier: 3,
    unlockDepth: 180
  },
  energy_shield: {
    id: 'energy_shield',
    name: '能量护盾',
    icon: '🔮',
    type: TEMP_EQUIPMENT_TYPES.SHIELD,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.USES,
    durability: 10,
    description: '下次受到伤害时完全抵消，可用10次',
    color: '#00BCD4',
    effects: { shieldCharges: 10 },
    tier: 2,
    unlockDepth: 60
  },
  divine_shield: {
    id: 'divine_shield',
    name: '神圣护盾',
    icon: '✨',
    type: TEMP_EQUIPMENT_TYPES.SHIELD,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 30,
    description: '无敌模式！完全免疫所有伤害，持续30秒',
    color: '#FFD700',
    effects: { invincibility: true },
    tier: 3,
    unlockDepth: 250
  },
  miner_lamp: {
    id: 'miner_lamp',
    name: '矿工头灯',
    icon: '🔦',
    type: TEMP_EQUIPMENT_TYPES.LIGHT,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 180,
    description: '扩大视野范围+50%，持续180秒',
    color: '#FFFF00',
    effects: { lightRadiusMultiplier: 1.5 },
    tier: 1,
    unlockDepth: 10
  },
  sun_lamp: {
    id: 'sun_lamp',
    name: '太阳灯塔',
    icon: '☀️',
    type: TEMP_EQUIPMENT_TYPES.LIGHT,
    durabilityType: TEMP_EQUIPMENT_DURABILITY_TYPE.TIME,
    durability: 120,
    description: '完全照亮周围区域，无黑暗，持续120秒',
    color: '#FFA500',
    effects: { lightRadiusMultiplier: 999 },
    tier: 2,
    unlockDepth: 120
  }
};

export const FORGE_RECIPES = {
  iron_drill: {
    equipmentId: 'iron_drill',
    materials: { iron: 5, coal: 3 },
    goldCost: 100,
    discovered: true
  },
  gold_drill: {
    equipmentId: 'gold_drill',
    materials: { gold: 5, iron: 8, coal: 5 },
    goldCost: 300,
    discovered: false,
    discoverDepth: 50
  },
  diamond_drill: {
    equipmentId: 'diamond_drill',
    materials: { diamond: 3, ruby: 2, gold: 5 },
    goldCost: 1000,
    discovered: false,
    discoverDepth: 150
  },
  radiation_suit: {
    equipmentId: 'radiation_suit',
    materials: { emerald: 3, iron: 6, coal: 4 },
    goldCost: 400,
    discovered: false,
    discoverDepth: 80
  },
  heat_suit: {
    equipmentId: 'heat_suit',
    materials: { ruby: 3, gold: 4, iron: 8 },
    goldCost: 500,
    discovered: false,
    discoverDepth: 100
  },
  nano_suit: {
    equipmentId: 'nano_suit',
    materials: { diamond: 5, emerald: 5, ruby: 5, gold: 10 },
    goldCost: 2000,
    discovered: false,
    discoverDepth: 200
  },
  turbo_engine: {
    equipmentId: 'turbo_engine',
    materials: { iron: 4, coal: 6, gold: 2 },
    goldCost: 200,
    discovered: false,
    discoverDepth: 20
  },
  hyper_engine: {
    equipmentId: 'hyper_engine',
    materials: { diamond: 4, emerald: 3, ruby: 3 },
    goldCost: 1500,
    discovered: false,
    discoverDepth: 180
  },
  energy_shield: {
    equipmentId: 'energy_shield',
    materials: { emerald: 4, gold: 3 },
    goldCost: 350,
    discovered: false,
    discoverDepth: 60
  },
  divine_shield: {
    equipmentId: 'divine_shield',
    materials: { diamond: 8, ruby: 6, gold: 15 },
    goldCost: 2500,
    discovered: false,
    discoverDepth: 250
  },
  miner_lamp: {
    equipmentId: 'miner_lamp',
    materials: { coal: 5, iron: 2 },
    goldCost: 80,
    discovered: true
  },
  sun_lamp: {
    equipmentId: 'sun_lamp',
    materials: { gold: 8, ruby: 2, emerald: 2 },
    goldCost: 600,
    discovered: false,
    discoverDepth: 120
  }
};

export const RECIPE_DISCOVERY_CHANCE = 0.015;
