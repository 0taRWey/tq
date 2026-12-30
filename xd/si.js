

export const MODULE_VERSION = '1.0.4';
export const BEGIN_BLOCK_MAGIC = 0xb01dface;
export const END_BLOCK_MAGIC = 0xdeadc0de;

export const TWO_HANDED_WEAPON_CLASSES = Object.freeze(
  new Set(['WeaponHunting_Bow', 'WeaponMagical_Staff'])
);

export const SINGLE_SLOT_ORDER = Object.freeze([
  'head',
  'amulet',
  'torso',
  'legs',
  'arms',
  'ring1',
  'ring2',
]);

export const BIO_STAT_ORDER = Object.freeze(['str', 'dex', 'int', 'life', 'mana']);

export const SLOT_ALLOWED_CLASSES = Object.freeze({
  head: Object.freeze(new Set(['ArmorProtective_Head'])),
  amulet: Object.freeze(new Set(['ArmorJewelry_Amulet'])),
  torso: Object.freeze(new Set(['ArmorProtective_UpperBody'])),
  legs: Object.freeze(new Set(['ArmorProtective_LowerBody'])),
  arms: Object.freeze(new Set(['ArmorProtective_Forearm', 'ArmorJewelry_Bracelet'])),
  ring1: Object.freeze(new Set(['ArmorJewelry_Ring'])),
  ring2: Object.freeze(new Set(['ArmorJewelry_Ring'])),
  main: Object.freeze(new Set([
    'WeaponMelee_Axe', 'WeaponHunting_Bow', 'WeaponMelee_Mace', 'WeaponHunting_Spear',
    'WeaponMagical_Staff', 'WeaponMelee_Sword', 'WeaponHunting_RangedOneHand',
  ])),
  off: Object.freeze(new Set([
    'WeaponArmor_Shield', 'WeaponMelee_Axe', 'WeaponMelee_Mace',
    'WeaponMelee_Sword', 'WeaponHunting_RangedOneHand',
  ])),
  art: Object.freeze(new Set(['ItemArtifact'])),
});

export const ITEM_CLASS_TO_RELIC_SW = Object.freeze({
  ArmorProtective_Head: 'helmet',
  ArmorJewelry_Amulet: 'amulet',
  ArmorProtective_UpperBody: 'bodyArmor',
  ArmorProtective_LowerBody: 'greaves',
  ArmorProtective_Forearm: 'armband',
  ArmorJewelry_Bracelet: 'bracelet',
  ArmorJewelry_Ring: 'ring',
  WeaponArmor_Shield: 'shield',
  WeaponMelee_Axe: 'axe',
  WeaponHunting_Bow: 'bow',
  WeaponMelee_Mace: 'mace',
  WeaponHunting_Spear: 'spear',
  WeaponMagical_Staff: 'staff',
  WeaponMelee_Sword: 'sword',
  WeaponHunting_RangedOneHand: 'rangedOneHand',
});

export const TINKERER_SUFFIX_PATH = 'xpack3/items/lootmagicalaffixes/suffix/default/rare_extrarelic_01.dbr';
export const TINKERER_SUFFIX_SUBSTR = 'extrarelic_01.dbr';

export const PRE_210_RENAMED_BOW_PREFIX_MAP = Object.freeze({
  'item/lootmagicalaffixes/prefix/default/rare_oa%currentlife_01.dbr': 'item/lootmagicalaffixes/prefix/default/rare_oa%currentlife_01_bow.dbr',
  'item/lootmagicalaffixes/prefix/default/rare_oa%currentlife_02.dbr': 'item/lootmagicalaffixes/prefix/default/rare_oa%currentlife_02_bow.dbr',
  'item/lootmagicalaffixes/prefix/default/rare_oa%dmg_06.dbr': 'item/lootmagicalaffixes/prefix/default/rare_oa%dmg_06_bow.dbr',
  'item/lootmagicalaffixes/prefix/default/rare_oa%dmg_07.dbr': 'item/lootmagicalaffixes/prefix/default/rare_oa%dmg_07_bow.dbr',
  'item/lootmagicalaffixes/prefix/default/rare_veteransweapon_01.dbr': 'item/lootmagicalaffixes/prefix/default/rare_veteransweapon_01_bow.dbr',
});

export function isPost210ItemPath(normPath) {
  if (!normPath) return false;
  const p = String(normPath).toLowerCase();
  return p.startsWith('xpack4/') || p.includes('hcdungeon/');
}

export const DB_EXTRA_AFFIX_PATHS = Object.freeze(new Set([
  "item/lootmagicalaffixes/animalrelics/bonuses/blank.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%cold_01.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%cold_02.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%cold_03.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%cold_04.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%fire_01.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%fire_02.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%fire_03.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%fire_04.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%lightning_01.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%lightning_02.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%lightning_03.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_+%lightning_04.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagecold_01.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagecold_02.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagecold_03.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagecold_04.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagecold_05.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagefire_01.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagefire_04.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagefire_05.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelife_01.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelife_02.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelife_03.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelightning_01.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelightning_02.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelightning_03.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelightning_04.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagelightning_05.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagepierce_04.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagepierce_05.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagepoison_01.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagepoison_03.dbr",
  "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagepoison_04.dbr", "item/lootmagicalaffixes/animalrelics/bonuses/offensive_damagepoison_05.dbr", "item/lootmagicalaffixes/broken/broken_armor_01.dbr",
  "item/lootmagicalaffixes/broken/broken_shields_01.dbr", "item/lootmagicalaffixes/broken/broken_weaponsclubs_01.dbr", "item/lootmagicalaffixes/broken/broken_weaponsmetal_01.dbr",
  "item/lootmagicalaffixes/broken/broken_weaponswood_01.dbr", "item/lootmagicalaffixes/prefix/default/defensive_resistbleed_01.dbr", "item/lootmagicalaffixes/prefix/default/defensive_resistbleed_02.dbr",
  "item/lootmagicalaffixes/prefix/default/defensive_resistbleed_03.dbr", "item/lootmagicalaffixes/prefix/default/defensive_resistbleed_04.dbr", "item/lootmagicalaffixes/prefix/default/rare_mammoth_01.dbr",
  "item/lootmagicalaffixes/prefix/default/rare_namegoeshere_01.dbr", "item/lootmagicalaffixes/relics/bonuses/blank.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_+%cold_01.dbr",
  "item/lootmagicalaffixes/relics/bonuses/offensive_+%damage_02.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_+%fire_01.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_+%fire_02.dbr",
  "item/lootmagicalaffixes/relics/bonuses/offensive_+%lightning_02.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_+%lightning_03.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_damagecold_03.dbr",
  "item/lootmagicalaffixes/relics/bonuses/offensive_damagelife_01.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_damagelife_02.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_damagelife_03.dbr",
  "item/lootmagicalaffixes/relics/bonuses/offensive_damagelightning_03.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_damagepierce_02.dbr", "item/lootmagicalaffixes/relics/bonuses/offensive_damagepierce_03.dbr",
  "item/lootmagicalaffixes/relics/bonuses/offensive_damagepoison_03.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_amunrasglory_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_protection.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_ankhofisis_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_anubiswrath_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_djedofosiris_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_setsbetrayal_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/01/01_udjatofhorus_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_amunrasglory_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_protection.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_ankhofisis_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_anubiswrath_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_djedofosiris_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_setsbetrayal_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/02/02_udjatofhorus_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_amunrasglory_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_protection.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_ankhofisis_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_anubiswrath_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_djedofosiris_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_setsbetrayal_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_attda.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_attint.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesegypt/03/03_udjatofhorus_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_archimedesmirror_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_artemisbowstring_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_protection.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_dionysuswineskin_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_protection.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_goldenfleece_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_hecatescrescent_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_heraclesmight_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_prometheusflame_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_valorofachilles_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/01/01_zeusthunderbolt_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_archimedesmirror_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_damagephysical.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_artemisbowstring_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_protection.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_dionysuswineskin_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_protection.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_goldenfleece_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_hecatescrescent_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_heraclesmight_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_damagephysical.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_prometheusflame_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_valorofachilles_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_damagephysical.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/02/02_zeusthunderbolt_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_archimedesmirror_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_artemisbowstring_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_dionysuswineskin_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_goldenfleece_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_hecatescrescent_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_heraclesmight_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_prometheusflame_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_attda.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_valorofachilles_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_attint.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesgreece/03/03_zeusthunderbolt_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_codeofhammurabi_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_domainofthedragonkings_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_guanyusgrace_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_jadeemperorserenity_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_equipreqsall.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_linezhasguile_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_monkeykingstrickery_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_shennongsdarkmedicine_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_damagephysical.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/01/01_yenlowangsbloodletting_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_codeofhammurabi_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_domainofthedragonkings_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_guanyusgrace_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_jadeemperorserenity_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_linezhasguile_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_monkeykingstrickery_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_damagephysical.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_shennongsdarkmedicine_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/02/02_yenlowangsbloodletting_leechmana.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_protection.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_resistcold.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_resistpierce.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_codeofhammurabi_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_damagephysical.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_domainofthedragonkings_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_guanyusgrace_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_regenenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_regenlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_resistfire.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_resistlightning.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_jadeemperorserenity_resistpoison.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_equipreqsall.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_protection.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_regenenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_regenlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_resistcold.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_resistfire.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_resistlightning.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_resistpierce.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_linezhasguile_resistpoison.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_attenergy.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_attoa.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_leechlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_monkeykingstrickery_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_attda.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_attdex.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_attint.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_attlife.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_attstr.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_damagephysical.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_shennongsdarkmedicine_leechmana.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_attda.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_attdex.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_attenergy.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_attint.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_attlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_attoa.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_attstr.dbr",
  "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_damagephysical.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_leechlife.dbr", "item/lootmagicalaffixes/relics/bonusesorient/03/03_yenlowangsbloodletting_leechmana.dbr",
  "sandbox/chris/loot/brokenprefix.dbr", "sandbox/chris/relicbonus1.dbr", "sandbox/chris/relicbonus2.dbr",
  "sandbox/chris/relicbonus3.dbr", "sandbox/chris/relicbonus4.dbr", "sandbox/shawn/offensive_damagefire_01.dbr",
  "xpack/item/lootmagicalaffixes/prefix/default/character_blank_01.dbr", "xpack/item/lootmagicalaffixes/prefix/default/rare_manamanaregen%manaregen_01.dbr", "xpack/item/lootmagicalaffixes/prefix/default/rare_manamanaregen%manaregen_02.dbr",
  "xpack/item/lootmagicalaffixes/prefix/rare_pierce%pierce_01.dbr", "xpack/item/lootmagicalaffixes/prefix/rare_pierce%pierce_02.dbr", "xpack/item/lootmagicalaffixes/prefix/rare_pierce%pierce_03.dbr",
  "xpack/item/lootmagicalaffixes/prefix/rare_pierce%pierce_04.dbr", "xpack/item/lootmagicalaffixes/prefix/rare_pierce%pierce_05.dbr", "xpack/item/lootmagicalaffixes/suffix/default/offensive_+%damage to beastmen_01.dbr",
  "xpack/item/lootmagicalaffixes/suffix/default/offensive_+%damage to beasts_01.dbr", "xpack/item/lootmagicalaffixes/suffix/default/offensive_+%damage to insectoids_01.dbr", "xpack/item/lootmagicalaffixes/suffix/default/rare_namegoeshere_01.dbr",
  "xpack2/item/lootmagicalaffixes/prefix/default/defensive_resistbleed_01.dbr", "xpack2/item/lootmagicalaffixes/prefix/default/defensive_resistbleed_02.dbr", "xpack2/item/lootmagicalaffixes/prefix/default/defensive_resistbleed_03.dbr",
  "xpack2/item/lootmagicalaffixes/prefix/default/defensive_resistbleed_04.dbr", "xpack2/item/lootmagicalaffixes/prefix/default/rare_giantprotectstrarmor_01.dbr", "xpack2/item/lootmagicalaffixes/prefix/default/rare_giantprotectstrarmor_02.dbr",
  "xpack2/item/lootmagicalaffixes/prefix/default/rare_giantprotectstrarmor_03.dbr", "xpack2/item/lootmagicalaffixes/prefix/default/rare_giantprotectstrarmor_04.dbr", "xpack2/item/lootmagicalaffixes/prefix/default/rare_manamanaregen%manaregen_01.dbr",
  "xpack2/item/lootmagicalaffixes/prefix/default/rare_manamanaregen%manaregen_02.dbr", "xpack2/item/lootmagicalaffixes/prefix/default/rare_reduceresistsx%life_01.dbr", "xpack2/item/lootmagicalaffixes/suffix/default/offensive_+%damage to beastmen_01.dbr",
  "xpack2/item/lootmagicalaffixes/suffix/default/offensive_+%damage to beasts&plants_01.dbr", "xpack2/item/lootmagicalaffixes/suffix/default/offensive_+%damage to constructions_01.dbr", "xpack2/item/lootmagicalaffixes/suffix/default/offensive_+%damage to divine_01.dbr",
  "xpack2/item/lootmagicalaffixes/suffix/default/offensive_+%damage to giants_01.dbr", "xpack2/item/lootmagicalaffixes/suffix/default/offensive_+%damage to insectoids_01.dbr", "xpack2/item/lootmagicalaffixes/suffix/default/rare_armorblock%daxspeed_01.dbr",
  "xpack2/item/lootmagicalaffixes/suffix/default/rare_speedoffensexdefense_01.dbr", "xpack3/items/lootmagicalaffixes/prefix/default/#rare_namegoeshere_01.dbr", "xpack3/items/lootmagicalaffixes/suffix/default/#rare_namegoeshere_01.dbr",
  "xpack4/item/lootmagicalaffixes/artifacts/anubis_1.dbr", "xpack4/item/lootmagicalaffixes/artifacts/anubis_2.dbr", "xpack4/item/lootmagicalaffixes/artifacts/anubis_3.dbr",
  "xpack4/item/lootmagicalaffixes/artifacts/anubis_4.dbr", "xpack4/item/lootmagicalaffixes/artifacts/anubis_5.dbr", "xpack4/item/lootmagicalaffixes/artifacts/anubis_6.dbr",
  "xpack4/item/lootmagicalaffixes/artifacts/anubis_7.dbr", "xpack4/item/lootmagicalaffixes/broken/broken_armor_01.dbr", "xpack4/item/lootmagicalaffixes/broken/broken_shields_01.dbr",
  "xpack4/item/lootmagicalaffixes/broken/broken_weaponsclubs_01.dbr", "xpack4/item/lootmagicalaffixes/broken/broken_weaponsmetal_01.dbr", "xpack4/item/lootmagicalaffixes/broken/broken_weaponswood_01.dbr",
]));

export const GENUINE_POINT_CAPS = Object.freeze({
  maxLevel: 85,
  attrPerLevel: 2,
  skillPerLevel: 3,
  questTotals: Object.freeze({
    normal: Object.freeze({ attr: 6, skill: 10, attrAct1to4: 6, skillAct1to4: 7, skillAct5: 3 }),
    epic: Object.freeze({ attr: 6, skill: 10, attrAct1to4: 6, skillAct1to4: 7, skillAct5: 3 }),
    legendary: Object.freeze({ attr: 6, skill: 12, attrAct1to4: 6, skillAct1to4: 7, skillAct5: 3, skillAct6: 2 }),
    allThree: Object.freeze({ attr: 18, skill: 32 }),
  }),
  platforms: Object.freeze({
    pc: Object.freeze({
      normal_1: Object.freeze({
        startLevel: 1, boostAttr: 0, boostSkill: 0, maxQuestAttr: 18, maxQuestSkill: 32,
        maxTotalAttrAt85: 186, maxTotalSkillAt85: 284, initialStatus: 'verified', repeatStatus: 'verified',
      }),
      boost_x2_40: Object.freeze({
        startLevel: 40, boostAttr: 6, boostSkill: 7, maxQuestAttr: 18, maxQuestSkill: 32,
        maxTotalAttrAt85: 192, maxTotalSkillAt85: 291, initialStatus: 'verified', repeatStatus: 'verified',
      }),
      boost_x4_70: Object.freeze({
        startLevel: 70, boostAttr: 18, boostSkill: 14, maxQuestAttr: 6, maxQuestSkill: 12,
        maxTotalAttrAt85: 192, maxTotalSkillAt85: 278, initialStatus: 'verified', repeatStatus: 'verified',
      }),
    }),
    android: Object.freeze({
      normal_1: Object.freeze({
        startLevel: 1, boostAttr: 0, boostSkill: 0, maxQuestAttr: 18, maxQuestSkill: 32,
        maxTotalAttrAt85: 186, maxTotalSkillAt85: 284, initialStatus: 'verified', repeatStatus: 'verified',
      }),
      boost_x2_40: Object.freeze({
        startLevel: 40, boostAttr: 6, boostSkill: 7, maxQuestAttr: 18, maxQuestSkill: 32,
        maxTotalAttrAt85: 192, maxTotalSkillAt85: 291, initialStatus: 'verified', repeatStatus: 'verified',
      }),
      boost_x4_70: Object.freeze({
        startLevel: 70, boostAttr: 18, boostSkill: 14, maxQuestAttr: 6, maxQuestSkill: 12,
        maxTotalAttrAt85: 192, maxTotalSkillAt85: 278, initialStatus: 'verified', repeatStatus: 'verified',
      }),
    }),
    ios: Object.freeze({
      normal_1: Object.freeze({
        startLevel: 1, boostAttr: 0, boostSkill: 0, maxQuestAttr: 18, maxQuestSkill: 32,
        maxTotalAttrAt85: 186, maxTotalSkillAt85: 284, initialStatus: 'verified', repeatStatus: 'verified',
      }),
      boost_x2_40: Object.freeze({
        startLevel: 40, boostAttr: 6, boostSkill: 7, maxQuestAttr: 18, maxQuestSkill: 32,
        maxTotalAttrAt85: 192, maxTotalSkillAt85: 291, initialStatus: 'verified', repeatStatus: 'predicted',
      }),
      boost_x4_70: Object.freeze({
        startLevel: 70, boostAttr: 18, boostSkill: 14, maxQuestAttr: 6, maxQuestSkill: 12,
        maxTotalAttrAt85: 192, maxTotalSkillAt85: 278, initialStatus: 'verified', repeatStatus: 'predicted',
      }),
    }),
  }),
});

export const HERO40_INJECTED_PASSIVES = Object.freeze([
  'quests/rewards/jg10 - chirons reward normal.dbr',
  'quests/rewards/jg14 - poison resistance reward normal.dbr',
  'xpack/quests/rewards/xsq05 - strdexintbuff_normal.dbr',
  'xpack/quests/rewards/xsq13 - strdexintbuff_normal.dbr',
  'xpack/quests/rewards/xsq27 - totaldmgbuff_normal.dbr',
  'quests/rewards/le_petscaling_normal.dbr',
]);

export const CORINTH_PORTAL_UID = 'ab81dea1-9a8047dc-bdd89610-89c08033';

export const QUEST_POINT_RULES = Object.freeze([

  {
    id: 'Q1',
    qst: 'base/quest 2 - seek help from leonidas.qst',
    kind: 's',
    points: 1,
    diffs: [0, 1, 2],
    primarySource: 'questTokenMyw',
    titleTags: [],
    triggers: [],
    tokens: ['LeonidasKnown'],
  },
  {
    id: 'Q2',
    qst: 'base/quest 10 - stop the telkine in egypt.qst',
    kind: 's',
    points: 2,
    diffs: [0, 1, 2],
    primarySource: 'questTokenMyw',
    titleTags: [],
    triggers: [],
    tokens: ['Q10_RewardGiven'],
  },
  {
    id: 'Q3',
    qst: 'base/egypt journal - beast of legend.qst',
    kind: 's',
    points: 2,
    diffs: [0, 1, 2],
    primarySource: 'questMyw',
    titleTags: ['tagRumorEg2Title'],
    triggers: [{ questMd5: 'c52bcbbe9741d59fbf29eae106ac77ab', stepIdx: 2, triggerIdx: 0 }],
    tokens: [],
  },
  {
    id: 'Q4',
    qst: 'xpack/xsq14_dustofthetitans.qst',
    kind: 's',
    points: 2,
    diffs: [0, 1, 2],
    primarySource: 'questMyw',
    titleTags: ['xtagxSQ14_Title'],

    triggers: [],
    tokens: [],
  },
  {
    id: 'Q5',
    qst: 'xpack2/x2sq12_trappednixie.qst',
    kind: 's',
    points: 1,
    diffs: [0, 1, 2],
    primarySource: 'questTokenMyw',
    titleTags: ['x2tagx2SQ12_Title'],
    triggers: [],
    tokens: ['SQ12Completed'],
  },
  {
    id: 'Q6',
    qst: 'xpack2/x2sq21_tablets.qst',
    kind: 's',
    points: 2,
    diffs: [0, 1, 2],
    primarySource: 'questTokenMyw',
    titleTags: ['x2tagx2sq21_Title'],
    triggers: [],

    tokens: ['SQ21Completed'],
  },
  {
    id: 'Q7',
    qst: 'xpack4/x4_sq_201_emperors_yao_bell.qst',
    kind: 's',
    points: 2,
    diffs: [2],
    primarySource: 'questMyw',
    titleTags: ['x4tagSq201_Title'],

    triggers: [{ questMd5: '2a222e044e3c4445c254d8f8c7fdc188', stepIdx: 7, triggerIdx: 0 }],
    tokens: ['x4SQ201_QuestCompleted', 'x4_GDS_SQ_201_Completed'],
  },

  {
    id: 'Q10',
    qst: 'base/greece journal - the good centaur.qst',
    kind: 'a',
    points: 2,
    diffs: [0, 1, 2],
    primarySource: 'questMyw',
    titleTags: ['tagRumorGr9Title'],
    triggers: [],
    tokens: [],
  },
  {
    id: 'Q8',
    qst: 'base/quest 9 - get the gems.qst',
    kind: 'a',
    points: 2,
    diffs: [0, 1, 2],
    primarySource: 'questMyw',
    titleTags: [],

    triggers: [{ questMd5: '2a67feb4da58d371c771abb5f3ce5c67', stepIdx: 7, triggerIdx: 0 }],
    tokens: ['Q09_CeremonyDone'],
  },
  {
    id: 'Q9',
    qst: 'base/orient journal - mausoleum.qst',
    kind: 'a',
    points: 2,
    diffs: [0, 1, 2],
    primarySource: 'questTokenMyw',

    titleTags: [],

    triggers: [
      { questMd5: '5e23e0ac2e2f86b5538833e127b1d17e', stepIdx: 3, triggerIdx: 0 },
      { questMd5: '3aa5e065affb1e8d75ce6673e5e5bda8', stepIdx: 6, triggerIdx: 0 },
    ],
    tokens: ['JO12 - EmperorRewardGiven'],
  },
]);

export function evaluateQuestPointRule(rule, {
  parsedQuest = null,
  parsedTokens = null,
  questMywStatus = 'missing',
  questTokenMywStatus = 'missing',
}) {
  const checksQuest = (rule.titleTags && rule.titleTags.length > 0) || (rule.triggers && rule.triggers.length > 0);
  const checksToken = rule.tokens && rule.tokens.length > 0;
  let matchedBy = null;

  const tryToken = () => {
    if (!parsedTokens || !checksToken) return null;
    const hit = rule.tokens.find((tok) => parsedTokens.tokenSet.has(tok.toLowerCase()));
    return hit ? `QuestToken.myw:token=${hit}` : null;
  };
  const tryQuest = () => {
    if (!parsedQuest || !checksQuest) return null;
    if (rule.triggers && rule.triggers.length > 0 && Array.isArray(parsedQuest.triggers)) {
      for (const tr of rule.triggers) {
        const md5Lower = tr.questMd5.toLowerCase();
        const hit = parsedQuest.triggers.some(
          (t) => t.questMd5 && t.questMd5.toLowerCase() === md5Lower
            && t.stepIdx === tr.stepIdx
            && t.triggerIdx === tr.triggerIdx
        );
        if (hit) return `Quest.myw:trigger=${md5Lower}:${tr.stepIdx}/${tr.triggerIdx}`;
      }
    }
    if (rule.titleTags && rule.titleTags.length > 0 && parsedQuest.titleTagSet) {
      const hit = rule.titleTags.find((tag) => parsedQuest.titleTagSet.has(tag.toLowerCase()));
      if (hit) return `Quest.myw:titleTag=${hit}`;
    }
    return null;
  };

  if (rule.primarySource === 'questTokenMyw') {
    matchedBy = tryToken() || tryQuest();
  } else {
    matchedBy = tryQuest() || tryToken();
  }

  let status;
  if (matchedBy) {
    status = 'claimed';
  } else {
    const primaryStatus = rule.primarySource === 'questTokenMyw' ? questTokenMywStatus : questMywStatus;
    const secondaryStatus = rule.primarySource === 'questTokenMyw'
      ? (checksQuest ? questMywStatus : 'not_required')
      : (checksToken ? questTokenMywStatus : 'not_required');
    if (primaryStatus === 'ok') {
      status = 'not_claimed';
    } else if (primaryStatus === 'error' || secondaryStatus === 'error') {
      status = 'error';
    } else {
      status = 'unknown';
    }
  }

  return {
    status,
    matchedBy,
    sourcesChecked: {
      questMyw: checksQuest ? questMywStatus : 'not_required',
      questTokenMyw: checksToken ? questTokenMywStatus : 'not_required',
    },
  };
}

export const MIMER_WISDOM_TOKEN = 'Q7MimerInterrogated';
export const MIMER_WISDOM_QUEST_MD5 = '0dac5585fe7cc980fc49aaceec3e453c';
export const MIMER_WISDOM_RULES = Object.freeze([
  {
    difficulty: 0,
    difficultyName: 'normal',
    path: 'xpack2/quests/rewards/skills/x2q07_mimerwisdom_n.dbr',
    autoGrantMinCompletedDiff: 1,
  },
  {
    difficulty: 1,
    difficultyName: 'epic',
    path: 'xpack2/quests/rewards/skills/x2q07_mimerwisdom_e.dbr',
    autoGrantMinCompletedDiff: 2,
  },
  {
    difficulty: 2,
    difficultyName: 'legendary',
    path: 'xpack2/quests/rewards/skills/x2q07_mimerwisdom_l.dbr',
    autoGrantMinCompletedDiff: null,
  },
]);
const MIMER_WISDOM_PATH_SET = new Set(MIMER_WISDOM_RULES.map((r) => r.path));

export function evaluateMimerWisdom({
  platformHint = 'pc',
  maxUnlockedDifficulty = null,
  boostedCharacterForX4 = 0,
  hasRagnarok = true,
  parsedByDiff = null,
  byDifficulty = null,
  lookup = null,
} = {}) {
  const isMobile = platformHint === 'mobile';
  const ragnarokEnabled = hasRagnarok !== false;
  const effCompletedDiff = boostedCharacterForX4 === 1
    ? Math.max(maxUnlockedDifficulty ?? 0, 2)
    : (maxUnlockedDifficulty ?? 0);
  const tokenLower = MIMER_WISDOM_TOKEN.toLowerCase();

  const items = [];
  const summary = { claimed: 0, notClaimed: 0, unknown: 0, error: 0, notApplicablePc: 0 };

  for (const rule of MIMER_WISDOM_RULES) {
    const qrIndex = lookup && lookup.qrByPath && lookup.qrByPath.has(rule.path)
      ? lookup.qrByPath.get(rule.path)
      : null;

    if (!isMobile) {
      summary.notApplicablePc++;
      items.push({
        difficulty: rule.difficulty,
        difficultyName: rule.difficultyName,
        qrIndex,
        path: rule.path,
        status: 'not_applicable_pc',
        matchedBy: null,
        needsManualConfirm: false,
        sourcesChecked: {
          questTokenMyw: 'not_required',
          questMyw: 'not_required',
          loadGameAutoGrant: 'not_applicable_pc',
        },
      });
      continue;
    }

    const dName = rule.difficultyName;
    const parsedDiff = parsedByDiff && parsedByDiff[dName] ? parsedByDiff[dName] : {};
    const diffStatus = byDifficulty && byDifficulty[dName] ? byDifficulty[dName] : null;
    const tokStatus = diffStatus?.questTokenMyw?.status ?? 'missing';
    const qstStatus = diffStatus?.questMyw?.status ?? 'missing';

    let tokenMatch = null;
    if (parsedDiff.parsedTokens && parsedDiff.parsedTokens.tokenSet && parsedDiff.parsedTokens.tokenSet.has(tokenLower)) {
      tokenMatch = `QuestToken.myw:token=${MIMER_WISDOM_TOKEN}`;
    }

    let triggerMatch = null;
    if (parsedDiff.parsedQuest && Array.isArray(parsedDiff.parsedQuest.triggers)) {
      const hit = parsedDiff.parsedQuest.triggers.some(
        (t) => t.questMd5 && t.questMd5.toLowerCase() === MIMER_WISDOM_QUEST_MD5
          && t.stepIdx === 1
          && t.triggerIdx === 0
      );
      if (hit) {
        triggerMatch = `Quest.myw:trigger=${MIMER_WISDOM_QUEST_MD5}:1/0`;
      }
    }

    let autoGrantMatch = null;
    let autoGrantState = 'not_applicable';
    if (rule.autoGrantMinCompletedDiff !== null) {
      if (!ragnarokEnabled) {
        autoGrantState = 'disabled_no_ragnarok';
      } else if (effCompletedDiff >= rule.autoGrantMinCompletedDiff) {
        autoGrantMatch = boostedCharacterForX4 === 1
          ? 'Game::LoadGame:boostedCharacterForX4=1'
          : `Game::LoadGame:maxUnlockedDifficulty>=${rule.autoGrantMinCompletedDiff}`;
        autoGrantState = 'triggered';
      } else {
        autoGrantState = 'not_met';
      }
    }

    const matchedBy = tokenMatch || triggerMatch || autoGrantMatch || null;
    let status;
    if (matchedBy) {
      status = 'claimed';
      summary.claimed++;
    } else if (tokStatus === 'ok') {
      status = 'not_claimed';
      summary.notClaimed++;
    } else if (tokStatus === 'error' || qstStatus === 'error') {
      status = 'error';
      summary.error++;
    } else {
      status = 'unknown';
      summary.unknown++;
    }

    const needsManualConfirm = rule.difficulty === 2 && (status === 'unknown' || status === 'error');
    items.push({
      difficulty: rule.difficulty,
      difficultyName: dName,
      qrIndex,
      path: rule.path,
      status,
      matchedBy,
      needsManualConfirm,
      sourcesChecked: {
        questTokenMyw: tokStatus,
        questMyw: qstStatus,
        loadGameAutoGrant: autoGrantState,
      },
    });
  }

  const legendaryNeedsManualConfirm = items.some((it) => it.difficulty === 2 && it.needsManualConfirm);
  const hint = legendaryNeedsManualConfirm
    ? '手机版传奇难度的「米梅尔的智慧（+10 智力）」不记在 Player.chr 里；没有读到 Legendary/QuestToken.myw 时显示「不知道」；如已在传奇难度完成该任务，请在导入后手动补勾。'
    : null;

  return {
    platform: isMobile ? 'mobile' : 'pc',
    hasRagnarok: ragnarokEnabled,
    items,
    summary,
    legendaryNeedsManualConfirm,
    hint,
  };
}

export function normalizeRecordPath(raw) {
  if (typeof raw !== 'string') return '';
  return raw
    .trim()
    .replace(/\\/g, '/')
    .toLowerCase()
    .replace(/^\/+/, '')
    .replace(/^records\//, '');
}

function normalizeCharacterName(name) {
  if (typeof name !== 'string') return '';
  return name.trim().replace(/^_+/, '').toLowerCase();
}

function toUint8Array(input) {
  if (input instanceof Uint8Array) return input;
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (ArrayBuffer.isView(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  }
  throw new TypeError('Expected Uint8Array or ArrayBuffer');
}

export function unpackSiteData(D) {
  if (!D || !D.__pk) return D;
  const P = D.__pk;
  const F = Object.keys(P.f || {});
  for (const it of D.items || []) {
    for (const f of F) {
      if (f in it && typeof it[f] === 'number') it[f] = P.f[f][it[f]];
    }
    if (Array.isArray(it.p)) it.p = P.pd[it.p[0]] + it.p[1];
  }
  delete D.__pk;
  return D;
}

export function buildSiteLookup(D) {
  unpackSiteData(D);
  const items = new Map();
  (D.items || []).forEach((it, idx) => {
    if (it && it.p) items.set(normalizeRecordPath(it.p), idx);
  });

  const affixes = new Map();
  (D.affixes || []).forEach((af, idx) => {
    if (af && af.p) affixes.set(normalizeRecordPath(af.p), idx);
  });

  const relics = new Map();
  (D.relics || []).forEach((rl, idx) => {
    if (rl && rl.p) relics.set(normalizeRecordPath(rl.p), idx);
  });

  const masteries = new Map();
  const skills = new Map();
  const hiddenMasterySkills = new Map();
  const sim = D.sim || {};
  (sim.mast || []).forEach((M, mi) => {
    if (M && M.p) masteries.set(normalizeRecordPath(M.p), mi);
    const hasUiMap = !!(M && M.ui && M.ui.b && typeof M.ui.b === 'object');
    (M.sk || []).forEach((S, si) => {
      if (!S || !S.p) return;
      const norm = normalizeRecordPath(S.p);

      if (hasUiMap && !Object.prototype.hasOwnProperty.call(M.ui.b, String(si))) {
        hiddenMasterySkills.set(norm, { mi, si, name: S.n || '' });
      } else {
        skills.set(norm, { mi, si });
      }
    });
  });

  const qrByPath = new Map();
  const qrByQuestKey = new Map();
  (sim.qr || []).forEach((q, qi) => {
    if (!q || !q.p) return;
    if (q.p.startsWith('quest:')) {
      qrByQuestKey.set(q.p.toLowerCase(), qi);
    } else {
      qrByPath.set(normalizeRecordPath(q.p), qi);
    }
  });

  return { D, items, affixes, relics, masteries, skills, hiddenMasterySkills, qrByPath, qrByQuestKey };
}

const ASCII_DECODER = typeof TextDecoder !== 'undefined' ? new TextDecoder('latin1') : null;
const UTF16_DECODER = typeof TextDecoder !== 'undefined' ? new TextDecoder('utf-16le') : null;

function decodeLatin1(bytes, start, len) {
  if (len <= 0) return '';
  if (ASCII_DECODER) return ASCII_DECODER.decode(bytes.subarray(start, start + len));
  let s = '';
  for (let i = 0; i < len; i++) s += String.fromCharCode(bytes[start + i]);
  return s;
}

function decodeUtf16Le(bytes, start, charCount) {
  if (charCount <= 0) return '';
  const slice = bytes.subarray(start, start + charCount * 2);
  if (UTF16_DECODER) return UTF16_DECODER.decode(slice);
  let s = '';
  const dv = new DataView(slice.buffer, slice.byteOffset, slice.byteLength);
  for (let i = 0; i < charCount; i++) s += String.fromCharCode(dv.getUint16(i * 2, true));
  return s;
}

function decodeUtf32Le(bytes, start, charCount) {
  if (charCount <= 0) return '';
  const dv = new DataView(bytes.buffer, bytes.byteOffset + start, charCount * 4);
  let s = '';
  for (let i = 0; i < charCount; i++) {
    const cp = dv.getUint32(i * 4, true);
    if (cp <= 0x10ffff) s += String.fromCodePoint(cp);
  }
  return s;
}

class BinaryCursor {
  constructor(bytes) {
    this.bytes = toUint8Array(bytes);
    this.view = new DataView(this.bytes.buffer, this.bytes.byteOffset, this.bytes.byteLength);
    this.pos = 0;
    this.len = this.bytes.byteLength;
    this.wcharBytes = null;
  }

  remaining() {
    return this.len - this.pos;
  }

  ensure(n, ctx = '') {
    if (n < 0 || this.pos + n > this.len) {
      throw new RangeError(
        `Unexpected EOF at offset ${this.pos} (need ${n} bytes${ctx ? ' for ' + ctx : ''}, remaining ${this.remaining()})`
      );
    }
  }

  readU32() {
    this.ensure(4, 'uint32');
    const v = this.view.getUint32(this.pos, true);
    this.pos += 4;
    return v;
  }

  readI32() {
    this.ensure(4, 'int32');
    const v = this.view.getInt32(this.pos, true);
    this.pos += 4;
    return v;
  }

  readF32() {
    this.ensure(4, 'float32');
    const v = this.view.getFloat32(this.pos, true);
    this.pos += 4;
    return v;
  }

  readBytes(n) {
    this.ensure(n, 'bytes');
    const out = this.bytes.subarray(this.pos, this.pos + n);
    this.pos += n;
    return out;
  }

  readString(maxLen = 65536) {
    const n = this.readU32();
    if (n > maxLen) {
      throw new RangeError(`String length ${n} exceeds limit ${maxLen} at offset ${this.pos - 4}`);
    }
    this.ensure(n, 'string');
    const s = decodeLatin1(this.bytes, this.pos, n);
    this.pos += n;
    return s;
  }

  looksLikeKeyAt(at) {
    if (at === this.len) return true;
    if (at + 5 > this.len) return false;
    const n = this.view.getUint32(at, true);
    if (n < 2 || n > 64 || at + 4 + n > this.len) return false;
    for (let i = 0; i < n; i++) {
      const c = this.bytes[at + 4 + i];
      const ok =
        (c >= 65 && c <= 90) ||
        (c >= 97 && c <= 122) ||
        (c >= 48 && c <= 57) ||
        c === 95 ||
        c === 46 ||
        c === 91 ||
        c === 93;
      if (!ok) return false;
    }
    return true;
  }

  peekKey() {
    if (this.pos + 4 > this.len) return null;
    const n = this.view.getUint32(this.pos, true);
    if (n < 1 || n > 128 || this.pos + 4 + n > this.len) return null;
    for (let i = 0; i < n; i++) {
      const c = this.bytes[this.pos + 4 + i];
      if (c < 32 || c > 126) return null;
    }
    return decodeLatin1(this.bytes, this.pos + 4, n);
  }

  readWString(maxChars = 4096) {
    const count = this.readU32();
    if (count > maxChars) {
      throw new RangeError(`WString char count ${count} exceeds limit ${maxChars} at offset ${this.pos - 4}`);
    }
    if (count === 0) return '';

    let width = this.wcharBytes;
    if (!width) {
      const after2 = this.pos + count * 2;
      const after4 = this.pos + count * 4;
      const ok2 = after2 <= this.len && this.looksLikeKeyAt(after2);
      const ok4 = after4 <= this.len && this.looksLikeKeyAt(after4);
      if (ok4 && !ok2) {
        width = 4;
      } else if (ok2 && !ok4) {
        width = 2;
      } else if (ok4 && ok2) {

        let allHighZero = true;
        for (let i = 0; i < count; i++) {
          if (this.view.getUint16(this.pos + i * 4 + 2, true) !== 0) {
            allHighZero = false;
            break;
          }
        }
        width = allHighZero ? 4 : 2;
      } else {
        width = after2 <= this.len ? 2 : 4;
      }
      this.wcharBytes = width;
    }

    this.ensure(count * width, `wstring(${width}B)`);
    const s = width === 4
      ? decodeUtf32Le(this.bytes, this.pos, count)
      : decodeUtf16Le(this.bytes, this.pos, count);
    this.pos += count * width;
    return s;
  }
}

function findKeyBytes(bytes, key, fromPos = 0) {
  const klen = key.length;
  const pat = new Uint8Array(4 + klen);
  new DataView(pat.buffer).setUint32(0, klen, true);
  for (let i = 0; i < klen; i++) pat[4 + i] = key.charCodeAt(i);
  outer: for (let i = fromPos; i <= bytes.length - pat.length; i++) {
    for (let j = 0; j < pat.length; j++) {
      if (bytes[i + j] !== pat[j]) continue outer;
    }
    return i;
  }
  return -1;
}

function readBeginBlock(cur) {
  const startPos = cur.pos;
  const k = cur.readString(64);
  if (k !== 'begin_block') {
    throw new Error(`Expected "begin_block" at offset ${startPos}, got "${k}"`);
  }
  return cur.readU32();
}

function readEndBlock(cur) {
  const startPos = cur.pos;
  const k = cur.readString(64);
  if (k !== 'end_block') {
    throw new Error(`Expected "end_block" at offset ${startPos}, got "${k}"`);
  }
  return cur.readU32();
}

function readExpectedKey(cur, expectedKey) {
  const startPos = cur.pos;
  const k = cur.readString(64);
  if (k !== expectedKey) {
    throw new Error(`Expected key "${expectedKey}" at offset ${startPos}, got "${k}"`);
  }
  return k;
}

function readItemReplicaInfo(cur) {
  readBeginBlock(cur);
  const item = {
    baseName: '',
    prefixName: '',
    suffixName: '',
    relicName: '',
    relicBonus: '',
    seed: 0,
    var1: 0,
    relicName2: '',
    relicBonus2: '',
    var2: 0,
  };
  while (cur.remaining() > 0) {
    const pk = cur.peekKey();
    if (pk === 'end_block') {
      readEndBlock(cur);
      return item;
    }
    const k = cur.readString(64);
    switch (k) {
      case 'baseName':
      case 'prefixName':
      case 'suffixName':
      case 'relicName':
      case 'relicBonus':
      case 'relicName2':
      case 'relicBonus2':
        item[k] = cur.readString(1024);
        break;
      case 'seed':
      case 'var1':
      case 'var2':
        item[k] = cur.readU32();
        break;
      default:
        throw new Error(`Unexpected key "${k}" inside ItemReplicaInfo at offset ${cur.pos}`);
    }
  }
  throw new Error('Unterminated ItemReplicaInfo block');
}

function readEquipmentSlot(cur) {
  const item = readItemReplicaInfo(cur);
  let itemAttached = 0;
  if (cur.peekKey() === 'itemAttached') {
    cur.readString(64);
    itemAttached = cur.readU32();
  }
  return { ...item, itemAttached };
}

function readEquipmentHand(cur) {
  readBeginBlock(cur);
  let alternate = 0;
  if (cur.peekKey() === 'alternate') {
    cur.readString(64);
    alternate = cur.readU32();
  }
  const main = readEquipmentSlot(cur);
  const off = readEquipmentSlot(cur);
  readEndBlock(cur);
  return { alternate, main, off };
}

function classifyMissingAffix(normPath) {
  if (/(^|\/)broken\//i.test(normPath) || /broken_/i.test(normPath)) {
    return 'broken_affix_not_in_site';
  }
  if (DB_EXTRA_AFFIX_PATHS.has(normPath)) {
    return 'genuine_affix_not_in_site';
  }
  return 'non_affix_or_unknown';
}

export function evaluateEquipmentAuthenticity({ slotKey, it, p, s, r, ab, rawItem, missingAffixes, lookup }) {
  const moddedReasons = [];
  const notInSiteReasons = [];
  const unverifiedReasons = [];

  const canonicalSlot = slotKey === 'alt_main' ? 'main' : slotKey === 'alt_off' ? 'off' : slotKey;
  const allowedClasses = SLOT_ALLOWED_CLASSES[canonicalSlot];
  if (allowedClasses && it.c && !allowedClasses.has(it.c)) {

    if (!(canonicalSlot === 'off' && TWO_HANDED_WEAPON_CLASSES.has(it.c))) {
      moddedReasons.push(`slot_mismatch:${it.c}->${canonicalSlot}`);
    }
  }

  for (const ma of missingAffixes || []) {
    if (ma.role === 'relic1' || ma.role === 'relic2') {
      moddedReasons.push(`unknown_relic:${ma.role}`);
    } else if (ma.category === 'broken_affix_not_in_site' || ma.category === 'genuine_affix_not_in_site') {
      notInSiteReasons.push(`${ma.role}_in_db_not_in_site`);
    } else {
      moddedReasons.push(`non_affix_record:${ma.role}`);
    }
  }

  const isArt = it.c === 'ItemArtifact';
  const hasPrefix = p >= 0;
  const hasSuffix = s >= 0;
  const rawHasPrefix = Boolean(rawItem && rawItem.prefixName) || hasPrefix;
  const rawHasSuffix = Boolean(rawItem && rawItem.suffixName) || hasSuffix;
  const cxIds = Array.isArray(it.cx) ? it.cx : [];
  const duIds = Array.isArray(it.du) ? it.du : [];
  const xbList = Array.isArray(it.xb) ? it.xb : [];
  const ctxArr = (lookup.D && lookup.D.ctx) || [];
  const itemPath = normalizeRecordPath(it.p || (rawItem && rawItem.baseName) || '');
  const post210Item = isPost210ItemPath(itemPath);

  if (isArt) {
    if (rawHasPrefix || rawHasSuffix) {
      moddedReasons.push('affix_on_artifact');
    }
  } else if (hasPrefix || hasSuffix) {

    const xbExactMatch = rawHasPrefix === hasPrefix && rawHasSuffix === hasSuffix
      && xbList.some((x) => x[0] === p && x[1] === s);
    if (!xbExactMatch) {
      if (cxIds.length === 0 && duIds.length === 0 && xbList.length === 0) {
        moddedReasons.push('affix_on_non_affixable_item');
      } else {
        const isDurinOnly = duIds.length > 0 && cxIds.length === 0 && xbList.length === 0;
        if (isDurinOnly && rawHasPrefix !== rawHasSuffix) {

          moddedReasons.push('durin_single_affix');
        }

        let pre210TwinIdx = -1;
        if (hasPrefix && !post210Item) {
          const rawPPath = (rawItem && rawItem.prefixName)
            ? normalizeRecordPath(rawItem.prefixName)
            : normalizeRecordPath((lookup.D && lookup.D.affixes && lookup.D.affixes[p] && lookup.D.affixes[p].p) || '');
          const twinPath = PRE_210_RENAMED_BOW_PREFIX_MAP[rawPPath];
          if (twinPath && lookup.affixes && lookup.affixes.has(twinPath)) {
            pre210TwinIdx = lookup.affixes.get(twinPath);
          }
        }

        let pOk = !hasPrefix;
        let sOk = !hasSuffix;
        let lootComboOk = !(hasPrefix && hasSuffix);
        let durinComboOk = !(hasPrefix && hasSuffix);
        let durinSameDiffZeroSeed = false;

        for (const cid of cxIds) {
          const C = ctxArr[cid];
          if (!C) continue;
          const pi = hasPrefix ? (C.p || []).findIndex(([a]) => a === p) : -1;
          const si = hasSuffix ? (C.s || []).findIndex(([a]) => a === s) : -1;
          if (pi >= 0) pOk = true;
          if (si >= 0) sOk = true;
          if (hasPrefix && hasSuffix && pi >= 0 && si >= 0) {
            lootComboOk = true;
          }
        }

        for (const x of xbList) {
          if (hasPrefix && x[0] === p) pOk = true;
          if (hasSuffix && x[1] === s) sOk = true;
        }

        for (const cid of duIds) {
          const C = ctxArr[cid];
          if (!C) continue;
          const pi = hasPrefix ? (C.p || []).findIndex(([a]) => a === p) : -1;
          const si = hasSuffix ? (C.s || []).findIndex(([a]) => a === s) : -1;
          if (pi >= 0) pOk = true;
          if (si >= 0) sOk = true;
          if (hasPrefix && hasSuffix && pi >= 0 && si >= 0) {
            if (!C.ok || C.ok[pi * C.s.length + si] === '1') {
              durinComboOk = true;
            } else {
              durinSameDiffZeroSeed = true;
            }
          }
        }

        let usedPre210Twin = false;
        if (!pOk && pre210TwinIdx >= 0) {
          for (const cid of [...cxIds, ...duIds]) {
            const C = ctxArr[cid];
            if (!C) continue;
            const piTwin = (C.p || []).findIndex(([a]) => a === pre210TwinIdx);
            if (piTwin >= 0) {
              usedPre210Twin = true;
              pOk = true;
              if (hasSuffix) {
                const si = (C.s || []).findIndex(([a]) => a === s);
                if (si >= 0) {
                  if (duIds.includes(cid)) {
                    durinComboOk = true;
                  } else {
                    lootComboOk = true;
                  }
                }
              }
            }
          }
          if (usedPre210Twin) {
            unverifiedReasons.push('pre_210_renamed_prefix');
          }
        }

        const comboOk = (cxIds.length > 0 && lootComboOk) || (duIds.length > 0 && durinComboOk) || !(hasPrefix && hasSuffix);

        if (!pOk) moddedReasons.push('prefix_not_in_item_pool');
        if (!sOk) moddedReasons.push('suffix_not_in_item_pool');
        if (hasPrefix && hasSuffix && pOk && sOk && !comboOk) {
          if (isDurinOnly) {
            if (durinSameDiffZeroSeed) {
              if (post210Item) {
                moddedReasons.push('durin_zero_seed_post210');
              } else {
                unverifiedReasons.push('durin_zero_seed_pre210');
              }
            } else {
              moddedReasons.push('durin_cross_difficulty_combo');
            }
          } else {
            moddedReasons.push('affix_combo_not_allowed');
          }
        }
      }
    }
  }

  const isUniqueOrQuest = it.q === 'Epic' || it.q === 'Legendary' || it.q === 'Quest';
  if (isArt) {
    if (rawItem && (rawItem.relicName || rawItem.relicName2)) {
      moddedReasons.push('relic_on_artifact');
    }
    if (ab >= 0 && Array.isArray(it.bo) && it.bo.length > 0) {
      const abAllowed = it.bo.some(([bi]) => bi === ab);
      if (!abAllowed) moddedReasons.push('artifact_bonus_not_in_pool');
    }
  } else {
    const relicCount = (r ? r.length : 0) + (missingAffixes || []).filter((m) => m.role === 'relic1' || m.role === 'relic2').length;
    if (isUniqueOrQuest && relicCount > 0) {
      moddedReasons.push('relic_on_unsocketable_item');
    } else if (relicCount > 0) {
      const suffixPath = rawItem && rawItem.suffixName ? normalizeRecordPath(rawItem.suffixName) : '';

      const maxRelics = suffixPath.includes(TINKERER_SUFFIX_SUBSTR) ? 2 : 1;
      if (relicCount > maxRelics) {
        moddedReasons.push(`too_many_relics:${relicCount}>${maxRelics}`);
      }

      if (r && r.length >= 2 && r[0].ri === r[1].ri) {
        moddedReasons.push('duplicate_relic');
      } else if (rawItem && rawItem.relicName && rawItem.relicName2) {
        if (normalizeRecordPath(rawItem.relicName) === normalizeRecordPath(rawItem.relicName2)) {
          moddedReasons.push('duplicate_relic');
        }
      }
      const itemSw = ITEM_CLASS_TO_RELIC_SW[it.c] || '';
      const relicArr = (lookup.D && lookup.D.relics) || [];
      for (let idx = 0; idx < (r || []).length; idx++) {
        const entry = r[idx];
        const rl = relicArr[entry.ri];
        if (rl && Array.isArray(rl.sw) && rl.sw.length > 0 && itemSw && !rl.sw.includes(itemSw)) {
          moddedReasons.push(`relic_slot_mismatch:r${idx + 1}:${itemSw}`);
        }
        if (entry.b >= 0 && rl && Array.isArray(rl.bo) && rl.bo.length > 0) {
          const bAllowed = rl.bo.some(([bi]) => bi === entry.b);
          if (!bAllowed) moddedReasons.push(`relic_bonus_not_in_pool:r${idx + 1}`);
        }
      }
    }
  }

  if (moddedReasons.length > 0) {
    return { tier: '修改', code: 'modded', reasons: [...moddedReasons, ...unverifiedReasons, ...notInSiteReasons] };
  }
  if (unverifiedReasons.length > 0) {
    return { tier: '网站数据里查不到这个组合', code: 'unverified_combo', reasons: [...unverifiedReasons, ...notInSiteReasons] };
  }
  if (notInSiteReasons.length > 0) {
    return { tier: '正版能出但网站没收', code: 'genuine_not_in_site', reasons: notInSiteReasons };
  }
  return { tier: '正版', code: 'genuine', reasons: [] };
}

function resolveEquipmentSlot(rawItem, slotKey, lookup) {
  const unmatched = [];
  const missingAffixes = [];
  const warnings = [];
  if (!rawItem || !rawItem.baseName) {
    return { slotObj: null, detail: null, unmatched, missingAffixes, warnings };
  }

  const basePath = normalizeRecordPath(rawItem.baseName);
  const i = lookup.items.get(basePath);
  if (i === undefined) {

    const relicIdx = lookup.relics.get(basePath);
    if (relicIdx !== undefined) {
      const rl = (lookup.D && lookup.D.relics && lookup.D.relics[relicIdx]) || {};
      const relicName = rl.n || rl.e || basePath;
      const hint = `该路径是镶嵌物（${relicName}）而非装备底材`;
      unmatched.push({
        kind: 'item',
        slot: slotKey,
        path: rawItem.baseName,
        category: 'base_is_relic',
        relicIndex: relicIdx,
        hint,
      });
      warnings.push(`Unrecognized base item on slot "${slotKey}": ${rawItem.baseName}（${hint}）`);
      return {
        slotObj: null,
        detail: {
          slot: slotKey,
          raw: rawItem,
          matched: false,
          missingAffixes: [],
          baseRelicHint: { relicIndex: relicIdx, relicName, hint },
          authenticity: { tier: '修改', code: 'modded', reasons: ['base_is_relic'] },
        },
        unmatched,
        missingAffixes,
        warnings,
      };
    }

    unmatched.push({ kind: 'item', slot: slotKey, path: rawItem.baseName, category: 'unknown_base_item' });
    warnings.push(`Unrecognized base item on slot "${slotKey}": ${rawItem.baseName}`);
    return {
      slotObj: null,
      detail: {
        slot: slotKey,
        raw: rawItem,
        matched: false,
        missingAffixes: [],
        authenticity: { tier: '修改', code: 'modded', reasons: ['unknown_base_item'] },
      },
      unmatched,
      missingAffixes,
      warnings,
    };
  }

  const it = lookup.D.items[i];
  const isArt = it.c === 'ItemArtifact';
  const isTwoHanded = TWO_HANDED_WEAPON_CLASSES.has(it.c);

  const recordMissing = (role, rawPath) => {
    const norm = normalizeRecordPath(rawPath);
    const category = classifyMissingAffix(norm);
    const entry = {
      slot: slotKey,
      itemIndex: i,
      itemName: it.n || '',
      role,
      path: rawPath,
      normalizedPath: norm,
      category,
    };
    missingAffixes.push(entry);
    unmatched.push({ kind: role, slot: slotKey, path: rawPath, category });
    warnings.push(
      `Unrecognized ${role} on slot "${slotKey}" (${it.n || basePath}): ${rawPath} [${category}]`
    );
  };

  const resolveAffix = (rawPath, role) => {
    if (!rawPath) return -1;
    const norm = normalizeRecordPath(rawPath);
    const idx = lookup.affixes.get(norm);
    if (idx === undefined) {
      recordMissing(role, rawPath);
      return -1;
    }
    return idx;
  };

  const p = resolveAffix(rawItem.prefixName, 'prefix');
  const s = resolveAffix(rawItem.suffixName, 'suffix');

  const isUnique = it.q === 'Epic' || it.q === 'Legendary';
  const durinForged = !isArt && isUnique && (p >= 0 || s >= 0);

  let ab = -1;
  const r = [];

  if (isArt) {
    ab = resolveAffix(rawItem.relicBonus, 'artifactBonus');
  } else {
    const pushRelic = (rPath, bPath, idxNum) => {
      if (!rPath) return;
      const rn = normalizeRecordPath(rPath);
      const ri = lookup.relics.get(rn);
      if (ri === undefined) {
        recordMissing(`relic${idxNum}`, rPath);
        return;
      }
      const b = resolveAffix(bPath, `relicBonus${idxNum}`);
      r.push({ ri, b });
    };
    pushRelic(rawItem.relicName, rawItem.relicBonus, 1);
    pushRelic(rawItem.relicName2, rawItem.relicBonus2, 2);
  }

  const slotObj = { i, p, s, r, ab };
  const authenticity = evaluateEquipmentAuthenticity({ slotKey, it, p, s, r, ab, rawItem, missingAffixes, lookup });
  const detail = {
    slot: slotKey,
    itemIndex: i,
    itemClass: it.c || '',
    itemName: it.n || '',
    quality: it.q || '',
    isArtifact: isArt,
    isTwoHanded,
    durinForged,
    setIndex: it.se ?? null,
    relicCount: r.length,
    missingAffixes,
    authenticity,
    seed: rawItem.seed,
    var1: rawItem.var1,
    var2: rawItem.var2,
    matched: true,
  };

  return { slotObj, detail, unmatched, missingAffixes, warnings };
}

function resolveWeaponSet(hand, targetObj, isActive, setNumber, lookup) {
  const mainKey = isActive ? 'main' : 'alt_main';
  const offKey = isActive ? 'off' : 'alt_off';

  const mainRes = resolveEquipmentSlot(hand.main, mainKey, lookup);
  const offRes = resolveEquipmentSlot(hand.off, offKey, lookup);

  const details = [];
  const unmatched = [];
  const missingAffixes = [];
  const warnings = [];

  const offIsTwoHanded =
    !mainRes.slotObj &&
    !!offRes.slotObj &&
    !!(offRes.detail && offRes.detail.isTwoHanded);

  if (offIsTwoHanded) {

    targetObj.main = offRes.slotObj;
    targetObj.off = null;

    const promotedMissing = offRes.missingAffixes.map(m => ({
      ...m,
      slot: mainKey,
      rawHandSlot: 'left',
    }));
    const promotedUnmatched = offRes.unmatched.map(u => ({
      ...u,
      slot: mainKey,
      rawHandSlot: 'left',
    }));

    details.push({
      ...offRes.detail,
      slot: mainKey,
      rawHandSlot: 'left',
      normalizedFromLeftHand: true,
      missingAffixes: promotedMissing,
      weaponSet: setNumber,
      activeWeaponSet: isActive,
    });
    if (mainRes.detail) {
      details.push({
        ...mainRes.detail,
        rawHandSlot: 'right',
        weaponSet: setNumber,
        activeWeaponSet: isActive,
      });
    }
    unmatched.push(...mainRes.unmatched, ...promotedUnmatched);
    missingAffixes.push(...mainRes.missingAffixes, ...promotedMissing);
    warnings.push(...mainRes.warnings, ...offRes.warnings);
  } else {
    if (mainRes.slotObj) targetObj.main = mainRes.slotObj;
    if (offRes.slotObj) targetObj.off = offRes.slotObj;

    if (mainRes.detail) {
      details.push({
        ...mainRes.detail,
        rawHandSlot: 'right',
        normalizedFromLeftHand: false,
        weaponSet: setNumber,
        activeWeaponSet: isActive,
      });
    }
    if (offRes.detail) {
      details.push({
        ...offRes.detail,
        rawHandSlot: 'left',
        normalizedFromLeftHand: false,
        weaponSet: setNumber,
        activeWeaponSet: isActive,
      });
    }
    unmatched.push(...mainRes.unmatched, ...offRes.unmatched);
    missingAffixes.push(...mainRes.missingAffixes, ...offRes.missingAffixes);
    warnings.push(...mainRes.warnings, ...offRes.warnings);
  }

  return { details, unmatched, missingAffixes, warnings };
}

function resolveGender(playerCharacterClass, playerTexture, warnings) {
  const clsNorm = String(playerCharacterClass || '').trim().toLowerCase();
  let clsSex = null;
  if (clsNorm === 'warrior') clsSex = 'm';
  else if (clsNorm === 'sorceress') clsSex = 'f';

  const texNorm = String(playerTexture || '').trim().replace(/\\/g, '/').toLowerCase();
  let texSex = null;
  if (texNorm) {
    if (/(^|\/)female\/|femalepc/.test(texNorm)) texSex = 'f';
    else if (/(^|\/)male\/|malepc/.test(texNorm)) texSex = 'm';
  }

  if (clsSex !== null) {
    if (texSex !== null && texSex !== clsSex) {
      warnings.push(
        `Gender cross-check mismatch: playerCharacterClass="${playerCharacterClass}" (${clsSex}) vs playerTexture="${playerTexture}" (${texSex}); using playerCharacterClass.`
      );
    }
    return { sex: clsSex, genderStatus: 'known', genderSource: 'playerCharacterClass' };
  }

  if (texSex !== null) {
    warnings.push(
      `playerCharacterClass="${playerCharacterClass}" unrecognized; inferred gender="${texSex}" from playerTexture="${playerTexture}".`
    );
    return { sex: texSex, genderStatus: 'known', genderSource: 'playerTexture' };
  }

  warnings.push(
    `Gender could not be determined (playerCharacterClass="${playerCharacterClass || ''}", playerTexture="${playerTexture || ''}"); returning sex=null.`
  );
  return { sex: null, genderStatus: 'unknown', genderSource: 'none' };
}

function extractMaxUnlockedDifficulty(bytes) {
  const anchorPos = findKeyBytes(bytes, 'itemsFoundOverLifetimeRandomizedTotal', 0);
  if (anchorPos < 0) return { raw: null, value: null, offset: null };
  try {
    const c = new BinaryCursor(bytes);
    c.pos = anchorPos;
    c.readString(64);
    c.readU32();
    if (c.peekKey() !== 'temp') return { raw: null, value: null, offset: null };
    const tempKeyPos = c.pos;
    c.readString(64);
    const valueOffset = c.pos;
    const raw = c.readU32();

    const nextK = c.peekKey();
    if (nextK && nextK !== 'hasBeenInGame') {
      return { raw: null, value: null, offset: null };
    }
    let value = null;
    if (raw === 0 || raw === 3) value = 0;
    else if (raw === 1) value = 1;
    else if (raw === 2) value = 2;
    return { raw, value, offset: valueOffset, keyOffset: tempKeyPos };
  } catch {
    return { raw: null, value: null, offset: null };
  }
}

function extractMoney(bytes) {
  const pos = findKeyBytes(bytes, 'money', 0);
  if (pos < 0) return null;
  try {
    const c = new BinaryCursor(bytes);
    c.pos = pos;
    c.readString(64);
    return c.readU32();
  } catch {
    return null;
  }
}

function extractTeleportUids(bytes) {
  const out = { found: false, normal: [], epic: [], legendary: [] };
  const anchorPos = findKeyBytes(bytes, 'versionCheckTeleportInfo', 0);
  if (anchorPos < 0) return out;
  try {
    const c = new BinaryCursor(bytes);
    c.pos = anchorPos;
    c.readString(64);
    c.readU32();
    const keys = ['normal', 'epic', 'legendary'];
    for (let d = 0; d < 3; d++) {
      if (c.peekKey() !== 'teleportUIDsSize') break;
      c.readString(64);
      const count = c.readU32();
      if (count > 256) break;
      out.found = true;
      for (let i = 0; i < count; i++) {
        if (c.peekKey() !== 'teleportUID') break;
        c.readString(64);
        const w0 = c.readU32().toString(16).padStart(8, '0');
        const w1 = c.readU32().toString(16).padStart(8, '0');
        const w2 = c.readU32().toString(16).padStart(8, '0');
        const w3 = c.readU32().toString(16).padStart(8, '0');
        out[keys[d]].push(`${w0}-${w1}-${w2}-${w3}`);
      }
    }
    return out;
  } catch {
    return out;
  }
}

export function detectCharacterCreationMode({
  charLevel = 1,
  boostedCharacterForX4 = 0,
  experiencePoints = 0,
  money = null,
  maxUnlockedDifficulty = null,
  totalAttr = null,
  totalSkill = null,
  rawSkillPaths = [],
  teleports = null,
  externalQuestCheck = null,
}) {
  const lv = Math.max(1, Number(charLevel) || 1);
  const effectiveLv = Math.min(lv, GENUINE_POINT_CAPS.maxLevel);
  const lvAttr = (effectiveLv - 1) * GENUINE_POINT_CAPS.attrPerLevel;
  const lvSkill = (effectiveLv - 1) * GENUINE_POINT_CAPS.skillPerLevel;
  const signals = [];

  if (boostedCharacterForX4) {
    signals.push('boostedCharacterForX4=1');
    return {
      mode: 'boost_x4_70',
      confidence: 'certain',
      recommendedUiMode: 'boost_x4_70',
      needsUserConfirm: false,
      signals,
    };
  }

  if (lv < 40) {
    signals.push('level<40');
    return {
      mode: 'normal_1',
      confidence: 'certain',
      recommendedUiMode: 'normal_1',
      needsUserConfirm: false,
      signals,
    };
  }

  const skillSet = new Set((rawSkillPaths || []).map((p) => normalizeRecordPath(p)));
  const hasParsedSkills = skillSet.size > 0;
  const missingHero40Passives = hasParsedSkills
    ? HERO40_INJECTED_PASSIVES.filter((p) => !skillSet.has(p))
    : [];
  const hasAllHero40Passives = hasParsedSkills && missingHero40Passives.length === 0;

  if (hasParsedSkills && missingHero40Passives.length > 0) {
    signals.push(`missing_hero40_passives:${missingHero40Passives.length}`);
    return {
      mode: 'normal_1',
      confidence: 'certain',
      recommendedUiMode: 'normal_1',
      needsUserConfirm: false,
      signals,
    };
  }
  if (hasAllHero40Passives) {
    signals.push('has_all_6_hero40_passives');
  }

  const normalMaxAttrAll = lvAttr + GENUINE_POINT_CAPS.questTotals.allThree.attr;
  const normalMaxSkillAll = lvSkill + GENUINE_POINT_CAPS.questTotals.allThree.skill;
  if (
    (totalAttr !== null && totalAttr > normalMaxAttrAll)
    || (totalSkill !== null && totalSkill > normalMaxSkillAll)
  ) {
    if (totalAttr !== null && totalAttr > normalMaxAttrAll) {
      signals.push(`totalAttr(${totalAttr})>normalMax(${normalMaxAttrAll})`);
    }
    if (totalSkill !== null && totalSkill > normalMaxSkillAll) {
      signals.push(`totalSkill(${totalSkill})>normalMax(${normalMaxSkillAll})`);
    }
    return {
      mode: 'boost_x2_40',
      confidence: 'certain',
      recommendedUiMode: 'boost_x2_40',
      needsUserConfirm: false,
      signals,
    };
  }

  if (externalQuestCheck && externalQuestCheck.allUnlockedVerified) {
    const maxAttrFromQuests = lvAttr + externalQuestCheck.claimedAttr;
    const maxSkillFromQuests = lvSkill + externalQuestCheck.claimedSkill;
    if (
      (totalAttr !== null && totalAttr > maxAttrFromQuests)
      || (totalSkill !== null && totalSkill > maxSkillFromQuests)
    ) {
      if (totalAttr !== null && totalAttr > maxAttrFromQuests) {
        signals.push(`totalAttr(${totalAttr})>lv+claimed(${maxAttrFromQuests})`);
      }
      if (totalSkill !== null && totalSkill > maxSkillFromQuests) {
        signals.push(`totalSkill(${totalSkill})>lv+claimed(${maxSkillFromQuests})`);
      }
      return {
        mode: 'boost_x2_40',
        confidence: 'certain',
        recommendedUiMode: 'boost_x2_40',
        needsUserConfirm: false,
        signals,
      };
    }
  }

  const normalTps = teleports && teleports.found ? teleports.normal : [];
  const hasCorinthOnly = normalTps.length === 1 && normalTps[0] === CORINTH_PORTAL_UID;
  if (
    lv === 40
    && experiencePoints === 10522780
    && totalAttr === 84
    && totalSkill === 124
    && hasAllHero40Passives
    && (money === 2500000 || hasCorinthOnly || maxUnlockedDifficulty === 0)
  ) {
    signals.push('fresh_hero40_exact_snapshot');
    if (money === 2500000) signals.push('money=2500000');
    if (hasCorinthOnly) signals.push('normal_portal_corinth_only');
    return {
      mode: 'boost_x2_40',
      confidence: 'certain',
      recommendedUiMode: 'boost_x2_40',
      needsUserConfirm: false,
      signals,
    };
  }

  if (hasAllHero40Passives && hasCorinthOnly) {
    signals.push('normal_portal_corinth_only_with_all_act1_4_passives');
    return {
      mode: 'boost_x2_40',
      confidence: 'likely',
      recommendedUiMode: 'boost_x2_40',
      needsUserConfirm: true,
      signals,
    };
  }

  signals.push('indistinguishable_normal_or_hero40');
  return {
    mode: 'normal_1',
    confidence: 'ambiguous',
    recommendedUiMode: 'normal_1',
    needsUserConfirm: true,
    signals,
  };
}

export function computePointCapCheck({
  platformHint = 'pc',
  charLevel = 1,
  boostedCharacterForX4 = 0,
  creationModeDetection = null,
  pts = {},
  unspentAttr = 0,
  ml = [0, 0],
  sk = {},
  unspentSkill = 0,
}) {
  const platKey = platformHint === 'ios' ? 'ios' : platformHint === 'android' || platformHint === 'mobile' ? 'android' : 'pc';
  const platCaps = GENUINE_POINT_CAPS.platforms[platKey] || GENUINE_POINT_CAPS.platforms.pc;
  const lv = Math.max(1, Number(charLevel) || 1);
  const effectiveLv = Math.min(lv, GENUINE_POINT_CAPS.maxLevel);
  const overCapLevel = Math.max(0, lv - GENUINE_POINT_CAPS.maxLevel);

  const inferredCreationMode = creationModeDetection && creationModeDetection.mode
    ? creationModeDetection.mode
    : boostedCharacterForX4
      ? 'boost_x4_70'
      : lv >= 40
        ? 'boost_x2_40'
        : 'normal_1';

  const modeCap = platCaps[inferredCreationMode] || platCaps.normal_1;
  const lvAttr = (effectiveLv - 1) * GENUINE_POINT_CAPS.attrPerLevel;
  const lvSkill = (effectiveLv - 1) * GENUINE_POINT_CAPS.skillPerLevel;

  const attrCapForMode = lvAttr + modeCap.boostAttr + modeCap.maxQuestAttr;
  const skillCapForMode = lvSkill + modeCap.boostSkill + modeCap.maxQuestSkill;
  const attrCapMaxGenuine = Math.max(
    lvAttr + platCaps.normal_1.maxQuestAttr,
    lv >= 40 ? lvAttr + platCaps.boost_x2_40.boostAttr + platCaps.boost_x2_40.maxQuestAttr : 0,
    lv >= 70 ? lvAttr + platCaps.boost_x4_70.boostAttr + platCaps.boost_x4_70.maxQuestAttr : 0
  );
  const skillCapMaxGenuine = Math.max(
    lvSkill + platCaps.normal_1.maxQuestSkill,
    lv >= 40 ? lvSkill + platCaps.boost_x2_40.boostSkill + platCaps.boost_x2_40.maxQuestSkill : 0,
    lv >= 70 ? lvSkill + platCaps.boost_x4_70.boostSkill + platCaps.boost_x4_70.maxQuestSkill : 0
  );

  const needsUserConfirm = creationModeDetection
    ? Boolean(creationModeDetection.needsUserConfirm)
    : (!boostedCharacterForX4 && lv >= 40);
  const isModeCertain = !needsUserConfirm;

  const ambiguousAttrCap = Math.max(
    lvAttr + platCaps.normal_1.maxQuestAttr,
    lv >= 40 ? lvAttr + platCaps.boost_x2_40.boostAttr + platCaps.boost_x2_40.maxQuestAttr : 0
  );
  const ambiguousSkillCap = Math.max(
    lvSkill + platCaps.normal_1.maxQuestSkill,
    lv >= 40 ? lvSkill + platCaps.boost_x2_40.boostSkill + platCaps.boost_x2_40.maxQuestSkill : 0
  );

  const effectiveAttrCap = isModeCertain ? attrCapForMode : ambiguousAttrCap;
  const effectiveSkillCap = isModeCertain ? skillCapForMode : ambiguousSkillCap;
  const capBasis = isModeCertain ? 'mode_certain' : 'ambiguous_max_normal_or_hero40';

  const hasNullAttr = Object.values(pts || {}).some((v) => v === null);
  const investedAttr = Object.values(pts || {}).reduce((acc, v) => acc + (typeof v === 'number' ? v : 0), 0);
  const totalAttr = hasNullAttr ? null : investedAttr + (Number(unspentAttr) || 0);

  const investedSkill =
    (Number(ml[0]) || 0) +
    (Number(ml[1]) || 0) +
    Object.values(sk || {}).reduce((acc, v) => acc + (typeof v === 'number' ? v : 0), 0);
  const totalSkill = investedSkill + (Number(unspentSkill) || 0);

  const overCapAttr = totalAttr === null ? null : Math.max(0, totalAttr - effectiveAttrCap);
  const overCapSkill = Math.max(0, totalSkill - effectiveSkillCap);
  const overCapAttrInMode = totalAttr === null ? null : Math.max(0, totalAttr - attrCapForMode);
  const overCapSkillInMode = Math.max(0, totalSkill - skillCapForMode);

  const notices = [];
  if (overCapLevel > 0) notices.push(`等级超出上限 ${overCapLevel} 级（上限 ${GENUINE_POINT_CAPS.maxLevel}）`);
  if (overCapAttr !== null && overCapAttr > 0) notices.push(`属性点超出上限 ${overCapAttr} 点`);
  if (overCapSkill > 0) notices.push(`技能点超出上限 ${overCapSkill} 点`);

  return {
    platform: platKey,
    inferredCreationMode,
    needsUserConfirm,
    capBasis,
    initialStatus: modeCap.initialStatus,
    repeatStatus: modeCap.repeatStatus,
    level: lv,
    levelCap: GENUINE_POINT_CAPS.maxLevel,
    overCapLevel,
    totalAttr,
    attrCapForMode,
    attrCapMaxGenuine,
    effectiveAttrCap,
    overCapAttr,
    overCapAttrInMode,
    totalSkill,
    skillCapForMode,
    skillCapMaxGenuine,
    effectiveSkillCap,
    overCapSkill,
    overCapSkillInMode,
    notices,
  };
}

function summarizeEquipmentAuthenticity(equipmentDetail) {
  const bySlot = {};
  const counts = { genuine: 0, genuine_not_in_site: 0, unverified_combo: 0, modded: 0, total: 0 };
  const list = Array.isArray(equipmentDetail) ? equipmentDetail : Object.values(equipmentDetail || {});
  for (const det of list) {
    if (!det || !det.authenticity) continue;
    bySlot[det.slot || String(counts.total)] = det.authenticity;
    counts.total++;
    if (det.authenticity.code === 'genuine') counts.genuine++;
    else if (det.authenticity.code === 'genuine_not_in_site') counts.genuine_not_in_site++;
    else if (det.authenticity.code === 'unverified_combo') counts.unverified_combo++;
    else counts.modded++;
  }
  const overall = counts.modded > 0
    ? '修改'
    : counts.unverified_combo > 0
      ? '网站数据里查不到这个组合'
      : counts.genuine_not_in_site > 0
        ? '正版能出但网站没收'
        : '正版';
  const overallCode = counts.modded > 0
    ? 'modded'
    : counts.unverified_combo > 0
      ? 'unverified_combo'
      : counts.genuine_not_in_site > 0
        ? 'genuine_not_in_site'
        : 'genuine';
  return { overall, overallCode, counts, bySlot };
}

export function parsePlayerChr(bytes, D, options = {}) {
  const lookup = buildSiteLookup(D);
  const cur = new BinaryCursor(bytes);
  const warnings = [];
  const unmatched = [];
  const missingAffixes = [];

  const header = {
    headerVersion: null,
    playerVersion: null,
    playerCharacterClass: '',
    playerClassTag: '',
    playerLevel: 1,
    currentDifficulty: null,
    mySaveId: null,
    myPlayerName: '',
    playerTexture: '',
    hasMobileSaveId: false,
    boostedCharacterForX4: 0,
    tartarusDefeatedCount: 0,
  };

  const skillBlockKeyPos = findKeyBytes(cur.bytes, 'skillName', 0);
  const headerEndLimit = skillBlockKeyPos > 0 ? skillBlockKeyPos : cur.len;

  while (cur.pos < headerEndLimit && cur.remaining() >= 4) {
    const pk = cur.peekKey();
    if (!pk) break;
    if (pk === 'begin_block') {
      readBeginBlock(cur);
      continue;
    }
    if (pk === 'end_block') {
      readEndBlock(cur);
      continue;
    }
    if (pk === 'headerVersion' || pk === 'playerLevel' || pk === 'currentDifficulty' || pk === 'playerVersion') {
      cur.readString(64);
      header[pk] = cur.readU32();
      continue;
    }
    if (pk === 'playerCharacterClass' || pk === 'playerClassTag') {
      cur.readString(64);
      header[pk] = cur.readString(512);
      continue;
    }
    if (pk === 'uniqueId') {
      cur.readString(64);
      cur.readBytes(16);
      continue;
    }
    if (pk === 'mySaveId') {

      cur.readString(64);
      header.mySaveId = cur.readString(1024);
      header.hasMobileSaveId = true;
      continue;
    }
    if (pk === 'streamData') {
      cur.readString(64);
      const sz = cur.readU32();
      cur.readBytes(sz);
      continue;
    }
    if (pk === 'myPlayerName') {
      cur.readString(64);
      header.myPlayerName = cur.readWString();
      continue;
    }
    if (pk === 'isInMainQuest' || pk === 'hasBeenInGame' || pk === 'boostedCharacterForX4') {
      cur.readString(64);
      const v = cur.readU32();
      if (pk === 'boostedCharacterForX4') header.boostedCharacterForX4 = v;
      continue;
    }
    break;
  }

  if (!header.myPlayerName && cur.wcharBytes === null) {
    const namePos = findKeyBytes(cur.bytes, 'myPlayerName', 0);
    if (namePos >= 0) {
      const nc = new BinaryCursor(cur.bytes);
      nc.pos = namePos;
      nc.readString(64);
      header.myPlayerName = nc.readWString();
      cur.wcharBytes = nc.wcharBytes;
    }
  }
  if (!header.hasMobileSaveId) {
    const saveIdPos = findKeyBytes(cur.bytes, 'mySaveId', 0);
    if (saveIdPos >= 0) {
      const sc = new BinaryCursor(cur.bytes);
      sc.pos = saveIdPos;
      sc.readString(64);
      header.mySaveId = sc.readString(1024);
      header.hasMobileSaveId = true;
    }
  }
  if (header.currentDifficulty === null) {
    const cdPos = findKeyBytes(cur.bytes, 'currentDifficulty', 0);
    if (cdPos >= 0) {
      const c = new BinaryCursor(cur.bytes);
      c.pos = cdPos;
      c.readString(64);
      header.currentDifficulty = c.readU32();
    }
  }
  const texPos = findKeyBytes(cur.bytes, 'playerTexture', 0);
  if (texPos >= 0) {
    const tc = new BinaryCursor(cur.bytes);
    tc.pos = texPos;
    tc.readString(64);
    header.playerTexture = tc.readString(512);
  }

  const bx4Pos = findKeyBytes(cur.bytes, 'boostedCharacterForX4', 0);
  if (bx4Pos >= 0) {
    const bc = new BinaryCursor(cur.bytes);
    bc.pos = bx4Pos;
    bc.readString(64);
    header.boostedCharacterForX4 = bc.readU32();
  }
  const tdPos = findKeyBytes(cur.bytes, 'tartarusDefeatedCount', 0);
  if (tdPos >= 0) {
    const c = new BinaryCursor(cur.bytes);
    c.pos = tdPos;
    c.readString(64);
    header.tartarusDefeatedCount = c.readU32();
  }

  const genderInfo = resolveGender(header.playerCharacterClass, header.playerTexture, warnings);

  const maxUnlockedInfo = extractMaxUnlockedDifficulty(cur.bytes);
  const detectedPlatformHint = header.hasMobileSaveId || cur.wcharBytes === 4 ? 'mobile' : 'pc';

  const rawSkills = [];
  let masteriesAllowed = 0;
  let skillReclamationPointsUsed = 0;
  let skillSectionEnd = 0;

  const masteriesAllowedPos = findKeyBytes(cur.bytes, 'masteriesAllowed', 0);
  let maxKeyPos = -1;
  {
    const limit = masteriesAllowedPos >= 0 ? masteriesAllowedPos : cur.len;
    let searchFrom = 0;
    while (true) {
      const p = findKeyBytes(cur.bytes, 'max', searchFrom);
      if (p < 0 || p >= limit) break;
      const probe = new BinaryCursor(cur.bytes);
      probe.pos = p;
      probe.readString(64);
      const cnt = probe.readU32();
      const nextK = probe.peekKey();
      if (cnt === 0 && nextK === 'masteriesAllowed') {
        maxKeyPos = p;
        break;
      }
      if (cnt > 0 && cnt < 2000 && nextK === 'begin_block') {
        readBeginBlock(probe);
        if (probe.peekKey() === 'skillName') {
          maxKeyPos = p;
          break;
        }
      }
      searchFrom = p + 4;
    }
  }

  if (maxKeyPos >= 0) {
    const sc = new BinaryCursor(cur.bytes);
    sc.pos = maxKeyPos;
    sc.readString(64);
    const count = sc.readU32();
    for (let idx = 0; idx < count; idx++) {
      readBeginBlock(sc);
      const sk = {
        skillName: '',
        skillLevel: 0,
        skillEnabled: 0,
        skillSubLevel: 0,
        skillActive: 0,
        skillTransition: 0,
      };
      while (sc.remaining() > 0) {
        const pk = sc.peekKey();
        if (pk === 'end_block') {
          readEndBlock(sc);
          break;
        }
        const k = sc.readString(64);
        if (k === 'skillName') sk.skillName = sc.readString(1024);
        else sk[k] = sc.readU32();
      }
      rawSkills.push(sk);
    }
    while (sc.remaining() > 0) {
      const pk = sc.peekKey();
      if (pk === 'end_block') {
        readEndBlock(sc);
        break;
      }
      if (pk === 'masteriesAllowed') {
        sc.readString(64);
        masteriesAllowed = sc.readU32();
      } else if (pk === 'skillReclamationPointsUsed') {
        sc.readString(64);
        skillReclamationPointsUsed = sc.readU32();
      } else if (pk === 'hasSkillServices') {
        sc.readString(64);
        sc.readU32();
      } else {
        break;
      }
    }
    skillSectionEnd = sc.pos;
  } else {
    warnings.push('SkillManager block not found in Player.chr');
  }

  const m = [-1, -1];
  const ml = [0, 0];
  const skMap = {};
  const qrSet = new Set();
  const chaosRewards = [];
  const ignoredSystemSkills = [];

  for (const rs of rawSkills) {
    const norm = normalizeRecordPath(rs.skillName);
    if (!norm) continue;
    if (lookup.masteries.has(norm)) {
      const mi = lookup.masteries.get(norm);
      const slotIdx = m[0] < 0 || m[0] === mi ? 0 : m[1] < 0 || m[1] === mi ? 1 : -1;
      if (slotIdx >= 0) {
        m[slotIdx] = mi;
        ml[slotIdx] = rs.skillLevel;
      } else {
        warnings.push(`More than 2 masteries found in save: ${rs.skillName}`);
      }
    }
  }

  for (const rs of rawSkills) {
    const norm = normalizeRecordPath(rs.skillName);
    if (!norm || lookup.masteries.has(norm)) continue;

    if (lookup.hiddenMasterySkills && lookup.hiddenMasterySkills.has(norm)) {
      if (rs.skillLevel > 0) {
        const info = lookup.hiddenMasterySkills.get(norm);
        ignoredSystemSkills.push({
          reason: 'hidden_non_tree_subskill',
          mi: info.mi,
          si: info.si,
          name: info.name,
          path: rs.skillName,
          level: rs.skillLevel,
        });
      }
      continue;
    }

    if (lookup.skills.has(norm)) {
      const { mi, si } = lookup.skills.get(norm);
      if (rs.skillLevel > 0) {
        if (m[0] === mi || m[1] === mi) {
          skMap[`${mi}:${si}`] = rs.skillLevel;
        } else {
          ignoredSystemSkills.push({
            reason: 'skill_outside_selected_masteries',
            mi,
            si,
            path: rs.skillName,
            level: rs.skillLevel,
          });
        }
      }
      continue;
    }

    if (lookup.qrByPath.has(norm)) {
      if (MIMER_WISDOM_PATH_SET.has(norm)) {

        if (rs.skillLevel > 0 && detectedPlatformHint !== 'mobile') {
          ignoredSystemSkills.push({
            reason: 'pc_mimer_wisdom_inactive',
            path: rs.skillName,
            level: rs.skillLevel,
          });
        }
        continue;
      }
      if (rs.skillLevel > 0) {
        const qi = lookup.qrByPath.get(norm);
        qrSet.add(qi);
        const qObj = lookup.D.sim.qr[qi];
        if (qObj && qObj.g === 'h') {
          chaosRewards.push({ qrIndex: qi, difficulty: qObj.d, dungeon: qObj.dn, name: qObj.n, path: norm });
        }
      }
      continue;
    }

    if (!/^(skills\/player|records\/skills\/player|skills\/default|skills\/pet)/i.test(norm)) {
      unmatched.push({ kind: 'skill', path: rs.skillName, level: rs.skillLevel });
    }
  }

  const xpControl = {
    charLevel: header.playerLevel || 1,
    experiencePoints: 0,
    modifierPoints: 0,
    skillPoints: 0,
  };
  let xpSectionEnd = skillSectionEnd;
  const charLevelPos = findKeyBytes(cur.bytes, 'currentStats.charLevel', skillSectionEnd);
  if (charLevelPos >= 0) {
    const xc = new BinaryCursor(cur.bytes);
    xc.pos = charLevelPos;
    while (xc.remaining() > 0) {
      const pk = xc.peekKey();
      if (pk === 'end_block') {
        readEndBlock(xc);
        break;
      }
      if (pk === 'currentStats.charLevel') {
        xc.readString(64);
        xpControl.charLevel = xc.readU32();
      } else if (pk === 'currentStats.experiencePoints') {
        xc.readString(64);
        xpControl.experiencePoints = xc.readU32();
      } else if (pk === 'modifierPoints') {
        xc.readString(64);
        xpControl.modifierPoints = xc.readU32();
      } else if (pk === 'skillPoints') {
        xc.readString(64);
        xpControl.skillPoints = xc.readU32();
      } else {
        break;
      }
    }
    xpSectionEnd = xc.pos;
  } else {
    warnings.push('ExperienceLevelControl block not found in Player.chr');
  }

  const simBase = (lookup.D.sim && lookup.D.sim.base) || { str: 50, dex: 50, int: 50, life: 300, mana: 300 };
  const simInc = (lookup.D.sim && lookup.D.sim.lv && lookup.D.sim.lv.inc) || { str: 4, dex: 4, int: 4, life: 40, mana: 40 };
  const rawBio = { str: simBase.str, dex: simBase.dex, int: simBase.int, life: simBase.life, mana: simBase.mana };
  const pts = { str: 0, dex: 0, int: 0, life: 0, mana: 0 };
  const anomalousAttributes = [];
  let bioFound = false;

  let tempSearchFrom = xpSectionEnd;
  while (tempSearchFrom < cur.len) {
    const pos = findKeyBytes(cur.bytes, 'temp', tempSearchFrom);
    if (pos < 0) break;
    const bc = new BinaryCursor(cur.bytes);
    bc.pos = pos;
    const vals = [];
    for (let k = 0; k < 5; k++) {
      if (bc.peekKey() !== 'temp') break;
      bc.readString(64);
      vals.push(bc.readF32());
    }
    if (vals.length === 5 && (bc.peekKey() === 'end_block' || bc.remaining() === 0)) {
      bioFound = true;
      for (let k = 0; k < 5; k++) {
        const stat = BIO_STAT_ORDER[k];
        const raw = vals[k];
        const base = simBase[stat];
        const step = simInc[stat];
        rawBio[stat] = raw;

        const delta = raw - base;
        const exactPts = delta / step;
        const rounded = Math.round(exactPts);
        const isNonFinite = !Number.isFinite(raw);
        const isBelowBase = raw < base - 1e-3;
        const isNonIntegerStep = Math.abs(exactPts - rounded) > 1e-3;

        if (isNonFinite || isBelowBase || isNonIntegerStep) {

          pts[stat] = null;
          const reason = isNonFinite ? 'non_finite' : isBelowBase ? 'below_base' : 'non_integer_step';
          anomalousAttributes.push({
            stat,
            raw,
            base,
            step,
            exactPoints: isNonFinite ? null : Number(exactPts.toFixed(4)),
            reason,
          });
          warnings.push(
            `Anomalous CharacterBio attribute "${stat}": raw=${raw}, base=${base}, step=${step}, exactPoints=${isNonFinite ? 'NaN' : exactPts.toFixed(4)} [${reason}]; build.pts.${stat} set to null.`
          );
        } else {
          pts[stat] = Math.max(0, rounded);
        }
      }
      break;
    }
    tempSearchFrom = pos + 4;
  }
  if (!bioFound) {
    warnings.push('CharacterBio 5x temp float32 block not found in Player.chr');
  }

  const slots = {
    head: null,
    amulet: null,
    torso: null,
    arms: null,
    legs: null,
    ring1: null,
    ring2: null,
    main: null,
    off: null,
    art: null,
  };
  const wo = {};
  const equipmentDetail = [];
  let ws = 1;
  let equipmentFound = false;

  const useAltPos = findKeyBytes(cur.bytes, 'useAlternate', xpSectionEnd);
  if (useAltPos >= 0) {
    const ec = new BinaryCursor(cur.bytes);
    ec.pos = useAltPos;
    ec.readString(64);
    const useAlternate = ec.readU32();
    ws = useAlternate ? 2 : 1;

    let eqVersion = 0;
    if (ec.peekKey() === 'equipmentCtrlIOStreamVersion') {
      ec.readString(64);
      eqVersion = ec.readU32();
    }

    for (const slotKey of SINGLE_SLOT_ORDER) {
      const rawSlot = readEquipmentSlot(ec);
      const res = resolveEquipmentSlot(rawSlot, slotKey, lookup);
      if (res.slotObj) slots[slotKey] = res.slotObj;
      if (res.detail) equipmentDetail.push(res.detail);
      unmatched.push(...res.unmatched);
      missingAffixes.push(...res.missingAffixes);
      warnings.push(...res.warnings);
    }

    const handSet1 = readEquipmentHand(ec);
    const handSet2 = readEquipmentHand(ec);
    const activeHand = ws === 2 ? handSet2 : handSet1;
    const offHandSet = ws === 2 ? handSet1 : handSet2;

    const activeWeaponRes = resolveWeaponSet(activeHand, slots, true, ws, lookup);
    equipmentDetail.push(...activeWeaponRes.details);
    unmatched.push(...activeWeaponRes.unmatched);
    missingAffixes.push(...activeWeaponRes.missingAffixes);
    warnings.push(...activeWeaponRes.warnings);

    const altWeaponRes = resolveWeaponSet(offHandSet, wo, false, ws === 2 ? 1 : 2, lookup);
    equipmentDetail.push(...altWeaponRes.details);
    unmatched.push(...altWeaponRes.unmatched);
    missingAffixes.push(...altWeaponRes.missingAffixes);
    warnings.push(...altWeaponRes.warnings);

    if (eqVersion >= 1 && ec.peekKey() === 'begin_block') {
      const rawArt = readEquipmentSlot(ec);
      const res = resolveEquipmentSlot(rawArt, 'art', lookup);
      if (res.slotObj) slots.art = res.slotObj;
      if (res.detail) equipmentDetail.push(res.detail);
      unmatched.push(...res.unmatched);
      missingAffixes.push(...res.missingAffixes);
      warnings.push(...res.warnings);
    }

    if (ec.peekKey() === 'end_block') {
      readEndBlock(ec);
    }
    equipmentFound = true;
  } else {
    warnings.push('EquipmentCtrl block (useAlternate) not found in Player.chr');
  }

  const setCounts = new Map();
  for (const k of Object.keys(slots)) {
    const sObj = slots[k];
    if (!sObj || sObj.i < 0) continue;
    const it = lookup.D.items[sObj.i];
    if (it && it.se !== null && it.se !== undefined) {
      if (!setCounts.has(it.se)) setCounts.set(it.se, new Set());
      setCounts.get(it.se).add(it.p);
    }
  }
  const activeSets = [];
  for (const [seIdx, paths] of setCounts) {
    const seObj = (lookup.D.sets || [])[seIdx];
    activeSets.push({
      setIndex: seIdx,
      name: seObj ? seObj.n : '',
      equippedCount: paths.size,
      totalPieces: seObj && seObj.items ? seObj.items.length : null,
    });
  }

  const hasCurrentDiff = header.currentDifficulty !== null;
  const diff = hasCurrentDiff ? Math.min(2, Math.max(0, header.currentDifficulty)) : null;
  const difficultyStatus = hasCurrentDiff ? 'known' : 'unknown';
  const difficultySource = hasCurrentDiff ? 'playerChr.currentDifficulty' : 'none';

  const lv = xpControl.charLevel || header.playerLevel || 1;

  const hasRagnarokOpt = options && options.hasRagnarok !== undefined ? Boolean(options.hasRagnarok) : true;
  const mimerWisdom = evaluateMimerWisdom({
    platformHint: detectedPlatformHint,
    maxUnlockedDifficulty: maxUnlockedInfo.value,
    boostedCharacterForX4: header.boostedCharacterForX4,
    hasRagnarok: hasRagnarokOpt,
    lookup,
  });
  for (const item of mimerWisdom.items) {
    if (item.status === 'claimed' && item.qrIndex !== null) {
      qrSet.add(item.qrIndex);
    }
  }
  if (!(options && options._deferExternalMimerWarning) && mimerWisdom.hint) {
    warnings.push(mimerWisdom.hint);
  }

  const build = {
    lv,
    sex: genderInfo.sex,
    diff,
    pts,
    m,
    ml,
    sk: skMap,
    on: {},
    qr: [...qrSet].sort((a, b) => a - b),
    slots,
    ws,
    wo,
    hi: false,
    curse: [],
    nm: header.myPlayerName || '',
  };

  const money = extractMoney(cur.bytes);
  const teleports = extractTeleportUids(cur.bytes);
  const rawSkillPaths = rawSkills.filter((rs) => rs.skillLevel > 0).map((rs) => rs.skillName);

  const hasNullAttrForMode = Object.values(pts || {}).some((v) => v === null);
  const totalAttrForMode = hasNullAttrForMode
    ? null
    : Object.values(pts || {}).reduce((acc, v) => acc + (typeof v === 'number' ? v : 0), 0) + (Number(xpControl.modifierPoints) || 0);
  const totalSkillForMode =
    (Number(ml[0]) || 0)
    + (Number(ml[1]) || 0)
    + Object.values(skMap || {}).reduce((acc, v) => acc + (typeof v === 'number' ? v : 0), 0)
    + (Number(xpControl.skillPoints) || 0);

  const creationModeDetection = detectCharacterCreationMode({
    charLevel: lv,
    boostedCharacterForX4: header.boostedCharacterForX4,
    experiencePoints: xpControl.experiencePoints,
    money,
    maxUnlockedDifficulty: maxUnlockedInfo.value,
    totalAttr: totalAttrForMode,
    totalSkill: totalSkillForMode,
    rawSkillPaths,
    teleports,
  });

  const equipmentAuthenticity = summarizeEquipmentAuthenticity(equipmentDetail);
  const pointCapCheck = computePointCapCheck({
    platformHint: detectedPlatformHint,
    charLevel: lv,
    boostedCharacterForX4: header.boostedCharacterForX4,
    creationModeDetection,
    pts,
    unspentAttr: xpControl.modifierPoints,
    ml,
    sk: skMap,
    unspentSkill: xpControl.skillPoints,
  });

  return {
    build,
    meta: {
      playerName: header.myPlayerName,
      mySaveId: header.mySaveId,
      headerVersion: header.headerVersion,
      playerVersion: header.playerVersion,
      playerCharacterClass: header.playerCharacterClass,
      playerTexture: header.playerTexture,
      genderStatus: genderInfo.genderStatus,
      genderSource: genderInfo.genderSource,
      playerClassTag: header.playerClassTag,
      level: lv,
      currentDifficulty: diff,
      difficultyStatus,
      difficultySource,
      maxUnlockedDifficulty: maxUnlockedInfo.value,
      maxUnlockedDifficultyRaw: maxUnlockedInfo.raw,
      experiencePoints: xpControl.experiencePoints,
      money,
      teleports,
      unspentAttributePoints: xpControl.modifierPoints,
      unspentSkillPoints: xpControl.skillPoints,
      masteriesAllowed,
      skillReclamationPointsUsed,
      rawBio,
      rawSkillPaths,
      anomalousAttributes,
      hasAnomalousAttributes: anomalousAttributes.length > 0,
      boostedCharacterForX4: header.boostedCharacterForX4,
      creationModeDetection,
      tartarusDefeatedCount: header.tartarusDefeatedCount,
      detectedWcharBytes: cur.wcharBytes,
      detectedPlatformHint,
      equipmentFound,
      bioFound,
      ignoredSystemSkills,
      equipmentAuthenticity,
      pointCapCheck,
      mimerWisdom,
    },
    chaosRewards,
    activeSets,
    equipmentDetail,
    missingAffixes,
    unmatched,
    warnings,
  };
}

function isPlausibleMenuAscii(bytes, start, len) {
  for (let i = 0; i < len; i++) {
    const c = bytes[start + i];
    if (c < 0x20 || c > 0x7e) return false;
  }
  return true;
}

function isPlausibleGameName(bytes, start, len) {
  for (let i = 0; i < len; i++) {
    const c = bytes[start + i];
    if (c < 0x20 || c === 0x7f) return false;
  }
  return true;
}

export function parsePlayMenuMnu(bytes) {
  const buf = toUint8Array(bytes);
  if (buf.byteLength < 32) {
    throw new RangeError(`PlayMenu.mnu too short (${buf.byteLength} bytes)`);
  }
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const menuField0 = view.getInt32(0, true);
  const menuField1 = view.getInt32(4, true);
  const nameCharCount = view.getUint32(8, true);
  if (nameCharCount > 256) {
    throw new RangeError(`PlayMenu.mnu invalid playerName length ${nameCharCount} at offset 8`);
  }

  const tryWidth = width => {
    const nameBytesEnd = 12 + nameCharCount * width;
    if (nameBytesEnd + 4 > buf.byteLength) return null;

    const gameNameLen = view.getUint32(nameBytesEnd, true);
    if (gameNameLen > 256 || nameBytesEnd + 4 + gameNameLen + 4 > buf.byteLength) return null;
    if (!isPlausibleGameName(buf, nameBytesEnd + 4, gameNameLen)) return null;
    const gameName = decodeLatin1(buf, nameBytesEnd + 4, gameNameLen);

    const levelNameOff = nameBytesEnd + 4 + gameNameLen;
    const levelNameLen = view.getUint32(levelNameOff, true);
    if (levelNameLen > 512 || levelNameOff + 4 + levelNameLen + 12 > buf.byteLength) return null;
    if (!isPlausibleMenuAscii(buf, levelNameOff + 4, levelNameLen)) return null;
    const levelName = decodeLatin1(buf, levelNameOff + 4, levelNameLen);

    const afterLevel = levelNameOff + 4 + levelNameLen;
    const maxPlayers = view.getUint32(afterLevel, true);
    const levelRange = view.getUint32(afterLevel + 4, true);
    const difficultyOffset = afterLevel + 8;
    const difficulty = view.getUint32(difficultyOffset, true);

    if (maxPlayers > 64 || levelRange > 500 || difficulty > 2) return null;

    const playerName =
      width === 4
        ? decodeUtf32Le(buf, 12, nameCharCount)
        : decodeUtf16Le(buf, 12, nameCharCount);

    const score =
      (/\.map$/i.test(levelName) ? 4 : levelName.includes('/') ? 2 : 0) +
      (nameCharCount === 0 || !playerName.includes('\u0000') ? 2 : 0);

    return {
      score,
      menuField0,
      menuField1,
      playerName,
      gameName,
      levelName,
      levelNameOffset: levelNameOff,
      maxPlayers,
      levelRange,
      difficulty,
      difficultyOffset,
      detectedWcharBytes: width,
    };
  };

  const cand2 = tryWidth(2);
  const cand4 = tryWidth(4);
  let chosen = null;
  if (cand2 && cand4) {
    chosen = cand4.score > cand2.score ? cand4 : cand2;
  } else {
    chosen = cand2 || cand4;
  }

  if (!chosen) {
    throw new Error('Failed to parse PlayMenu.mnu binary layout');
  }

  const { score: _unused, ...result } = chosen;
  return result;
}

export function parseQuestTokenMyw(bytes) {
  const cur = new BinaryCursor(bytes);
  if (cur.len === 0) {
    throw new RangeError('Empty QuestToken.myw buffer');
  }

  let wrappedBeforeVersion = false;
  if (cur.peekKey() === 'begin_block') {
    readBeginBlock(cur);
    wrappedBeforeVersion = true;
  }

  if (cur.peekKey() !== 'versionNumber') {
    throw new RangeError(`Invalid QuestToken.myw header at offset ${cur.pos}: expected "versionNumber"`);
  }
  cur.readString(64);
  const versionNumber = cur.readI32();

  let hasOuterBlockAfterVersion = false;
  if (cur.peekKey() === 'begin_block') {
    readBeginBlock(cur);
    hasOuterBlockAfterVersion = true;
  }

  if (cur.peekKey() !== 'numberOfTriggerTokens') {
    throw new RangeError(
      `Truncated or invalid QuestToken.myw header at offset ${cur.pos}: expected "numberOfTriggerTokens"`
    );
  }
  cur.readString(64);
  const expectedCount = cur.readI32();
  if (expectedCount < 0 || expectedCount > 1000000) {
    throw new RangeError(`Invalid numberOfTriggerTokens=${expectedCount} at offset ${cur.pos - 4}`);
  }

  const tokens = [];
  for (let i = 0; i < expectedCount; i++) {
    if (cur.remaining() <= 0) {
      throw new RangeError(`Truncated QuestToken.myw: expected ${expectedCount} tokens, got ${i}`);
    }
    readBeginBlock(cur);
    let name = '';
    let expectedFileRefs = null;
    const fileReferences = [];
    let sawEndBlock = false;

    while (cur.remaining() > 0) {
      const pk = cur.peekKey();
      if (pk === 'end_block') {
        readEndBlock(cur);
        sawEndBlock = true;
        break;
      }
      const k = cur.readString(64);
      if (k === 'name') {
        name = cur.readString(512);
      } else if (k === 'fileReferenceCount') {
        expectedFileRefs = cur.readI32();
        if (expectedFileRefs < 0 || expectedFileRefs > 10000) {
          throw new RangeError(`Invalid fileReferenceCount=${expectedFileRefs} at offset ${cur.pos - 4}`);
        }
      } else if (k === 'fileReference') {
        fileReferences.push(cur.readString(512));
      } else {
        throw new Error(`Unexpected key "${k}" inside QuestToken.myw token #${i} at offset ${cur.pos}`);
      }
    }

    if (!sawEndBlock) {
      throw new RangeError(`Unterminated token #${i} in QuestToken.myw at offset ${cur.pos}`);
    }
    if (expectedFileRefs !== null && fileReferences.length !== expectedFileRefs) {
      throw new RangeError(
        `Token #${i} ("${name}") fileReference count mismatch: expected ${expectedFileRefs}, got ${fileReferences.length}`
      );
    }
    tokens.push({ name, fileReferences });
  }

  if (hasOuterBlockAfterVersion) {
    readEndBlock(cur);
  }
  if (wrappedBeforeVersion && cur.peekKey() === 'end_block') {
    readEndBlock(cur);
  }

  if (cur.remaining() !== 0) {
    throw new RangeError(
      `Unexpected ${cur.remaining()} trailing byte(s) in QuestToken.myw at offset ${cur.pos}`
    );
  }

  return {
    versionNumber,
    expectedCount,
    tokenCount: tokens.length,
    tokens,
    tokenSet: new Set(tokens.map(t => t.name.toLowerCase()).filter(Boolean)),
    bytesConsumed: cur.pos,
    fileLength: cur.len,
    eof: cur.remaining() === 0,
  };
}

function readGameNameMd5(cur) {
  readExpectedKey(cur, 'md5ChunkCount');
  const n = cur.readI32();
  if (n < 0 || n > 64) {
    throw new RangeError(`Invalid md5ChunkCount=${n} at offset ${cur.pos - 4}`);
  }
  const parts = [];
  for (let i = 0; i < n; i++) {
    readExpectedKey(cur, 'md5Chunk');

    const raw4 = cur.readBytes(4);
    for (let j = 0; j < 4; j++) {
      parts.push(raw4[j].toString(16).padStart(2, '0'));
    }
  }
  return parts.join('');
}

export function parseQuestMyw(bytes) {
  const cur = new BinaryCursor(bytes);
  if (cur.len === 0) {
    throw new RangeError('Empty Quest.myw buffer');
  }

  const triggers = [];
  const rewards = [];

  readBeginBlock(cur);
  readExpectedKey(cur, 'numberOfTriggers');
  const numTriggers = cur.readI32();
  if (numTriggers < 0 || numTriggers > 1000000) {
    throw new RangeError(`Invalid numberOfTriggers=${numTriggers} at offset ${cur.pos - 4}`);
  }

  for (let i = 0; i < numTriggers; i++) {
    if (cur.remaining() <= 0) {
      throw new RangeError(`Truncated Quest.myw triggers: expected ${numTriggers}, got ${i}`);
    }
    readExpectedKey(cur, 'questName');
    const questMd5 = readGameNameMd5(cur);
    readExpectedKey(cur, 'stepIdx');
    const stepIdx = cur.readI32();
    readExpectedKey(cur, 'triggerIdx');
    const triggerIdx = cur.readI32();
    readExpectedKey(cur, 'target');
    const target = cur.readU32();
    triggers.push({ questMd5, stepIdx, triggerIdx, target });
  }
  readEndBlock(cur);

  let numRewardsOffset = null;
  if (cur.remaining() > 0) {
    readBeginBlock(cur);
    numRewardsOffset = cur.pos;
    readExpectedKey(cur, 'numRewards');
    const numRewards = cur.readI32();
    if (numRewards < 0 || numRewards > 1000000) {
      throw new RangeError(`Invalid numRewards=${numRewards} at offset ${cur.pos - 4}`);
    }

    for (let i = 0; i < numRewards; i++) {
      if (cur.remaining() <= 0) {
        throw new RangeError(`Truncated Quest.myw rewards: expected ${numRewards}, got ${i}`);
      }
      readExpectedKey(cur, 'questName');
      const questMd5 = readGameNameMd5(cur);
      readExpectedKey(cur, 'region');
      const region = cur.readI32();
      readExpectedKey(cur, 'locationTag');
      const locationTag = cur.readString(512);
      readExpectedKey(cur, 'titleTag');
      const titleTag = cur.readString(512);
      readExpectedKey(cur, 'text');
      const text = cur.readWString();
      rewards.push({ questMd5, region, locationTag, titleTag, text });
    }
    readEndBlock(cur);
  }

  if (cur.remaining() !== 0) {
    throw new RangeError(
      `Unexpected ${cur.remaining()} trailing byte(s) in Quest.myw at offset ${cur.pos}`
    );
  }

  return {
    triggers,
    rewards,
    triggerCount: triggers.length,
    rewardCount: rewards.length,
    numRewardsOffset,
    titleTagSet: new Set(rewards.map(r => r.titleTag.toLowerCase()).filter(Boolean)),
    detectedWcharBytes: cur.wcharBytes,
    bytesConsumed: cur.pos,
    fileLength: cur.len,
    eof: cur.remaining() === 0,
  };
}

const DIFF_KEYS = ['normal', 'epic', 'legendary'];

function normalizeInputFiles(input) {
  if (!Array.isArray(input)) {
    return {
      playerChr: input.playerChr || null,
      questFiles: input.questFiles || {},
      playMenuMnu: input.playMenuMnu || null,
      playMenuPath: input.playMenuPath || (input.playMenuMnu ? 'PlayMenu.mnu' : null),
    };
  }
  let playerChr = null;
  const questFiles = {};
  let playMenuMnu = null;
  let playMenuPath = null;
  let playMenuIsMain = false;

  for (const entry of input) {
    if (!entry || !entry.path || !entry.bytes) continue;
    const rawPath = String(entry.path).replace(/\\/g, '/');
    const p = rawPath.toLowerCase();
    if (p.includes('/backup/') || p.startsWith('backup/')) continue;

    if (p === 'player.chr' || p.endsWith('/player.chr')) {
      playerChr = entry.bytes;
      continue;
    }
    if (p === 'playmenu.mnu' || p.endsWith('/playmenu.mnu')) {
      const isMain = p.includes('/main/playmenu.mnu') || p === 'main/playmenu.mnu';
      if (!playMenuMnu || (isMain && !playMenuIsMain)) {
        playMenuMnu = entry.bytes;
        playMenuPath = rawPath;
        playMenuIsMain = isMain;
      }
      continue;
    }
    for (const dName of DIFF_KEYS) {
      if (p.includes(`/${dName}/quest.myw`) || p === `${dName}/quest.myw`) {
        questFiles[dName] = questFiles[dName] || {};
        questFiles[dName].questMyw = entry.bytes;
      } else if (p.includes(`/${dName}/questtoken.myw`) || p === `${dName}/questtoken.myw`) {
        questFiles[dName] = questFiles[dName] || {};
        questFiles[dName].questTokenMyw = entry.bytes;
      }
    }
  }
  return { playerChr, questFiles, playMenuMnu, playMenuPath };
}

export function importCharacterSave(input, D, options = {}) {
  const { playerChr, questFiles, playMenuMnu, playMenuPath } = normalizeInputFiles(input);
  if (!playerChr) {
    throw new Error('Missing Player.chr bytes');
  }

  const hasRagnarok = options && options.hasRagnarok !== undefined
    ? Boolean(options.hasRagnarok)
    : (!Array.isArray(input) && input && input.hasRagnarok !== undefined ? Boolean(input.hasRagnarok) : true);

  const lookup = buildSiteLookup(D);
  const parsed = parsePlayerChr(playerChr, D, { ...options, hasRagnarok, _deferExternalMimerWarning: true });

  const playMenuInfo = {
    provided: !!playMenuMnu,
    path: playMenuPath,
    status: playMenuMnu ? 'error' : 'missing',
    playerName: null,
    difficulty: null,
    levelName: null,
    matchesCharacter: false,
    applied: false,
    error: null,
  };

  if (playMenuMnu) {
    try {
      const pm = parsePlayMenuMnu(playMenuMnu);
      playMenuInfo.status = 'ok';
      playMenuInfo.playerName = pm.playerName;
      playMenuInfo.difficulty = pm.difficulty;
      playMenuInfo.levelName = pm.levelName;

      const charNorm = normalizeCharacterName(parsed.meta.playerName);
      const pmNorm = normalizeCharacterName(pm.playerName);
      playMenuInfo.matchesCharacter = !!charNorm && !!pmNorm && charNorm === pmNorm;

      if (parsed.build.diff === null) {
        if (playMenuInfo.matchesCharacter) {
          parsed.build.diff = pm.difficulty;
          parsed.meta.currentDifficulty = pm.difficulty;
          parsed.meta.difficultyStatus = 'known';
          parsed.meta.difficultySource = 'playMenu.mnu';
          playMenuInfo.applied = true;
        } else {
          parsed.warnings.push(
            `PlayMenu.mnu was provided but belongs to character "${pm.playerName}" (does not match "${parsed.meta.playerName}"); difficulty remains unknown (null).`
          );
        }
      }
    } catch (err) {
      playMenuInfo.status = 'error';
      playMenuInfo.error = err && err.message ? err.message : String(err);
      parsed.warnings.push(`Failed to parse PlayMenu.mnu: ${playMenuInfo.error}`);
    }
  }

  parsed.meta.playMenu = playMenuInfo;
  if (parsed.build.diff === null) {
    const maxDesc =
      parsed.meta.maxUnlockedDifficulty !== null
        ? ` (maxUnlockedDifficulty=${parsed.meta.maxUnlockedDifficulty})`
        : '';
    parsed.warnings.push(
      `Current difficulty is unknown (null): PC Player.chr does not store currentDifficulty and no matching PlayMenu.mnu was applied${maxDesc}.`
    );
  }

  const qrSet = new Set(parsed.build.qr);
  const passiveFromPlayerChr = [...qrSet].filter(
    qi => lookup.D.sim.qr[qi]?.g === 'q'
      && !String(lookup.D.sim.qr[qi]?.p || '').startsWith('quest:')
      && !MIMER_WISDOM_PATH_SET.has(normalizeRecordPath(lookup.D.sim.qr[qi]?.p || ''))
  );
  const byDifficulty = {};
  const parsedByDiff = {};
  const difficultiesLoaded = [];
  const difficultiesWithErrors = [];
  let externalQuestFilesProvided = false;
  let hasQuestErrors = false;

  for (let dIdx = 0; dIdx < DIFF_KEYS.length; dIdx++) {
    const dName = DIFF_KEYS[dIdx];
    const qf = questFiles[dName] || {};

    const diffStatus = {
      questMyw: {
        status: 'missing',
        triggerCount: null,
        rewardCount: null,
        detectedWcharBytes: null,
        bytesConsumed: null,
        error: null,
      },
      questTokenMyw: {
        status: 'missing',
        versionNumber: null,
        tokenCount: null,
        bytesConsumed: null,
        error: null,
      },
    };

    let parsedQuest = null;
    let parsedTokens = null;
    let anyProvided = false;
    let anyOk = false;
    let anyError = false;

    if (qf.questMyw) {
      anyProvided = true;
      externalQuestFilesProvided = true;
      try {
        parsedQuest = parseQuestMyw(qf.questMyw);
        diffStatus.questMyw = {
          status: 'ok',
          triggerCount: parsedQuest.triggerCount,
          rewardCount: parsedQuest.rewardCount,
          detectedWcharBytes: parsedQuest.detectedWcharBytes,
          bytesConsumed: parsedQuest.bytesConsumed,
          error: null,
        };
        anyOk = true;
      } catch (err) {
        anyError = true;
        hasQuestErrors = true;
        const msg = err && err.message ? err.message : String(err);
        diffStatus.questMyw = {
          status: 'error',
          triggerCount: null,
          rewardCount: null,
          detectedWcharBytes: null,
          bytesConsumed: null,
          error: msg,
        };
        parsed.warnings.push(`Failed to parse ${dName}/Quest.myw: ${msg}`);
      }
    }

    if (qf.questTokenMyw) {
      anyProvided = true;
      externalQuestFilesProvided = true;
      try {
        parsedTokens = parseQuestTokenMyw(qf.questTokenMyw);
        diffStatus.questTokenMyw = {
          status: 'ok',
          versionNumber: parsedTokens.versionNumber,
          tokenCount: parsedTokens.tokenCount,
          bytesConsumed: parsedTokens.bytesConsumed,
          error: null,
        };
        anyOk = true;
      } catch (err) {
        anyError = true;
        hasQuestErrors = true;
        const msg = err && err.message ? err.message : String(err);
        diffStatus.questTokenMyw = {
          status: 'error',
          versionNumber: null,
          tokenCount: null,
          bytesConsumed: null,
          error: msg,
        };
        parsed.warnings.push(`Failed to parse ${dName}/QuestToken.myw: ${msg}`);
      }
    }

    if (anyProvided && anyOk) difficultiesLoaded.push(dName);
    if (anyError) difficultiesWithErrors.push(dName);

    byDifficulty[dName] = diffStatus;
    parsedByDiff[dName] = { parsedQuest, parsedTokens };
  }

  const pointRewardsFromExternal = [];
  const pointRewardStatus = [];
  const summary = { claimed: 0, notClaimed: 0, unknown: 0, error: 0 };
  let claimedQuestAttr = 0;
  let claimedQuestSkill = 0;
  const maxUnlocked = parsed.meta.maxUnlockedDifficulty !== null ? parsed.meta.maxUnlockedDifficulty : 2;
  let allUnlockedVerified = true;

  for (let dIdx = 0; dIdx < DIFF_KEYS.length; dIdx++) {
    const dName = DIFF_KEYS[dIdx];
    const diffStatus = byDifficulty[dName];
    const { parsedQuest, parsedTokens } = parsedByDiff[dName];

    for (const rule of QUEST_POINT_RULES) {
      if (!rule.diffs.includes(dIdx)) continue;

      const key = `quest:${rule.qst}:${rule.kind}:${dIdx}`.toLowerCase();
      const qi = lookup.qrByQuestKey.get(key);
      const evalRes = evaluateQuestPointRule(rule, {
        parsedQuest,
        parsedTokens,
        questMywStatus: diffStatus.questMyw.status,
        questTokenMywStatus: diffStatus.questTokenMyw.status,
      });
      const { status, matchedBy, sourcesChecked } = evalRes;

      if (status === 'claimed') {
        summary.claimed++;
        if (rule.kind === 'a') claimedQuestAttr += rule.points || 2;
        else claimedQuestSkill += rule.points || 2;
        if (qi !== undefined) {
          qrSet.add(qi);
          pointRewardsFromExternal.push({
            qrIndex: qi,
            difficulty: dIdx,
            difficultyName: dName,
            qst: rule.qst,
            matchedBy,
          });
        }
      } else if (status === 'not_claimed') {
        summary.notClaimed++;
      } else if (status === 'error') {
        summary.error++;
        if (dIdx <= maxUnlocked) allUnlockedVerified = false;
      } else {
        summary.unknown++;
        if (dIdx <= maxUnlocked) allUnlockedVerified = false;
      }

      pointRewardStatus.push({
        qrIndex: qi ?? null,
        difficulty: dIdx,
        difficultyName: dName,
        qst: rule.qst,
        kind: rule.kind,
        status,
        matchedBy,
        sourcesChecked,
      });
    }
  }

  if (!externalQuestFilesProvided) {
    parsed.warnings.push(
      'External quest files (Quest.myw / QuestToken.myw) not provided: 28 attribute/skill-point quest rewards are marked "unknown" (not "not_claimed").'
    );
  }

  const mimerWisdom = evaluateMimerWisdom({
    platformHint: parsed.meta.detectedPlatformHint,
    maxUnlockedDifficulty: parsed.meta.maxUnlockedDifficulty,
    boostedCharacterForX4: parsed.meta.boostedCharacterForX4,
    hasRagnarok,
    parsedByDiff,
    byDifficulty,
    lookup,
  });
  for (const item of mimerWisdom.items) {
    if (item.qrIndex === null) continue;
    if (item.status === 'claimed') qrSet.add(item.qrIndex);
    else qrSet.delete(item.qrIndex);
  }
  if (mimerWisdom.hint) {
    parsed.warnings.push(mimerWisdom.hint);
  }
  parsed.meta.mimerWisdom = mimerWisdom;
  const mimerWisdomPatched = mimerWisdom.platform === 'mobile' ? null : evaluateMimerWisdom({
    platformHint: 'mobile',
    maxUnlockedDifficulty: parsed.meta.maxUnlockedDifficulty,
    boostedCharacterForX4: parsed.meta.boostedCharacterForX4,
    hasRagnarok,
    parsedByDiff,
    byDifficulty,
    lookup,
  });

  parsed.build.qr = [...qrSet].sort((a, b) => a - b);

  if (externalQuestFilesProvided && allUnlockedVerified) {
    const refinedMode = detectCharacterCreationMode({
      charLevel: parsed.meta.level,
      boostedCharacterForX4: parsed.meta.boostedCharacterForX4,
      experiencePoints: parsed.meta.experiencePoints,
      money: parsed.meta.money,
      maxUnlockedDifficulty: parsed.meta.maxUnlockedDifficulty,
      totalAttr: parsed.meta.pointCapCheck.totalAttr,
      totalSkill: parsed.meta.pointCapCheck.totalSkill,
      rawSkillPaths: parsed.meta.rawSkillPaths,
      teleports: parsed.meta.teleports,
      externalQuestCheck: {
        allUnlockedVerified: true,
        claimedAttr: claimedQuestAttr,
        claimedSkill: claimedQuestSkill,
      },
    });
    parsed.meta.creationModeDetection = refinedMode;
    parsed.meta.pointCapCheck = computePointCapCheck({
      platformHint: parsed.meta.detectedPlatformHint,
      charLevel: parsed.meta.level,
      boostedCharacterForX4: parsed.meta.boostedCharacterForX4,
      creationModeDetection: refinedMode,
      pts: parsed.build.pts,
      unspentAttr: parsed.meta.unspentAttributePoints,
      ml: parsed.build.ml,
      sk: parsed.build.sk,
      unspentSkill: parsed.meta.unspentSkillPoints,
    });
  }

  const chaosGroups = {};
  for (const cr of parsed.chaosRewards) {
    const gk = `${cr.difficulty}:${cr.dungeon}`;
    chaosGroups[gk] = cr;
  }

  const questReport = {
    passiveFromPlayerChr,
    pointRewardsFromExternal,
    pointRewardStatus,
    mimerWisdom,
    mimerWisdomPatched,
    summary,
    byDifficulty,
    difficultiesLoaded,
    difficultiesWithErrors,
    externalQuestFilesProvided,
    hasErrors: hasQuestErrors,
  };

  return {
    moduleVersion: MODULE_VERSION,
    build: parsed.build,
    meta: parsed.meta,
    quests: questReport,
    chaosDungeons: {
      claimedCount: parsed.chaosRewards.length,
      groups: chaosGroups,
      items: parsed.chaosRewards,
    },
    activeSets: parsed.activeSets,
    equipmentDetail: parsed.equipmentDetail,
    equipmentAuthenticity: parsed.meta.equipmentAuthenticity,
    pointCapCheck: parsed.meta.pointCapCheck,
    creationModeDetection: parsed.meta.creationModeDetection,
    ignoredSystemSkills: parsed.meta.ignoredSystemSkills,
    missingAffixes: parsed.missingAffixes,
    unmatched: parsed.unmatched,
    warnings: parsed.warnings,
  };
}
