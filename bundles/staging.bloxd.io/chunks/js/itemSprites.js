export const id = 51;
export const ids = [51];
export const modules = {
  55565: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      particleItemSprite: () => GI,
      particleItemUrl: () => uI
    });
    const AI = ["67", "67_projectile_base", "67_projectile_boosted", "AK-47", "AWP", "Block-19", "DMR", "Deagle", "Double-barreled", "FMR", "GPMG", "M16", "M1911", "MP40", "Mini Izu", "Minigun", "SKAR", "Striker-12", "TAR-21", "VSR", "abyss_carp", "acorn", "acorn_jelly", "active_radar", "advanced_coupler", "aether_minnow", "allium", "alpha_moon_strongfish", "amethite", "amethite_axe", "amethite_boomerang", "amethite_boots", "amethite_bow", "amethite_bow_charging_2", "amethite_bow_charging_3", "amethite_bow_charging_4", "amethite_chestplate", "amethite_club", "amethite_crossbow", "amethite_crossbow_charged", "amethite_crossbow_charging_2", "amethite_crossbow_charging_3", "amethite_crossbow_charging_4", "amethite_dagger", "amethite_fragment", "amethite_gauntlets", "amethite_helmet", "amethite_hoe", "amethite_leggings", "amethite_mace", "amethite_pickaxe", "amethite_shovel", "amethite_spear", "amethite_sword", "amethite_whip", "ammo", "amphibious_buggy", "apple", "arc_caster", "armored_car", "armoured_searobin", "arrow", "artisan_axe", "artisan_bench", "artisan_shears", "ash_lionfish", "aspen_door", "aspen_fence", "aspen_fence_gate", "aspen_item_pedestal", "aspen_sapling", "aspen_trapdoor", "astral_blade", "astral_boots", "astral_bow", "astral_bow_charging_2", "astral_bow_charging_3", "astral_bow_charging_4", "astral_chestplate", "astral_club", "astral_crossbow", "astral_crossbow_charged", "astral_crossbow_charging_2", "astral_crossbow_charging_3", "astral_crossbow_charging_4", "astral_dagger", "astral_gauntlets", "astral_guard", "astral_handle", "astral_helmet", "astral_leggings", "astral_mace", "astral_shard", "astral_spear", "astral_staff", "astral_sword", "astral_whip", "aura_xp_arrow", "aura_xp_fragment", "aura_xp_orb", "aura_xp_potion", "auto_miner", "autominer_lunite", "autumn_fern", "azure_bluet", "baked_potato", "ball", "bamboo_catfish", "banana", "banana_seeds", "bandolier", "banner_black", "banner_blue", "banner_brown", "banner_cyan", "banner_draugr", "banner_gray", "banner_green", "banner_light_blue", "banner_light_gray", "banner_lime", "banner_magenta", "banner_orange", "banner_pink", "banner_purple", "banner_rainbow", "banner_red", "banner_skull", "banner_white", "banner_yellow", "barefrost_toothfish", "barnaclejaw", "basalt_pipefish", "bear_spawn_orb", "bear_spawner_block_icon", "beef_stew", "beetroot", "beetroot_seeds", "bin", "biomass", "black_balloon", "black_bed", "black_directional_arrow", "black_heavy_paintball_gun", "black_ice_rod", "black_kart", "black_paint_bow", "black_paint_bow_charging_2", "black_paint_bow_charging_3", "black_paint_bow_charging_4", "black_paintball", "black_paintball_gun", "black_popup_tower", "black_strongbed", "blackfin_icefish", "blackfire_fuel_cell", "blackwater_bream", "blackwater_leviathan", "blinding_pebble", "blue_balloon", "blue_bed", "blue_directional_arrow", "blue_heavy_paintball_gun", "blue_kart", "blue_orchid", "blue_paint_bow", "blue_paint_bow_charging_2", "blue_paint_bow_charging_3", "blue_paint_bow_charging_4", "blue_paintball", "blue_paintball_gun", "blue_popup_tower", "blue_present", "blue_strongbed", "blueberry_bush_stage0", "blueberry_bush_stage1", "blueberry_bush_stage2", "board", "bombfish", "bone", "bone_antlers_icon", "bone_meal", "boned_sturgeon", "book", "boomerang_fish", "boulder_bass", "bouncy_bomb", "bowl", "bowl_of_cranberries_1", "bowl_of_cranberries_2", "bowl_of_cranberries_3", "bowl_of_cranberries_4", "bowl_of_rice", "brain_rot_arrow", "brain_rot_potion", "bread", "brimstone_spikefish", "brood_sac", "brown_balloon", "brown_bed", "brown_directional_arrow", "brown_heavy_paintball_gun", "brown_kart", "brown_mushroom", "brown_paint_bow", "brown_paint_bow_charging_2", "brown_paint_bow_charging_3", "brown_paint_bow_charging_4", "brown_paintball", "brown_paintball_gun", "brown_popup_tower", "brown_strongbed", "bucket", "bull_shark", "camel_painting", "camel_spawn_orb", "camel_spawner_block_icon", "carbon_rod", "carpet_black_icon", "carpet_blue_icon", "carpet_brown_icon", "carpet_cyan_icon", "carpet_gray_icon", "carpet_green_icon", "carpet_light_blue_icon", "carpet_light_gray_icon", "carpet_lime_icon", "carpet_magenta_icon", "carpet_orange_icon", "carpet_pink_icon", "carpet_purple_icon", "carpet_red_icon", "carpet_white_icon", "carpet_yellow_icon", "carrot", "carrot_seeds", "catnip", "caught_bear_default", "caught_camel_brown", "caught_camel_default", "caught_cave_golem_default", "caught_cave_golem_iron", "caught_cow_cream", "caught_cow_default", "caught_crone_default", "caught_deer_default", "caught_diamond_goofy_golem_bare", "caught_diamond_goofy_golem_default", "caught_diamond_goofy_golem_flaking", "caught_diamond_goofy_golem_patchy", "caught_diamond_goofy_golem_shedding", "caught_diamond_goofy_golem_stone", "caught_diamond_guardian_default", "caught_draugr_huntress_default", "caught_draugr_knight_default", "caught_draugr_reaver_default", "caught_draugr_skeleton_default", "caught_draugr_warper_default", "caught_draugr_zombie_default", "caught_draugr_zombie_longHairChestplate", "caught_draugr_zombie_longHairClothed", "caught_draugr_zombie_shortHairClothed", "caught_fish", "caught_frost_golem_default", "caught_frost_skeleton_default", "caught_frost_wraith_default", "caught_frost_zombie_default", "caught_frost_zombie_longHairChestplate", "caught_frost_zombie_shortHairClothed", "caught_gold_goofy_golem_bare", "caught_gold_goofy_golem_default", "caught_gold_goofy_golem_flaking", "caught_gold_goofy_golem_patchy", "caught_gold_goofy_golem_shedding", "caught_gold_goofy_golem_stone", "caught_gold_guardian_default", "caught_gold_watermelon_stag_default", "caught_gorilla_default", "caught_horse_black", "caught_horse_brown", "caught_horse_cream", "caught_horse_default", "caught_iron_goofy_golem_bare", "caught_iron_goofy_golem_default", "caught_iron_goofy_golem_flaking", "caught_iron_goofy_golem_patchy", "caught_iron_goofy_golem_shedding", "caught_iron_goofy_golem_stone", "caught_iron_guardian_default", "caught_magma_golem_default", "caught_moonstone_goofy_golem_bare", "caught_moonstone_goofy_golem_default", "caught_moonstone_goofy_golem_flaking", "caught_moonstone_goofy_golem_patchy", "caught_moonstone_goofy_golem_shedding", "caught_moonstone_goofy_golem_stone", "caught_moonstone_guardian_default", "caught_pig_default", "caught_sheep_default", "caught_slime_default", "caught_spirit_bear_default", "caught_spirit_golem_default", "caught_spirit_gorilla_default", "caught_spirit_stag_default", "caught_spirit_wolf_default", "caught_stag_default", "caught_stalker_crimson", "caught_stalker_default", "caught_stalker_frost", "caught_stalker_void", "caught_tiki_terror_default", "caught_tiki_terror_titan", "caught_tiki_terror_tormentor", "caught_tiki_terror_tyrant", "caught_wildcat_black", "caught_wildcat_calico", "caught_wildcat_default", "caught_wildcat_grey", "caught_wildcat_leopard", "caught_wildcat_siamese", "caught_wildcat_tabby", "caught_wolf_brown", "caught_wolf_default", "caught_wolf_grey", "caught_wolf_spectral", "caught_wolf_white", "cauliflower_plant_stage0", "cauliflower_plant_stage1", "cauliflower_plant_stage2", "cave_golem_spawn_orb", "cave_golem_spawner_block_icon", "cedar_door", "cedar_fence", "cedar_fence_gate", "cedar_item_pedestal", "cedar_sapling", "cedar_trapdoor", "channel_sawfish", "chaos_potion", "charcoal", "cheese", "cherry", "cherry_door", "cherry_fence", "cherry_fence_gate", "cherry_item_pedestal", "cherry_sapling", "cherry_trapdoor", "chicken", "chili_pepper", "chili_pepper_seeds", "choir_bell", "chunk_map", "cinder_leviathan", "city_mini", "clock_gold_early_day", "clock_gold_early_night", "clock_gold_late_day", "clock_gold_late_night", "clock_gold_midday", "clock_gold_midnight", "clock_gold_sunrise", "clock_gold_sunset", "clock_wood_early_day", "clock_wood_early_night", "clock_wood_late_day", "clock_wood_late_night", "clock_wood_midday", "clock_wood_midnight", "clock_wood_sunrise", "clock_wood_sunset", "coal", "coastal_mullet", "cobweb", "coconut", "coelacanth", "coffee_plant_stage0", "coffee_plant_stage1", "coffee_plant_stage2", "coleslaw", "comet_beacon", "comet_core", "comet_shard", "compass", "compass_dir_10", "compass_dir_11", "compass_dir_12", "compass_dir_2", "compass_dir_3", "compass_dir_4", "compass_dir_5", "compass_dir_6", "compass_dir_7", "compass_dir_8", "compass_dir_9", "containment_plate", "cooked_mutton", "cooked_porkchop", "cooked_venison", "copper_bar", "copper_grit", "copper_wire", "core_tier_2", "core_tier_3", "core_tier_4", "core_tier_5", "corn", "corn_seeds", "cornbread", "cornflower", "cotton", "cotton_seeds", "cow_painting", "cow_spawn_orb", "cow_spawner_block_icon", "cows_milk", "cracked_coconut", "cranberries", "crone_spawn_orb", "crone_spawner_block_icon", "crowned_flame_angelfish", "crystal", "crystalized_wheatfish", "cursed_rod", "cursemetal_boots", "cursemetal_chestplate", "cursemetal_gauntlets", "cursemetal_helmet", "cursemetal_leggings", "cyan_balloon", "cyan_bed", "cyan_directional_arrow", "cyan_heavy_paintball_gun", "cyan_kart", "cyan_paint_bow", "cyan_paint_bow_charging_2", "cyan_paint_bow_charging_3", "cyan_paint_bow_charging_4", "cyan_paintball", "cyan_paintball_gun", "cyan_popup_tower", "cyan_strongbed", "dandelion", "dangling_rope", "dangling_vine", "darter", "darter_shadow", "date_pudding", "dates", "dead_bush", "deep_sea_rod", "deepbite_drill_tip", "deepwater_lanternfish", "deer_painting", "deer_spawn_orb", "deer_spawner_block_icon", "defense_arrow", "defense_potion", "deposit_seed_coal", "deposit_seed_copper", "deposit_seed_gold", "deposit_seed_iron", "deposit_seed_stone", "deposit_seed_uranium", "deposit_seed_voltite", "diamond", "diamond_axe", "diamond_blade", "diamond_boomerang", "diamond_boots", "diamond_bow", "diamond_bow_charging_2", "diamond_bow_charging_3", "diamond_bow_charging_4", "diamond_chestplate", "diamond_club", "diamond_crossbow", "diamond_crossbow_charged", "diamond_crossbow_charging_2", "diamond_crossbow_charging_3", "diamond_crossbow_charging_4", "diamond_dagger", "diamond_enchanting_table", "diamond_fragment", "diamond_gauntlets", "diamond_goofy_golem_spawn_orb", "diamond_goofy_golem_spawner_block_icon", "diamond_guard", "diamond_guardian_spawn_orb", "diamond_guardian_spawner_block_icon", "diamond_handle", "diamond_helmet", "diamond_hoe", "diamond_key", "diamond_leggings", "diamond_mace", "diamond_pickaxe", "diamond_shovel", "diamond_spear", "diamond_sword", "diamond_trophy", "diamond_whip", "doom_crest", "doom_rivet", "double_jump_arrow", "double_jump_potion", "draugr_huntress_spawn_orb", "draugr_huntress_spawner_block_icon", "draugr_knight_spawn_orb", "draugr_knight_spawner_block_icon", "draugr_reaver_spawn_orb", "draugr_reaver_spawner_block_icon", "draugr_rod", "draugr_skeleton_spawn_orb", "draugr_skeleton_spawner_block_icon", "draugr_warper_spawn_orb", "draugr_warper_spawner_block_icon", "draugr_zombie_spawn_orb", "draugr_zombie_spawner_block_icon", "driftice_capelin", "driftwood_catfish", "dusk_moss", "eagle_ray", "egg", "eldertide_leviathan", "electric_eel", "ellie_fish", "ember_chub", "embermark_wrasse", "empty_bottle", "empty_fuel_cell", "empty_spawner_block_icon", "eviota_vader", "explosive_paint_black", "explosive_paint_blue", "explosive_paint_brown", "explosive_paint_cyan", "explosive_paint_gray", "explosive_paint_green", "explosive_paint_light_blue", "explosive_paint_light_gray", "explosive_paint_lime", "explosive_paint_magenta", "explosive_paint_orange", "explosive_paint_pink", "explosive_paint_purple", "explosive_paint_quick_black", "explosive_paint_quick_blue", "explosive_paint_quick_brown", "explosive_paint_quick_cyan", "explosive_paint_quick_gray", "explosive_paint_quick_green", "explosive_paint_quick_light_blue", "explosive_paint_quick_light_gray", "explosive_paint_quick_lime", "explosive_paint_quick_magenta", "explosive_paint_quick_orange", "explosive_paint_quick_pink", "explosive_paint_quick_purple", "explosive_paint_quick_red", "explosive_paint_quick_white", "explosive_paint_quick_yellow", "explosive_paint_red", "explosive_paint_seeking_black", "explosive_paint_seeking_blue", "explosive_paint_seeking_brown", "explosive_paint_seeking_cyan", "explosive_paint_seeking_gray", "explosive_paint_seeking_green", "explosive_paint_seeking_light_blue", "explosive_paint_seeking_light_gray", "explosive_paint_seeking_lime", "explosive_paint_seeking_magenta", "explosive_paint_seeking_orange", "explosive_paint_seeking_pink", "explosive_paint_seeking_purple", "explosive_paint_seeking_red", "explosive_paint_seeking_white", "explosive_paint_seeking_yellow", "explosive_paint_sticky_black", "explosive_paint_sticky_blue", "explosive_paint_sticky_brown", "explosive_paint_sticky_cyan", "explosive_paint_sticky_gray", "explosive_paint_sticky_green", "explosive_paint_sticky_light_blue", "explosive_paint_sticky_light_gray", "explosive_paint_sticky_lime", "explosive_paint_sticky_magenta", "explosive_paint_sticky_orange", "explosive_paint_sticky_pink", "explosive_paint_sticky_purple", "explosive_paint_sticky_red", "explosive_paint_sticky_white", "explosive_paint_sticky_yellow", "explosive_paint_white", "explosive_paint_yellow", "extractor_pipe", "f1_racer", "fallen_pine_cone", "fatBrownMushroom", "fatRedMushroom", "fertiliser", "filter_pipe", "fireball", "firecracker", "firecracker_black", "firecracker_blue", "firecracker_brown", "firecracker_cyan", "firecracker_gray", "firecracker_green", "firecracker_light_blue", "firecracker_light_gray", "firecracker_lime", "firecracker_magenta", "firecracker_orange", "firecracker_pebble", "firecracker_pebble_black", "firecracker_pebble_blue", "firecracker_pebble_brown", "firecracker_pebble_cyan", "firecracker_pebble_gray", "firecracker_pebble_green", "firecracker_pebble_light_blue", "firecracker_pebble_light_gray", "firecracker_pebble_lime", "firecracker_pebble_magenta", "firecracker_pebble_orange", "firecracker_pebble_pink", "firecracker_pebble_purple", "firecracker_pebble_rainbow", "firecracker_pebble_red", "firecracker_pebble_white", "firecracker_pebble_yellow", "firecracker_pink", "firecracker_purple", "firecracker_rainbow", "firecracker_red", "firecracker_white", "firecracker_yellow", "fish_fillet", "fish_n_chips", "flashlight", "floor_creator", "fluid_pipe", "flywheel", "focus_lens", "football", "frag_grenade", "fried_rice", "frost_golem_spawn_orb", "frost_golem_spawner_block_icon", "frost_herring", "frost_rod", "frost_shard", "frost_skeleton_spawn_orb", "frost_skeleton_spawner_block_icon", "frost_wolf_eel", "frost_wraith_spawn_orb", "frost_wraith_spawner_block_icon", "frost_zombie_spawn_orb", "frost_zombie_spawner_block_icon", "frostpaint_notie", "frozen_grenadier", "fur", "fur_chestplate", "furnace", "geo_boots", "geo_bow", "geo_bow_charging_2", "geo_bow_charging_3", "geo_bow_charging_4", "geo_chestplate", "geo_club", "geo_crossbow", "geo_crossbow_charged", "geo_crossbow_charging_2", "geo_crossbow_charging_3", "geo_crossbow_charging_4", "geo_dagger", "geo_gauntlets", "geo_helmet", "geo_leggings", "geo_mace", "geo_shard", "geo_spear", "geo_staff", "geo_sword", "geo_whip", "giant_grouper", "giant_moray", "giant_stingray", "giant_trevally", "glacial_lanternfish", "glacial_silverfish", "glass_black_pane", "glass_blue_pane", "glass_brown_pane", "glass_cyan_pane", "glass_gray_pane", "glass_green_pane", "glass_light_blue_pane", "glass_light_gray_pane", "glass_lime_pane", "glass_magenta_pane", "glass_orange_pane", "glass_pane", "glass_pink_pane", "glass_purple_pane", "glass_red_pane", "glass_white_pane", "glass_yellow_pane", "glistering_melon_slice", "glistering_watermelon_slice", "glow_dust", "glowing_mushroom", "glowing_soup", "gold_antlers_icon", "gold_blade", "gold_boomerang", "gold_bow", "gold_bow_charging_2", "gold_bow_charging_3", "gold_bow_charging_4", "gold_carrot", "gold_club", "gold_coin", "gold_crop", "gold_crossbow", "gold_crossbow_charged", "gold_crossbow_charging_2", "gold_crossbow_charging_3", "gold_crossbow_charging_4", "gold_dagger", "gold_enchanting_table", "gold_fragment", "gold_goofy_golem_spawn_orb", "gold_goofy_golem_spawner_block_icon", "gold_grit", "gold_guard", "gold_guardian_spawn_orb", "gold_guardian_spawner_block_icon", "gold_handle", "gold_ingot", "gold_key", "gold_mace", "gold_plate", "gold_spear", "gold_trophy", "gold_watermelon_stag_spawn_orb", "gold_watermelon_stag_spawner_block_icon", "gold_whip", "golden_axe", "golden_boots", "golden_chestplate", "golden_gauntlets", "golden_helmet", "golden_hoe", "golden_leggings", "golden_lucky_clover", "golden_mahseer", "golden_pickaxe", "golden_shovel", "golden_sword", "goldheart_engine", "golem_eye", "golem_pickaxe", "gorilla_spawn_orb", "gorilla_spawner_block_icon", "graphite", "grass_snapper", "gray_balloon", "gray_bed", "gray_heavy_paintball_gun", "gray_kart", "gray_paint_bow", "gray_paint_bow_charging_2", "gray_paint_bow_charging_3", "gray_paint_bow_charging_4", "gray_paintball", "gray_paintball_gun", "gray_popup_tower", "gray_strongbed", "green_balloon", "green_bed", "green_directional_arrow", "green_heavy_paintball_gun", "green_kart", "green_paint_bow", "green_paint_bow_charging_2", "green_paint_bow_charging_3", "green_paint_bow_charging_4", "green_paintball", "green_paintball_gun", "green_popup_tower", "green_present", "green_strongbed", "greenfin_loach", "grenade_launcher", "grey_directional_arrow", "hang_glider", "hang_glider_diamond", "hang_glider_gold", "hang_glider_iron", "haste_arrow", "haste_potion", "hatchetfish", "heal_arrow", "heal_potion", "heat_exchanger", "heat_resistance_arrow", "heat_resistance_potion", "heatwarp_flounder", "homing_beacon", "horse_painting", "horse_spawn_orb", "horse_spawner_block_icon", "hovercraft", "ice_bridge", "ice_spined_notothenia", "iceball", "iceshelf_skate", "icy_sculpin", "inactive_radar", "instant_damage_arrow", "instant_damage_potion", "invisibility_arrow", "invisibility_potion", "iron_axe", "iron_blade", "iron_boomerang", "iron_boots", "iron_bow", "iron_bow_charging_2", "iron_bow_charging_3", "iron_bow_charging_4", "iron_chestplate", "iron_club", "iron_crossbow", "iron_crossbow_charged", "iron_crossbow_charging_2", "iron_crossbow_charging_3", "iron_crossbow_charging_4", "iron_dagger", "iron_enchanting_table", "iron_fragment", "iron_gauntlets", "iron_goofy_golem_spawn_orb", "iron_goofy_golem_spawner_block_icon", "iron_grit", "iron_guard", "iron_guardian_spawn_orb", "iron_guardian_spawner_block_icon", "iron_hammer", "iron_handle", "iron_helmet", "iron_hoe", "iron_ingot", "iron_key", "iron_ladder", "iron_leggings", "iron_mace", "iron_pickaxe", "iron_plate", "iron_shovel", "iron_spear", "iron_sword", "iron_trophy", "iron_whip", "jetpack", "job_application", "john_beef", "jump_arrow", "jump_pad", "jump_pad_strong", "jump_pad_super", "jump_pad_weak", "jump_potion", "jungle_door", "jungle_fence", "jungle_fence_gate", "jungle_item_pedestal", "jungle_rod", "jungle_sapling", "jungle_spinefish", "jungle_tall_grass_bottom", "jungle_tall_grass_top", "jungle_trapdoor", "kingly_amethite_boots", "kingly_amethite_chestplate", "kingly_amethite_gauntlets", "kingly_amethite_helmet", "kingly_amethite_leggings", "kingly_diamond_boots", "kingly_diamond_chestplate", "kingly_diamond_gauntlets", "kingly_diamond_helmet", "kingly_diamond_leggings", "knight_heart", "knight_sword", "knockback_arrow", "knockback_potion", "ladder_aspen", "ladder_cedar", "ladder_cherry", "ladder_jungle", "ladder_mango", "ladder_maple", "ladder_palm", "ladder_pear", "ladder_pine", "ladder_plum", "ladder_spectral", "landing_pad", "lantern", "lava_bucket", "lavaflow_trout", "lavawake_slopefish", "leaf_bed", "leather", "lettuce", "lettuce_plant_stage0", "lettuce_plant_stage1", "lettuce_plant_stage2", "light_blue_balloon", "light_blue_bed", "light_blue_car", "light_blue_directional_arrow", "light_blue_heavy_paintball_gun", "light_blue_kart", "light_blue_paint_bow", "light_blue_paint_bow_charging_2", "light_blue_paint_bow_charging_3", "light_blue_paint_bow_charging_4", "light_blue_paintball", "light_blue_paintball_gun", "light_blue_popup_tower", "light_blue_strongbed", "light_gray_balloon", "light_gray_bed", "light_gray_heavy_paintball_gun", "light_gray_kart", "light_gray_paint_bow", "light_gray_paint_bow_charging_2", "light_gray_paint_bow_charging_3", "light_gray_paint_bow_charging_4", "light_gray_paintball", "light_gray_paintball_gun", "light_gray_popup_tower", "light_gray_strongbed", "light_grey_directional_arrow", "lily_of_the_valley", "lily_pad", "lime_balloon", "lime_bed", "lime_directional_arrow", "lime_heavy_paintball_gun", "lime_kart", "lime_paint_bow", "lime_paint_bow_charging_2", "lime_paint_bow_charging_3", "lime_paint_bow_charging_4", "lime_paintball", "lime_paintball_gun", "lime_popup_tower", "lime_strongbed", "logic_board", "lucky_armour_upgrade", "lucky_bomb", "lucky_clover", "lucky_rod", "lucky_sword_upgrade", "lucky_tools_upgrade", "lunite", "machine_hull", "machine_parts", "magenta_balloon", "magenta_bed", "magenta_directional_arrow", "magenta_heavy_paintball_gun", "magenta_kart", "magenta_paint_bow", "magenta_paint_bow_charging_2", "magenta_paint_bow_charging_3", "magenta_paint_bow_charging_4", "magenta_paintball", "magenta_paintball_gun", "magenta_popup_tower", "magenta_strongbed", "magma_golem_spawn_orb", "magma_golem_spawner_block_icon", "magma_sardinella", "magma_trout", "magmasteel", "magmasteel_axe", "magmasteel_blade", "magmasteel_boomerang", "magmasteel_boots", "magmasteel_bow", "magmasteel_bow_charging_2", "magmasteel_bow_charging_3", "magmasteel_bow_charging_4", "magmasteel_chestplate", "magmasteel_club", "magmasteel_crossbow", "magmasteel_crossbow_charged", "magmasteel_crossbow_charging_2", "magmasteel_crossbow_charging_3", "magmasteel_crossbow_charging_4", "magmasteel_dagger", "magmasteel_fragment", "magmasteel_gauntlets", "magmasteel_guard", "magmasteel_handle", "magmasteel_helmet", "magmasteel_hoe", "magmasteel_leggings", "magmasteel_mace", "magmasteel_pickaxe", "magmasteel_shovel", "magmasteel_spear", "magmasteel_sword", "magmasteel_whip", "magmaward_fuel", "mangler_catfish", "mango", "mango_door", "mango_fence", "mango_fence_gate", "mango_item_pedestal", "mango_sapling", "mango_trapdoor", "mangrove_herring", "maple_door", "maple_fence", "maple_fence_gate", "maple_planks_bridge", "maple_sapling", "maple_trapdoor", "marbled_moray_cod", "master_rod", "meaty_bone", "medkit", "melon_seeds", "melon_slice", "merger_pipe", "messy_stone_bridge", "military_boots", "military_chestplate", "military_gauntlets", "military_helmet", "military_leggings", "milk_arrow", "milk_potion", "mining_grenade", "mining_helmet", "mining_yield_arrow", "mining_yield_potion", "mireback_carp", "mob_cage", "mob_cage_filled", "mob_catcher", "molten_cog", "molten_lotella_cod", "molten_magma_rod", "monster_truck", "moonfish", "moonlit_boomerang_fish", "moonstone", "moonstone_axe", "moonstone_blade", "moonstone_boomerang", "moonstone_club", "moonstone_dagger", "moonstone_dust", "moonstone_fragment", "moonstone_goofy_golem_spawn_orb", "moonstone_goofy_golem_spawner_block_icon", "moonstone_guard", "moonstone_guardian_spawn_orb", "moonstone_guardian_spawner_block_icon", "moonstone_handle", "moonstone_mace", "moonstone_orb", "moonstone_pickaxe", "moonstone_pupfish", "moonstone_remote", "moonstone_remote_explosive", "moonstone_spear", "moonstone_sword", "moonstone_trophy", "moonstone_whip", "mossback_arapaima", "motor", "motorcycle", "mudbelly_tilapia", "mudline_perch", "murk_stingray", "murkborne_ray", "muscle_car", "mushroom_soup", "mythic_rod", "name_tag", "needlefish", "net", "night_vision_soup", "nomai_moray", "northern_wolffish", "noticeboard", "noticeboard_standing", "noticeboard_standing_bottom", "noticeboard_standing_bottom_left", "noticeboard_standing_bottom_right", "noticeboard_standing_left", "noticeboard_standing_leg", "noticeboard_standing_right", "noticeboard_standing_top", "noticeboard_standing_top_left", "noticeboard_standing_top_right", "noticeboard_wall", "noticeboard_wall_bottom", "noticeboard_wall_bottom_left", "noticeboard_wall_bottom_right", "noticeboard_wall_left", "noticeboard_wall_right", "noticeboard_wall_top", "noticeboard_wall_top_left", "noticeboard_wall_top_right", "nova_blade", "nova_boots", "nova_chestplate", "nova_gauntlets", "nova_helmet", "nova_jetpack", "nova_leggings", "nova_matter", "nova_multitool", "nova_trophy", "nova_upgrade", "nova_wrench", "oak_boat", "oarfish", "oats", "obsidian_boat", "obsidian_rod", "off_roader", "omelette", "onion", "orange_balloon", "orange_bed", "orange_directional_arrow", "orange_heavy_paintball_gun", "orange_kart", "orange_paint_bow", "orange_paint_bow_charging_2", "orange_paint_bow_charging_3", "orange_paint_bow_charging_4", "orange_paintball", "orange_paintball_gun", "orange_popup_tower", "orange_strongbed", "orange_tulip", "ore_lens", "oxeye_daisy", "paleice_rockcod", "palm_door", "palm_fence", "palm_fence_gate", "palm_item_pedestal", "palm_sapling", "palm_trapdoor", "parsnip_plant_stage0", "parsnip_plant_stage1", "parsnip_plant_stage2", "patterned_glass_black_pane", "patterned_glass_blue_pane", "patterned_glass_brown_pane", "patterned_glass_cyan_pane", "patterned_glass_gray_pane", "patterned_glass_green_pane", "patterned_glass_light_blue_pane", "patterned_glass_light_gray_pane", "patterned_glass_lime_pane", "patterned_glass_magenta_pane", "patterned_glass_orange_pane", "patterned_glass_pink_pane", "patterned_glass_purple_pane", "patterned_glass_red_pane", "patterned_glass_white_pane", "patterned_glass_yellow_pane", "pear", "pear_door", "pear_fence", "pear_fence_gate", "pear_item_pedestal", "pear_sapling", "pear_trapdoor", "pearlescent_moonfish", "pebble", "permafrost_halibut", "pig_painting", "pig_spawn_orb", "pig_spawner_block_icon", "pine_door", "pine_fence", "pine_fence_gate", "pine_fern", "pine_grass", "pine_item_pedestal", "pine_sapling", "pine_trapdoor", "pink_balloon", "pink_bed", "pink_directional_arrow", "pink_heavy_paintball_gun", "pink_kart", "pink_paint_bow", "pink_paint_bow_charging_2", "pink_paint_bow_charging_3", "pink_paint_bow_charging_4", "pink_paintball", "pink_paintball_gun", "pink_popup_tower", "pink_strongbed", "pink_tulip", "pipe", "pithead", "plum", "plum_door", "plum_fence", "plum_fence_gate", "plum_item_pedestal", "plum_sapling", "plum_trapdoor", "plutonium_pellet", "pocket_terminal", "poison", "poison_arrow", "polarflash_electron", "police_car", "poop", "poppy", "porridge", "potato_seeds", "potion_table", "power_coupler", "pull_charm", "pumpkin_pie", "pumpkin_seeds", "purple_balloon", "purple_bed", "purple_directional_arrow", "purple_heavy_paintball_gun", "purple_kart", "purple_paint_bow", "purple_paint_bow_charging_2", "purple_paint_bow_charging_3", "purple_paint_bow_charging_4", "purple_paintball", "purple_paintball_gun", "purple_popup_tower", "purple_strongbed", "pyroclast_eel", "pyroscale_grouper", "radiant_spark", "rainbow_guppy", "raw_beef", "raw_copper", "raw_gold", "raw_iron", "raw_mutton", "raw_porkchop", "raw_potato", "raw_uranium", "raw_venison", "raw_voltite", "reactor_blueprint", "recall_beacon", "red_balloon", "red_bed", "red_cabbage", "red_cabbage_stage0", "red_cabbage_stage1", "red_cabbage_stage2", "red_directional_arrow", "red_heavy_paintball_gun", "red_kart", "red_mushroom", "red_paint_bow", "red_paint_bow_charging_2", "red_paint_bow_charging_3", "red_paint_bow_charging_4", "red_paintball", "red_paintball_gun", "red_popup_tower", "red_present", "red_pyreside", "red_snapper", "red_strongbed", "red_tulip", "reedglass_minnow", "reef_sardine", "regen_arrow", "regen_potion", "reinforced_ball", "reinforced_pebble", "relay_coil", "rice", "rimesnouted_lancetfish", "river_water_bucket", "roast_dinner", "rocket", "root_flounder", "root_perch", "rotslab_eel", "rotten_brain", "rotten_flesh", "rpg", "rubellite", "rubellite_axe", "rubellite_boomerang", "rubellite_boots", "rubellite_bow", "rubellite_bow_charging_2", "rubellite_bow_charging_3", "rubellite_bow_charging_4", "rubellite_chestplate", "rubellite_club", "rubellite_crossbow", "rubellite_crossbow_charged", "rubellite_crossbow_charging_2", "rubellite_crossbow_charging_3", "rubellite_crossbow_charging_4", "rubellite_dagger", "rubellite_fragment", "rubellite_gauntlets", "rubellite_helmet", "rubellite_hoe", "rubellite_leggings", "rubellite_mace", "rubellite_pickaxe", "rubellite_shovel", "rubellite_spear", "rubellite_sword", "rubellite_whip", "rust_scad", "rusty_rod", "saddle", "salad", "salvaging_table", "sandbelly_piranha", "sanguine_blade", "sanguine_boots", "sanguine_bow", "sanguine_bow_charging_2", "sanguine_bow_charging_3", "sanguine_bow_charging_4", "sanguine_chestplate", "sanguine_club", "sanguine_crossbow", "sanguine_crossbow_charged", "sanguine_crossbow_charging_2", "sanguine_crossbow_charging_3", "sanguine_crossbow_charging_4", "sanguine_dagger", "sanguine_gauntlets", "sanguine_guard", "sanguine_handle", "sanguine_helmet", "sanguine_leggings", "sanguine_mace", "sanguine_shard", "sanguine_spear", "sanguine_staff", "sanguine_sword", "sanguine_whip", "scorched_sunfish", "scored_dace", "seahorse", "serpentite", "serpentite_axe", "serpentite_boomerang", "serpentite_boots", "serpentite_bow", "serpentite_bow_charging_2", "serpentite_bow_charging_3", "serpentite_bow_charging_4", "serpentite_chestplate", "serpentite_club", "serpentite_crossbow", "serpentite_crossbow_charged", "serpentite_crossbow_charging_2", "serpentite_crossbow_charging_3", "serpentite_crossbow_charging_4", "serpentite_dagger", "serpentite_fragment", "serpentite_gauntlets", "serpentite_helmet", "serpentite_hoe", "serpentite_leggings", "serpentite_mace", "serpentite_pickaxe", "serpentite_shovel", "serpentite_spear", "serpentite_sword", "serpentite_whip", "shadeback_ray", "shadow_rose", "shears", "sheep_painting", "sheep_spawn_orb", "sheep_spawner_block_icon", "sheeps_milk", "shield_arrow", "shield_potion", "showcase", "siege_core", "silver_dragonfish", "sky_pack", "slime_spawn_orb", "slime_spawner_block_icon", "slime_trail", "slowness_arrow", "slowness_potion", "small_cactus", "small_pod_black_icon", "small_pod_blue_icon", "small_pod_brown_icon", "small_pod_cyan_icon", "small_pod_gray_icon", "small_pod_green_icon", "small_pod_light_blue_icon", "small_pod_light_gray_icon", "small_pod_lime_icon", "small_pod_magenta_icon", "small_pod_orange_icon", "small_pod_pink_icon", "small_pod_purple_icon", "small_pod_red_icon", "small_pod_white_icon", "small_pod_yellow_icon", "smoke_grenade", "snakehead", "snow_haddock", "snowball", "snowdash", "solar_panel", "spectral_boots", "spectral_bow", "spectral_bow_charging_2", "spectral_bow_charging_3", "spectral_bow_charging_4", "spectral_chestplate", "spectral_club", "spectral_crossbow", "spectral_crossbow_charged", "spectral_crossbow_charging_2", "spectral_crossbow_charging_3", "spectral_crossbow_charging_4", "spectral_dagger", "spectral_door", "spectral_fence", "spectral_fence_gate", "spectral_gauntlets", "spectral_grass", "spectral_helmet", "spectral_item_pedestal", "spectral_leggings", "spectral_mace", "spectral_sapling", "spectral_shard", "spectral_spear", "spectral_staff", "spectral_sword", "spectral_trapdoor", "spectral_whip", "speed_arrow", "speed_potion", "speed_rod", "speedboat", "spent_pellet", "spiked_boots", "spikes_diamond", "spikes_gold", "spikes_iron", "spikes_kill", "spikes_stone", "spikes_wood", "spined_stickleback", "spirit_bear_spawn_orb", "spirit_bear_spawner_block_icon", "spirit_golem_spawn_orb", "spirit_golem_spawner_block_icon", "spirit_gorilla_spawn_orb", "spirit_gorilla_spawner_block_icon", "spirit_saddle", "spirit_stag_spawn_orb", "spirit_stag_spawner_block_icon", "spirit_wolf_spawn_orb", "spirit_wolf_spawner_block_icon", "splash_aura_xp_potion", "splash_brain_rot_potion", "splash_defense_potion", "splash_double_jump_potion", "splash_haste_potion", "splash_heal_potion", "splash_heat_resistance_potion", "splash_instant_damage_potion", "splash_invisibility_potion", "splash_jump_potion", "splash_knockback_potion", "splash_milk_potion", "splash_mining_yield_potion", "splash_poison", "splash_regen_potion", "splash_shield_potion", "splash_slowness_potion", "splash_speed_potion", "splash_strength_potion", "splash_weakness_potion", "splash_x_ray_vision_potion", "splitter_pipe", "stag_spawn_orb", "stag_spawner_block_icon", "stalker_spawn_orb", "stalker_spawner_block_icon", "star_alloy", "starbore_drill", "steak", "steel_bar", "stick", "still_lava_bucket", "still_water_bucket", "stone_axe", "stone_blade", "stone_boomerang", "stone_bow", "stone_bow_charging_2", "stone_bow_charging_3", "stone_bow_charging_4", "stone_club", "stone_crossbow", "stone_crossbow_charged", "stone_crossbow_charging_2", "stone_crossbow_charging_3", "stone_crossbow_charging_4", "stone_dagger", "stone_enchanting_table", "stone_grouper", "stone_guard", "stone_handle", "stone_hoe", "stone_key", "stone_mace", "stone_pickaxe", "stone_shovel", "stone_spear", "stone_sword", "stone_trophy", "stone_whip", "strawberry_bush_stage0", "strawberry_bush_stage1", "strawberry_bush_stage2", "strength_arrow", "strength_potion", "strongfish_green", "strongfish_moon", "strongfish_red", "stuffed_pepper", "sturdy_rod", "sugar_cane_plant_stage0", "sugar_cane_plant_stage1", "sugar_cane_plant_stage2", "sugar_cane_plant_stage2_top", "sumpback_carp", "sunset_minnow", "super_rpg", "sushi", "swap_orb", "tall_grass_bottom", "tall_grass_top", "tallgrass", "tangle_resistant_rod", "tarpon", "teleport_heart", "teleportation_potion", "threadfin_bream", "tiki_terror_spawn_orb", "tiki_terror_spawner_block_icon", "timed_spike_bomb", "timed_spike_bomb_charging_2", "timed_spike_bomb_charging_3", "timed_spike_bomb_charging_4", "tomato", "tomato_plant_stage0", "tomato_plant_stage1", "tomato_plant_stage2", "tomato_plant_stage2_top", "torch", "torch_black", "torch_blue", "torch_brown", "torch_cyan", "torch_gray", "torch_green", "torch_light_blue", "torch_light_gray", "torch_lime", "torch_magenta", "torch_orange", "torch_pink", "torch_purple", "torch_red", "torch_white", "torch_yellow", "toxin_ball", "tri_pointed_needlefish", "truck", "truffle", "truffle_oil", "unlucky_bomb", "updraft", "uranium_grit", "uranium_pellet", "veg_soup", "vein_breaker", "vending_machine", "vine_coloured", "void_net", "volcanic_catfish", "volcanic_semperi", "voltite_cell", "voltite_dust", "voltplate_boots", "voltplate_chestplate", "voltplate_gauntlets", "voltplate_helmet", "voltplate_leggings", "water_bottle", "water_bucket", "watermelon_seeds", "watermelon_slice", "weakness_arrow", "weakness_potion", "wheat", "wheat_seeds", "wheatfish", "wheel", "white_balloon", "white_bed", "white_directional_arrow", "white_heavy_paintball_gun", "white_kart", "white_paint_bow", "white_paint_bow_charging_2", "white_paint_bow_charging_3", "white_paint_bow_charging_4", "white_paintball", "white_paintball_gun", "white_popup_tower", "white_strongbed", "white_tulip", "wildcat_painting", "wildcat_spawn_orb", "wildcat_spawner_block_icon", "wire", "wolf_painting", "wolf_spawn_orb", "wolf_spawner_block_icon", "wood_blade", "wood_boomerang", "wood_boots", "wood_bow", "wood_bow_charging_2", "wood_bow_charging_3", "wood_bow_charging_4", "wood_chestplate", "wood_club", "wood_crossbow", "wood_crossbow_charged", "wood_crossbow_charging_2", "wood_crossbow_charging_3", "wood_crossbow_charging_4", "wood_dagger", "wood_enchanting_table", "wood_gauntlets", "wood_guard", "wood_handle", "wood_helmet", "wood_leggings", "wood_mace", "wood_spear", "wood_trophy", "wood_whip", "wooden_axe", "wooden_hoe", "wooden_key", "wooden_pickaxe", "wooden_shovel", "wooden_sword", "workbench", "worldbuilder_wand", "wrench", "x_ray_vision_arrow", "x_ray_vision_potion", "yellow_balloon", "yellow_bed", "yellow_directional_arrow", "yellow_heavy_paintball_gun", "yellow_kart", "yellow_paint_bow", "yellow_paint_bow_charging_2", "yellow_paint_bow_charging_3", "yellow_paint_bow_charging_4", "yellow_paintball", "yellow_paintball_gun", "yellow_popup_tower", "yellow_present", "yellow_strongbed", "yoghurt_pot"],
      XI = [149, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 8, 8, 8, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 17, 65, 6, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 42, 1, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 259, 1, 1, 1, 1, 7, 8, 8, 8, 16, 1, 1, 1, 1, 1, 6, 6, 15, 24, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 37, 7, 3, 1, 1, 5, 1, 123, 8, 8, 8, 9, 1, 1, 1, 4, 1, 1, 1, 1, 1, 2, 33, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 7, 109, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 3, 6, 8, 8, 8, 9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 226, 1, 1, 1, 1, 1, 1, 1, 8, 1, 1, 6, 8, 8, 8, 9, 1, 1, 1, 3, 6, 1, 1, 1, 8, 1, 19, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 7, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 9, 1, 1, 1, 9, 1, 1, 1, 11, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 21, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 18, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 17, 1, 1, 1, 1, 24, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 18, 20, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 13, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 1, 1, 1, 20, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3, 8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 3629, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 265, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 153, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 11, 1, 1, 1, 32, 1, 1, 1, 255, 1, 1, 1, 1055, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 28, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      aI = [1425, 1582, 442, 1242, 1300, 1225, 1662, 1162, 1164, 164, 409, 26, 104, 952, 1408, 667, 667, 667, 667, 1701, 1701, 1701, 1701, 1034, 1034, 1039, 70, 1038, 884, 1233, 1210, 335, 908, 908, 908, 908, 1628, 1628, 1628, 1628, 860, 860, 860, 860, 63, 1646, 1645, 442, 1242, 1300, 1225, 1662, 1162, 1164, 164, 409, 26, 104, 952, 1408, 1650, 1650, 1650, 1650, 1650, 1650, 1650, 1650, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 1150, 978, 978, 978, 978, 978, 978, 978, 978, 926, 926, 926, 926, 926, 926, 926, 926, 1707, 1707, 1707, 1707, 1707, 1707, 1707, 1707, 955, 955, 955, 955, 955, 955, 955, 955, 1213, 1213, 1213, 1213, 1213, 1213, 1213, 1213, 773, 773, 773, 773, 773, 773, 773, 773, 940, 940, 940, 940, 940, 940, 940, 940, 430, 430, 430, 430, 430, 430, 430, 430, 1251, 1251, 1251, 1251, 1251, 1251, 1251, 1251, 160, 160, 160, 160, 160, 160, 160, 160, 199, 199, 199, 199, 199, 199, 199, 199, 785, 785, 785, 785, 785, 785, 785, 785, 1280, 1280, 1280, 1280, 1280, 1280, 1280, 1280, 141, 141, 141, 141, 141, 141, 141, 141, 1170, 1204, 1204, 1229, 1229, 331, 331, 66, 66, 879, 879, 1166, 1166, 1211, 1234, 336, 71, 888, 1171, 1628, 1628, 1628, 1628, 1425, 1192, 1192, 1197, 1196, 177, 177, 177, 177, 1105, 373, 1641, 1249, 1044, 1245, 1245, 1245, 1245, 911, 911, 911, 911, 912, 912, 912, 912, 904, 904, 904, 904, 903, 903, 903, 903, 906, 906, 906, 906, 909, 909, 909, 909, 910, 910, 910, 910, 218, 219, 220, 221, 222, 225, 223, 224, 226, 227, 228, 229, 230, 231, 232, 233, 1308, 417, 1288, 203, 411, 1580, 1581, 342, 342, 347, 346, 905, 905, 905, 905, 1488, 1487, 1485, 1484, 1483, 1486, 407, 561, 560, 559, 558, 557, 556, 555, 554, 553, 552, 551, 550, 549, 548, 547, 546, 578, 577, 576, 575, 574, 573, 572, 571, 570, 569, 568, 567, 566, 565, 564, 563, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 584, 583, 582, 581, 580, 579, 1661, 1661, 1661, 1661, 1661, 1661, 1661, 1661, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 1161, 989, 989, 989, 989, 989, 989, 989, 989, 938, 938, 938, 938, 938, 938, 938, 938, 1719, 1719, 1719, 1719, 1719, 1719, 1719, 1719, 966, 966, 966, 966, 966, 966, 966, 966, 1224, 1224, 1224, 1224, 1224, 1224, 1224, 1224, 783, 783, 783, 783, 783, 783, 783, 783, 950, 950, 950, 950, 950, 950, 950, 950, 441, 441, 441, 441, 441, 441, 441, 441, 1262, 1262, 1262, 1262, 1262, 1262, 1262, 1262, 173, 173, 173, 173, 173, 173, 173, 173, 211, 211, 211, 211, 211, 211, 211, 211, 797, 797, 797, 797, 797, 797, 797, 797, 1299, 1299, 1299, 1299, 1299, 1299, 1299, 1299, 153, 153, 153, 153, 153, 153, 153, 153, 1590, 1590, 600, 601, 350, 350, 1203, 414, 1412, 330, 518, 514, 531, 652, 662, 657, 509, 1465, 1461, 1461, 1475, 1470, 913, 913, 913, 913, 1685, 1685, 1685, 1685, 1548, 1548, 1548, 1548, 845, 845, 845, 845, 735, 735, 735, 735, 482, 482, 482, 482, 1208, 1207, 599, 1669, 134, 455, 1524, 180, 180, 180, 180, 718, 718, 718, 718, 751, 1350, 1350, 1350, 1350, 919, 919, 919, 919, 919, 919, 919, 919, 886, 887, 236, 1027, 1027, 1032, 1031, 907, 907, 907, 907, 109, 443, 444, 769, 1665, 507, 991, 817, 1595, 1596, 1597, 1598, 235, 235, 235, 1244, 1244, 1244, 1561, 1562, 1563, 1571, 1572, 1573, 1574, 922, 923, 924, 376, 377, 378, 326, 327, 328, 1172, 1173, 1174, 174, 175, 176, 1282, 1283, 1284, 137, 137, 137, 103, 235, 1244, 137, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 128, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 122, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 121, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 118, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 120, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 123, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 116, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 119, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 114, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 124, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 112, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 113, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 117, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 126, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 111, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 115, 1493, 1500, 1491, 1498, 1495, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 1410, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 412, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 1201, 815, 815, 815, 815, 815, 815, 815, 815, 815, 815, 815, 815, 815, 815, 815, 815, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 1667, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 453, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 1663, 516, 23, 23, 23, 23, 824, 824, 824, 824, 23, 23, 23, 23, 749, 749, 749, 749, 1435, 1435, 1435, 1433, 1433, 1433, 1439, 1439, 1439, 660, 511, 1440, 1440, 1440, 1436, 1436, 1436, 1432, 1432, 1432, 1441, 1441, 1441, 1434, 1434, 1434, 1437, 1437, 1437, 1430, 1430, 1430, 1429, 1429, 1429, 1438, 1438, 1438, 1427, 1427, 1427, 1428, 1428, 1428, 1431, 1431, 1431, 1426, 1426, 1426, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 127, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 125, 1693, 1693, 1693, 1693, 1559, 1559, 1559, 1559, 868, 868, 868, 868, 500, 500, 500, 500, 1091, 1091, 1091, 1091, 1651, 1651, 1651, 1651, 1151, 1151, 1151, 1151, 979, 979, 979, 979, 928, 928, 928, 928, 1708, 1708, 1708, 1708, 956, 956, 956, 956, 1214, 1214, 1214, 1214, 800, 800, 800, 800, 951, 951, 951, 951, 431, 431, 431, 431, 1252, 1252, 1252, 1252, 161, 161, 161, 161, 200, 200, 200, 200, 786, 786, 786, 786, 1285, 1285, 1285, 1285, 142, 142, 142, 142, 138, 1627, 1627, 1627, 1627, 871, 872, 0, 1648, 1599, 1599, 1599, 1599, 1599, 1599, 1615, 1615, 1615, 1615, 1615, 1615, 1614, 1614, 1614, 1614, 1614, 1614, 1613, 1613, 1613, 1613, 1613, 1613, 1612, 1612, 1612, 1612, 1612, 1612, 1611, 1611, 1611, 1611, 1611, 1611, 1610, 1610, 1610, 1610, 1610, 1610, 1609, 1609, 1609, 1609, 1609, 1609, 1608, 1608, 1608, 1608, 1608, 1608, 1607, 1607, 1607, 1607, 1607, 1607, 1606, 1606, 1606, 1606, 1606, 1606, 1605, 1605, 1605, 1605, 1605, 1605, 1604, 1604, 1604, 1604, 1604, 1604, 1603, 1603, 1603, 1603, 1603, 1603, 1602, 1602, 1602, 1602, 1602, 1602, 1601, 1601, 1601, 1601, 1601, 1601, 1600, 1600, 1600, 1600, 1600, 1600, 914, 877, 874, 875, 876, 648, 716, 716, 716, 716, 716, 716, 421, 421, 421, 421, 421, 421, 1422, 1422, 1422, 1422, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 1226, 101, 101, 101, 101, 1312, 1312, 1312, 1312, 1312, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 597, 1522, 1447, 1447, 1447, 1447, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 1666, 603, 603, 603, 603, 603, 603, 1046, 1046, 1046, 1046, 1046, 1046, 1526, 102, 102, 102, 102, 419, 1421, 1422, 1422, 1422, 1422, 853, 742, 489, 1081, 449, 915, 915, 915, 915, 915, 953, 953, 953, 953, 216, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 214, 1110, 1110, 1110, 1110, 1117, 1117, 1117, 1117, 1111, 1111, 1111, 1111, 1114, 1114, 1114, 1114, 1116, 1116, 1116, 1116, 1118, 1118, 1118, 1118, 1119, 1119, 1119, 1119, 1112, 1112, 1112, 1112, 1113, 1113, 1113, 1113, 1115, 1115, 1115, 1115, 1120, 1120, 1120, 1120, 1126, 1126, 1126, 1126, 1121, 1121, 1121, 1121, 1124, 1124, 1124, 1124, 1125, 1125, 1125, 1125, 1127, 1127, 1127, 1127, 1128, 1128, 1128, 1128, 1122, 1122, 1122, 1122, 1123, 1123, 1123, 1123, 1589, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1035, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1205, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 1230, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 332, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 67, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 880, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1167, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 1193, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 343, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1462, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1028, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1109, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1036, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1206, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 1231, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 333, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 68, 881, 881, 881, 881, 881, 881, 881, 881, 881, 881, 881, 881, 881, 881, 881, 881, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1168, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 1194, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 344, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1463, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 1029, 849, 738, 486, 1078, 1416, 1209, 1232, 334, 69, 882, 1169, 1195, 345, 1467, 1030, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 645, 1138, 1138, 1138, 1138, 1296, 796, 172, 1718, 667, 667, 667, 667, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 1175, 1175, 1176, 1176, 1177, 1177, 1178, 1178, 1179, 1179, 1182, 1182, 1180, 1180, 1181, 1181, 1183, 1183, 1184, 1184, 1185, 1185, 1186, 1186, 1187, 1187, 1188, 1188, 1189, 1189, 1190, 1190, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 707, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 696, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 697, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 698, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 699, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 700, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 703, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 701, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 702, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 704, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 705, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 706, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 708, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 709, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 710, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 711, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 712, 1175, 1175, 1175, 1175, 1175, 1175, 1175, 1175, 1175, 1176, 1176, 1176, 1176, 1176, 1176, 1176, 1176, 1176, 1177, 1177, 1177, 1177, 1177, 1177, 1177, 1177, 1177, 1178, 1178, 1178, 1178, 1178, 1178, 1178, 1178, 1178, 1179, 1179, 1179, 1179, 1179, 1179, 1179, 1179, 1179, 1182, 1182, 1182, 1182, 1182, 1182, 1182, 1182, 1182, 1180, 1180, 1180, 1180, 1180, 1180, 1180, 1180, 1180, 1181, 1181, 1181, 1181, 1181, 1181, 1181, 1181, 1181, 1183, 1183, 1183, 1183, 1183, 1183, 1183, 1183, 1183, 1184, 1184, 1184, 1184, 1184, 1184, 1184, 1184, 1184, 1185, 1185, 1185, 1185, 1185, 1185, 1185, 1185, 1185, 1186, 1186, 1186, 1186, 1186, 1186, 1186, 1186, 1186, 1187, 1187, 1187, 1187, 1187, 1187, 1187, 1187, 1187, 1188, 1188, 1188, 1188, 1188, 1188, 1188, 1188, 1188, 1189, 1189, 1189, 1189, 1189, 1189, 1189, 1189, 1189, 1190, 1190, 1190, 1190, 1190, 1190, 1190, 1190, 1190, 1698, 1555, 863, 762, 496, 1085, 767, 1695, 1534, 829, 753, 466, 1070, 62, 1699, 1556, 865, 763, 497, 1700, 1558, 867, 764, 499, 900, 1696, 1552, 857, 758, 492, 643, 1056, 1689, 856, 757, 491, 1677, 837, 755, 474, 666, 1690, 861, 759, 494, 1672, 832, 754, 469, 1482, 1686, 847, 756, 484, 1051, 1049, 1050, 1052, 1048, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1689, 1677, 1690, 1672, 1686, 1409, 64, 1531, 371, 1270, 858, 846, 1269, 744, 736, 465, 483, 1069, 974, 1076, 187, 188, 189, 190, 191, 1101, 717, 1106, 410, 728, 212, 1640, 916, 1141, 1141, 1144, 1144, 1480, 1480, 801, 801, 804, 804, 803, 803, 802, 802, 818, 818, 1710, 1653, 1287, 1254, 1216, 1153, 981, 958, 942, 930, 788, 775, 433, 202, 163, 145, 1710, 1653, 1287, 1254, 1216, 1153, 981, 958, 942, 930, 788, 775, 433, 202, 163, 145, 1146, 1146, 1146, 1146, 1146, 1146, 59, 1146, 1146, 1146, 1146, 59, 927, 927, 1445, 1445, 1199, 1306, 61, 106, 1305, 649, 1055, 1442, 1084, 604, 186, 1318, 1318, 1577, 799, 821, 1, 2, 1199, 1673, 1674, 1675, 1676, 1537, 1538, 1539, 1540, 833, 834, 835, 836, 721, 722, 723, 724, 470, 471, 472, 473, 1679, 1681, 1682, 1683, 1542, 1544, 1545, 1546, 839, 841, 842, 843, 729, 731, 732, 733, 476, 478, 479, 480, 1680, 1543, 840, 730, 477, 61, 383, 387, 388, 389, 390, 391, 392, 393, 394, 384, 385, 386, 352, 195, 192, 57, 1228, 374, 416, 1191, 341, 108, 1642, 714, 1045, 713, 1248, 406, 408, 349, 1026, 234, 725, 1273, 105, 136, 1272, 397, 1267, 1529, 1271, 396, 1275, 398, 1317, 1316, 179, 181, 920, 1348, 1496, 665, 766, 899, 1585, 655, 1063, 351, 1417, 646, 1265, 197, 110, 1103, 183, 529, 1639, 1424, 1424, 1517, 1517, 1423, 1237, 1237, 1514, 1514, 1238, 1644, 1644, 1520, 1520, 1643, 826, 826, 1508, 1508, 825, 1054, 1512, 1053, 1478, 1478, 1518, 1518, 1477, 457, 457, 1503, 1503, 456, 1565, 1565, 1519, 1519, 1564, 828, 1509, 827, 878, 878, 1510, 1510, 873, 902, 1511, 1511, 901, 1304, 1304, 1515, 1515, 1303, 809, 809, 1506, 1506, 808, 806, 806, 1505, 1505, 805, 1415, 1415, 1516, 1516, 1414, 505, 1504, 504, 812, 1507, 811, 1705, 1521, 1704, 1058, 1058, 1513, 1513, 1057, 194, 1502, 193, 338, 1586, 55, 3, 3, 11, 11, 13, 13, 18, 18, 12, 12, 12, 12, 8, 8, 4, 4, 7, 7, 17, 17, 19, 19, 6, 6, 15, 15, 9, 9, 16, 16, 5, 5, 14, 14, 10, 10, 727, 1622, 1446, 644, 1088, 1087, 819, 1037, 1047, 1706, 1649, 1279, 1250, 1212, 1149, 977, 954, 939, 925, 784, 772, 429, 198, 159, 140, 1706, 1649, 1279, 1250, 1212, 1149, 977, 954, 939, 925, 784, 772, 429, 198, 159, 140, 1717, 1660, 1295, 1261, 1223, 1160, 988, 965, 949, 937, 795, 782, 440, 210, 171, 152, 1716, 1659, 1294, 1260, 1222, 1159, 987, 964, 948, 936, 794, 781, 439, 209, 170, 151, 1715, 1658, 1293, 1259, 1221, 1158, 986, 963, 947, 935, 793, 780, 438, 208, 169, 150, 1709, 1652, 1286, 1253, 1215, 1152, 980, 957, 941, 929, 787, 774, 432, 201, 162, 143, 596, 595, 562, 545, 544, 543, 542, 541, 540, 539, 538, 537, 536, 535, 534, 533, 594, 593, 592, 591, 590, 589, 588, 587, 586, 585, 584, 583, 582, 581, 580, 579, 578, 577, 576, 575, 574, 573, 572, 571, 570, 569, 568, 567, 566, 565, 564, 563, 561, 560, 559, 558, 557, 556, 555, 554, 553, 552, 551, 550, 549, 548, 547, 546, 1711, 1712, 1713, 1714, 1654, 1655, 1656, 1657, 1289, 1290, 1291, 1292, 1255, 1256, 1257, 1258, 1217, 1218, 1219, 1220, 1154, 1155, 1156, 1157, 982, 983, 984, 985, 959, 960, 961, 962, 943, 944, 945, 946, 931, 932, 933, 934, 789, 790, 791, 792, 776, 777, 778, 779, 434, 435, 436, 437, 204, 205, 206, 207, 165, 166, 167, 168, 146, 147, 148, 149, 1202, 413, 1411, 816, 215, 848, 737, 485, 1077, 454, 1420, 1668, 1664, 1492, 1499, 1490, 1497, 1494, 133, 1523, 750, 768, 329, 517, 513, 651, 661, 656, 508, 506, 990, 515, 659, 510, 1525, 418, 852, 741, 488, 1080, 1588, 1062, 297, 243, 242, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 298, 281, 278, 279, 280, 239, 238, 283, 284, 285, 286, 282, 287, 270, 271, 272, 273, 269, 274, 247, 248, 249, 250, 246, 251, 291, 292, 293, 294, 290, 295, 245, 299, 322, 325, 321, 323, 324, 316, 320, 317, 314, 315, 319, 318, 301, 304, 300, 303, 302, 237, 305, 276, 277, 240, 241, 240, 258, 259, 260, 261, 258, 258, 258, 258, 258, 258, 258, 256, 263, 266, 267, 268, 264, 254, 253, 253, 289, 257, 265, 265, 265, 265, 255, 307, 306, 308, 309, 244, 288, 275, 252, 296, 310, 311, 312, 313, 1590, 1591, 1592, 1593, 1616, 98, 99, 100, 100, 1501, 1501, 97, 605, 637, 640, 639, 638, 636, 635, 616, 615, 614, 613, 612, 611, 610, 609, 608, 607, 606, 617, 631, 634, 633, 632, 630, 629, 628, 627, 626, 625, 624, 623, 622, 621, 620, 619, 618, 1702, 1568, 1566, 1567, 1647, 1067, 178, 184, 1313, 20, 185, 131, 422, 445, 446, 525, 771, 885, 1025, 1093, 1351, 1407, 1096, 1059, 1315, 25, 1099, 524, 1142, 27, 107, 156, 157, 182, 213, 337, 372, 375, 520, 522, 690, 691, 692, 761, 798, 1033, 1068, 1086, 1097, 1098, 1104, 1107, 1198, 1266, 1298, 1301, 1302, 1314, 1346, 1379, 1443, 1489, 1549, 1575, 1576, 1584, 1587, 1617, 526, 60, 65, 130, 154, 132, 196, 353, 420, 452, 519, 527, 528, 532, 653, 658, 663, 664, 693, 694, 695, 813, 807, 820, 822, 823, 917, 918, 992, 993, 1040, 1064, 1108, 1165, 1200, 1227, 1239, 1263, 1264, 1297, 1309, 1377, 1378, 1418, 1444, 1630, 1631, 1347, 971, 1570, 883, 512, 423, 1583, 1479, 217, 450, 1041, 1145, 1065, 654, 144, 1102, 21, 22, 415, 340, 262, 641, 1042, 158, 1413, 1720, 1619, 1620, 1143, 1243, 448, 447, 1241, 602, 1043, 1692, 1557, 866, 748, 498, 1089, 1684, 1547, 844, 734, 481, 1074, 1671, 1536, 831, 720, 468, 1072, 1678, 1541, 838, 726, 475, 1073, 1691, 1554, 862, 746, 495, 1083, 1694, 1560, 869, 752, 501, 1092, 135, 348, 379, 523, 642, 650, 921, 1147, 1148, 1281, 1311, 1349, 1569, 1578, 1594, 1625, 183, 183, 183, 183, 183, 367, 368, 366, 369, 363, 365, 370, 364, 359, 360, 358, 361, 355, 357, 362, 356, 972, 968, 973, 970, 1629, 969, 1621, 1579, 760, 1318, 1318, 1318, 1318, 1318, 1533, 1532, 28, 44, 50, 29, 51, 53, 47, 46, 36, 48, 31, 45, 32, 33, 34, 35, 38, 40, 41, 42, 39, 52, 43, 30, 37, 49, 54, 994, 1011, 1019, 995, 1020, 1022, 1016, 1015, 1003, 1017, 998, 1012, 999, 1e3, 1001, 1002, 1005, 1007, 1008, 1009, 1006, 1021, 1010, 997, 1004, 1018, 1023, 1319, 1335, 1341, 1320, 1342, 1344, 1338, 1337, 1327, 1339, 1322, 1336, 1323, 1324, 1325, 1326, 1329, 1331, 1332, 1333, 1330, 1343, 1334, 1321, 1328, 1340, 1345, 1380, 1396, 1402, 1381, 1403, 1405, 1399, 1398, 1388, 1400, 1383, 1397, 1384, 1385, 1386, 1387, 1390, 1392, 1393, 1394, 1391, 1404, 1395, 1382, 1389, 1401, 1406, 427, 425, 426, 428, 424, 892, 890, 891, 893, 889, 897, 895, 896, 898, 894, 1372, 1375, 1354, 1355, 1356, 1357, 1360, 1362, 1363, 1364, 1361, 1373, 1365, 1359, 1371, 1376, 1374, 1369, 1358, 1366, 1370, 1353, 1471, 1474, 1449, 1450, 1451, 1452, 1455, 1457, 1458, 1459, 1456, 1472, 1460, 1454, 1469, 1476, 1473, 1466, 1453, 1464, 1468, 1448, 685, 688, 669, 670, 671, 672, 675, 677, 678, 679, 676, 686, 680, 674, 684, 689, 687, 682, 673, 681, 683, 668, 92, 95, 74, 75, 76, 77, 80, 82, 83, 84, 81, 93, 85, 79, 91, 96, 94, 89, 78, 86, 90, 73, 1697, 1553, 859, 745, 493, 1341, 765, 451, 530, 155, 503, 502, 1268, 399, 850, 739, 400, 339, 1278, 854, 864, 401, 1094, 976, 1307, 459, 460, 464, 458, 461, 462, 1530, 747, 967, 975, 1276, 1246, 1163, 814, 1247, 1626, 1633, 1632, 1419, 521, 1527, 1075, 382, 381, 1528, 402, 403, 404, 405, 405, 405, 405, 405, 405, 58, 1637, 1635, 1636, 1638, 1634, 1670, 1687, 1688, 1535, 1550, 1551, 830, 851, 855, 719, 740, 743, 467, 487, 490, 1071, 1079, 1082, 996, 1013, 1014, 1352, 1367, 1368, 72, 87, 88, 1090, 1024, 1274, 1623, 1624, 1235, 1481, 715, 139, 770, 395, 810, 647, 1136, 463, 1277, 1703, 24, 1139, 405, 405, 405, 405, 405, 870, 1134, 1133, 1131, 1132, 1135, 1130, 1129, 1060, 1061, 1061, 1061, 1061, 1061, 1137, 1236, 380, 1140, 1310, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 1146, 354, 354, 1100, 1100, 1240, 1240, 598, 598, 1618, 1618, 1066, 1066, 56, 56, 1095, 1095],
      KI = 12795,
      SI = [0];
    let fI = null;

    function GI(II) {
      var LI;
      if (!Number.isInteger(II) || II <= 0 || II >= KI || SI.includes(II)) return null;
      if (null === fI) {
        fI = new Map;
        let II = 0;
        for (let LI = 0; LI < XI.length; LI++) II += XI[LI], fI.set(II, AI[aI[LI]])
      }
      return null !== (LI = fI.get(II)) && void 0 !== LI ? LI : ""
    }

    function uI(II) {
      const LI = GI(II);
      return null === LI ? null : "" === LI ? eI(54141) : eI(55572)(`./${LI}.png`)
    }
  },
  55572: (II, LI, eI) => {
    var AI = {
      "./67.png": 55579,
      "./67_projectile_base.png": 55582,
      "./67_projectile_boosted.png": 55590,
      "./AK-47.png": 55595,
      "./AWP.png": 55602,
      "./Block-19.png": 55608,
      "./DMR.png": 55613,
      "./Deagle.png": 55622,
      "./Double-barreled.png": 55626,
      "./FMR.png": 55634,
      "./GPMG.png": 55636,
      "./M16.png": 55645,
      "./M1911.png": 55651,
      "./MP40.png": 55657,
      "./Mini Izu.png": 55660,
      "./Minigun.png": 55662,
      "./SKAR.png": 55665,
      "./Striker-12.png": 55672,
      "./TAR-21.png": 55681,
      "./VSR.png": 55684,
      "./abyss_carp.png": 55693,
      "./acorn.png": 55697,
      "./acorn_jelly.png": 55705,
      "./active_radar.png": 55710,
      "./advanced_coupler.png": 55715,
      "./aether_minnow.png": 55719,
      "./allium.png": 55727,
      "./alpha_moon_strongfish.png": 55729,
      "./amethite.png": 55732,
      "./amethite_armour_2.png": 55740,
      "./amethite_axe.png": 55744,
      "./amethite_boomerang.png": 55753,
      "./amethite_boots.png": 55760,
      "./amethite_bow.png": 55766,
      "./amethite_bow_charging_2.png": 55774,
      "./amethite_bow_charging_3.png": 55776,
      "./amethite_bow_charging_4.png": 55781,
      "./amethite_chestplate.png": 55786,
      "./amethite_club.png": 55791,
      "./amethite_crossbow.png": 55798,
      "./amethite_crossbow_charged.png": 55804,
      "./amethite_crossbow_charging_2.png": 55810,
      "./amethite_crossbow_charging_3.png": 55813,
      "./amethite_crossbow_charging_4.png": 55817,
      "./amethite_dagger.png": 55819,
      "./amethite_fragment.png": 55826,
      "./amethite_gauntlets.png": 55831,
      "./amethite_helmet.png": 55837,
      "./amethite_hoe.png": 55842,
      "./amethite_leggings.png": 55849,
      "./amethite_mace.png": 55854,
      "./amethite_pickaxe.png": 55863,
      "./amethite_shovel.png": 55865,
      "./amethite_spear.png": 55871,
      "./amethite_sword.png": 55878,
      "./amethite_whip.png": 55880,
      "./ammo.png": 55882,
      "./amphibious_buggy.png": 55887,
      "./apple.png": 55891,
      "./arc_caster.png": 55900,
      "./armored_car.png": 55905,
      "./armoured_searobin.png": 55909,
      "./arrow.png": 55912,
      "./artisan_axe.png": 55918,
      "./artisan_bench.png": 55921,
      "./artisan_shears.png": 55925,
      "./ash_lionfish.png": 55929,
      "./aspen_door.png": 55931,
      "./aspen_fence.png": 55933,
      "./aspen_fence_gate.png": 55937,
      "./aspen_item_pedestal.png": 55942,
      "./aspen_sapling.png": 55949,
      "./aspen_trapdoor.png": 55958,
      "./astral_armour_2.png": 55967,
      "./astral_blade.png": 55969,
      "./astral_boots.png": 55975,
      "./astral_bow.png": 55981,
      "./astral_bow_charging_2.png": 55983,
      "./astral_bow_charging_3.png": 55992,
      "./astral_bow_charging_4.png": 56001,
      "./astral_chestplate.png": 56007,
      "./astral_club.png": 56015,
      "./astral_crossbow.png": 56018,
      "./astral_crossbow_charged.png": 56022,
      "./astral_crossbow_charging_2.png": 56030,
      "./astral_crossbow_charging_3.png": 56034,
      "./astral_crossbow_charging_4.png": 56040,
      "./astral_dagger.png": 56045,
      "./astral_gauntlets.png": 56051,
      "./astral_guard.png": 56055,
      "./astral_handle.png": 56059,
      "./astral_helmet.png": 56061,
      "./astral_leggings.png": 56065,
      "./astral_mace.png": 56069,
      "./astral_shard.png": 56077,
      "./astral_spear.png": 56086,
      "./astral_staff.png": 56089,
      "./astral_sword.png": 56098,
      "./astral_whip.png": 56102,
      "./aura_xp_arrow.png": 56108,
      "./aura_xp_fragment.png": 56112,
      "./aura_xp_orb.png": 56114,
      "./aura_xp_potion.png": 56116,
      "./auto_miner.png": 56121,
      "./autominer_lunite.png": 56126,
      "./autumn_fern.png": 56131,
      "./azure_bluet.png": 56137,
      "./baked_potato.png": 56144,
      "./ball.png": 56147,
      "./bamboo_catfish.png": 56151,
      "./banana.png": 56158,
      "./banana_seeds.png": 56165,
      "./bandolier.png": 56174,
      "./banner_black.png": 56179,
      "./banner_blue.png": 56185,
      "./banner_brown.png": 56187,
      "./banner_cyan.png": 56194,
      "./banner_draugr.png": 56196,
      "./banner_gray.png": 56201,
      "./banner_green.png": 56208,
      "./banner_light_blue.png": 56210,
      "./banner_light_gray.png": 56216,
      "./banner_lime.png": 56224,
      "./banner_magenta.png": 56233,
      "./banner_orange.png": 56240,
      "./banner_pink.png": 56245,
      "./banner_purple.png": 56247,
      "./banner_rainbow.png": 56251,
      "./banner_red.png": 56253,
      "./banner_skull.png": 56262,
      "./banner_white.png": 56269,
      "./banner_yellow.png": 56271,
      "./barefrost_toothfish.png": 56277,
      "./barnaclejaw.png": 56281,
      "./basalt_pipefish.png": 56286,
      "./bear_spawn_orb.png": 56295,
      "./bear_spawner_block_icon.png": 56297,
      "./beef_stew.png": 56299,
      "./beetroot.png": 56301,
      "./beetroot_plant_stage0.png": 56307,
      "./beetroot_plant_stage1.png": 56313,
      "./beetroot_plant_stage2.png": 56317,
      "./beetroot_seeds.png": 56323,
      "./berry_bush_stage0.png": 56330,
      "./bin.png": 56334,
      "./biomass.png": 56342,
      "./black_balloon.png": 56349,
      "./black_bed.png": 56358,
      "./black_directional_arrow.png": 56366,
      "./black_heavy_paintball_gun.png": 56371,
      "./black_ice_rod.png": 56374,
      "./black_kart.png": 56382,
      "./black_paint_bow.png": 56390,
      "./black_paint_bow_charging_2.png": 56399,
      "./black_paint_bow_charging_3.png": 56401,
      "./black_paint_bow_charging_4.png": 56409,
      "./black_paintball.png": 56413,
      "./black_paintball_gun.png": 56419,
      "./black_popup_tower.png": 56424,
      "./black_strongbed.png": 56427,
      "./blackfin_icefish.png": 56436,
      "./blackfire_fuel_cell.png": 56441,
      "./blackwater_bream.png": 56447,
      "./blackwater_leviathan.png": 56454,
      "./blinding_pebble.png": 56458,
      "./blue_balloon.png": 56461,
      "./blue_bed.png": 56470,
      "./blue_directional_arrow.png": 56475,
      "./blue_heavy_paintball_gun.png": 56484,
      "./blue_kart.png": 56493,
      "./blue_orchid.png": 56497,
      "./blue_paint_bow.png": 56503,
      "./blue_paint_bow_charging_2.png": 56508,
      "./blue_paint_bow_charging_3.png": 56510,
      "./blue_paint_bow_charging_4.png": 56518,
      "./blue_paintball.png": 56525,
      "./blue_paintball_gun.png": 56531,
      "./blue_popup_tower.png": 56538,
      "./blue_present.png": 56544,
      "./blue_strongbed.png": 56546,
      "./blueberry_bush_stage0.png": 56549,
      "./blueberry_bush_stage1.png": 56555,
      "./blueberry_bush_stage2.png": 56559,
      "./board.png": 56564,
      "./bombfish.png": 56566,
      "./bone.png": 56572,
      "./bone_antlers_icon.png": 56575,
      "./bone_meal.png": 56583,
      "./boned_sturgeon.png": 56590,
      "./book.png": 56596,
      "./book_page.png": 56602,
      "./boomerang_fish.png": 56609,
      "./boulder_bass.png": 56611,
      "./bouncy_bomb.png": 56615,
      "./bowl.png": 56621,
      "./bowl_of_cranberries_1.png": 56629,
      "./bowl_of_cranberries_2.png": 56633,
      "./bowl_of_cranberries_3.png": 56638,
      "./bowl_of_cranberries_4.png": 56644,
      "./bowl_of_rice.png": 56648,
      "./brain_rot_arrow.png": 56657,
      "./brain_rot_potion.png": 56662,
      "./bread.png": 56669,
      "./brimstone_spikefish.png": 56672,
      "./brood_sac.png": 56680,
      "./brown_balloon.png": 56685,
      "./brown_bed.png": 56694,
      "./brown_directional_arrow.png": 56698,
      "./brown_heavy_paintball_gun.png": 56704,
      "./brown_kart.png": 56706,
      "./brown_mushroom.png": 56714,
      "./brown_paint_bow.png": 56716,
      "./brown_paint_bow_charging_2.png": 56721,
      "./brown_paint_bow_charging_3.png": 56727,
      "./brown_paint_bow_charging_4.png": 56731,
      "./brown_paintball.png": 56734,
      "./brown_paintball_gun.png": 56739,
      "./brown_popup_tower.png": 56744,
      "./brown_strongbed.png": 56747,
      "./bucket.png": 56755,
      "./bull_shark.png": 56760,
      "./camel_painting.png": 56768,
      "./camel_painting_option2.png": 56777,
      "./camel_spawn_orb.png": 56783,
      "./camel_spawner_block_icon.png": 56785,
      "./carbon_rod.png": 56794,
      "./carpet_black_icon.png": 56803,
      "./carpet_blue_icon.png": 56812,
      "./carpet_brown_icon.png": 56819,
      "./carpet_cyan_icon.png": 56825,
      "./carpet_gray_icon.png": 56830,
      "./carpet_green_icon.png": 56834,
      "./carpet_light_blue_icon.png": 56839,
      "./carpet_light_gray_icon.png": 56841,
      "./carpet_lime_icon.png": 56846,
      "./carpet_magenta_icon.png": 56849,
      "./carpet_orange_icon.png": 56856,
      "./carpet_pink_icon.png": 56860,
      "./carpet_purple_icon.png": 56867,
      "./carpet_red_icon.png": 56874,
      "./carpet_white_icon.png": 56882,
      "./carpet_yellow_icon.png": 56888,
      "./carrot.png": 56895,
      "./carrot_plant_stage0.png": 56901,
      "./carrot_plant_stage1.png": 56909,
      "./carrot_plant_stage2.png": 56914,
      "./carrot_seeds.png": 56919,
      "./catnip.png": 56922,
      "./caught_bear_default.png": 56930,
      "./caught_camel_brown.png": 56939,
      "./caught_camel_default.png": 56947,
      "./caught_cave_golem_default.png": 56951,
      "./caught_cave_golem_iron.png": 56954,
      "./caught_cow_cream.png": 56963,
      "./caught_cow_default.png": 56966,
      "./caught_crone_default.png": 56972,
      "./caught_deer_default.png": 56981,
      "./caught_diamond_goofy_golem_bare.png": 56983,
      "./caught_diamond_goofy_golem_default.png": 56991,
      "./caught_diamond_goofy_golem_flaking.png": 57e3,
      "./caught_diamond_goofy_golem_patchy.png": 57002,
      "./caught_diamond_goofy_golem_shedding.png": 57007,
      "./caught_diamond_goofy_golem_stone.png": 57014,
      "./caught_diamond_guardian_default.png": 57018,
      "./caught_draugr_huntress_default.png": 57021,
      "./caught_draugr_knight_default.png": 57025,
      "./caught_draugr_reaver_default.png": 57029,
      "./caught_draugr_skeleton_default.png": 57033,
      "./caught_draugr_warper_default.png": 57038,
      "./caught_draugr_zombie_default.png": 57044,
      "./caught_draugr_zombie_longHairChestplate.png": 57049,
      "./caught_draugr_zombie_longHairClothed.png": 57053,
      "./caught_draugr_zombie_shortHairClothed.png": 57059,
      "./caught_fish.png": 57066,
      "./caught_frost_golem_default.png": 57075,
      "./caught_frost_skeleton_default.png": 57080,
      "./caught_frost_wraith_default.png": 57085,
      "./caught_frost_zombie_default.png": 57094,
      "./caught_frost_zombie_longHairChestplate.png": 57102,
      "./caught_frost_zombie_shortHairClothed.png": 57105,
      "./caught_gold_goofy_golem_bare.png": 57111,
      "./caught_gold_goofy_golem_default.png": 57114,
      "./caught_gold_goofy_golem_flaking.png": 57122,
      "./caught_gold_goofy_golem_patchy.png": 57128,
      "./caught_gold_goofy_golem_shedding.png": 57134,
      "./caught_gold_goofy_golem_stone.png": 57142,
      "./caught_gold_guardian_default.png": 57150,
      "./caught_gold_watermelon_stag_default.png": 57156,
      "./caught_gorilla_default.png": 57161,
      "./caught_horse_black.png": 57166,
      "./caught_horse_brown.png": 57171,
      "./caught_horse_cream.png": 57173,
      "./caught_horse_default.png": 57180,
      "./caught_iron_goofy_golem_bare.png": 57182,
      "./caught_iron_goofy_golem_default.png": 57185,
      "./caught_iron_goofy_golem_flaking.png": 57192,
      "./caught_iron_goofy_golem_patchy.png": 57196,
      "./caught_iron_goofy_golem_shedding.png": 57198,
      "./caught_iron_goofy_golem_stone.png": 57207,
      "./caught_iron_guardian_default.png": 57212,
      "./caught_magma_golem_default.png": 57218,
      "./caught_moonstone_goofy_golem_bare.png": 57222,
      "./caught_moonstone_goofy_golem_default.png": 57228,
      "./caught_moonstone_goofy_golem_flaking.png": 57233,
      "./caught_moonstone_goofy_golem_patchy.png": 57239,
      "./caught_moonstone_goofy_golem_shedding.png": 57242,
      "./caught_moonstone_goofy_golem_stone.png": 57250,
      "./caught_moonstone_guardian_default.png": 57259,
      "./caught_pig_default.png": 57266,
      "./caught_sheep_default.png": 57275,
      "./caught_slime_default.png": 57279,
      "./caught_spirit_bear_default.png": 57285,
      "./caught_spirit_golem_default.png": 57291,
      "./caught_spirit_gorilla_default.png": 57298,
      "./caught_spirit_stag_default.png": 57300,
      "./caught_spirit_wolf_default.png": 57304,
      "./caught_stag_default.png": 57312,
      "./caught_stalker_crimson.png": 57321,
      "./caught_stalker_default.png": 57326,
      "./caught_stalker_frost.png": 57332,
      "./caught_stalker_void.png": 57335,
      "./caught_tiki_terror_default.png": 57338,
      "./caught_tiki_terror_titan.png": 57342,
      "./caught_tiki_terror_tormentor.png": 57346,
      "./caught_tiki_terror_tyrant.png": 57355,
      "./caught_wildcat_black.png": 57362,
      "./caught_wildcat_calico.png": 57365,
      "./caught_wildcat_default.png": 57367,
      "./caught_wildcat_grey.png": 57376,
      "./caught_wildcat_leopard.png": 57378,
      "./caught_wildcat_siamese.png": 57386,
      "./caught_wildcat_tabby.png": 57390,
      "./caught_wolf_brown.png": 57393,
      "./caught_wolf_default.png": 57401,
      "./caught_wolf_grey.png": 57403,
      "./caught_wolf_spectral.png": 57410,
      "./caught_wolf_white.png": 57416,
      "./cauliflower_plant_stage0.png": 57422,
      "./cauliflower_plant_stage1.png": 57429,
      "./cauliflower_plant_stage2.png": 57433,
      "./cave_golem_spawn_orb.png": 57437,
      "./cave_golem_spawner_block_icon.png": 57445,
      "./cedar_door.png": 57454,
      "./cedar_fence.png": 57459,
      "./cedar_fence_gate.png": 57463,
      "./cedar_item_pedestal.png": 57472,
      "./cedar_sapling.png": 57476,
      "./cedar_trapdoor.png": 57481,
      "./channel_sawfish.png": 57485,
      "./chaos_potion.png": 57489,
      "./charcoal.png": 57497,
      "./cheese.png": 57503,
      "./cherry.png": 57510,
      "./cherry_door.png": 57519,
      "./cherry_fence.png": 57528,
      "./cherry_fence_gate.png": 57534,
      "./cherry_item_pedestal.png": 57538,
      "./cherry_sapling.png": 57541,
      "./cherry_trapdoor.png": 57549,
      "./chicken.png": 57554,
      "./chili_pepper.png": 57562,
      "./chili_pepper_seeds.png": 57565,
      "./choir_bell.png": 57567,
      "./chunk_map.png": 57573,
      "./cinder_leviathan.png": 57580,
      "./city_mini.png": 57585,
      "./clock_gold_early_day.png": 57591,
      "./clock_gold_early_night.png": 57599,
      "./clock_gold_late_day.png": 57606,
      "./clock_gold_late_night.png": 57610,
      "./clock_gold_midday.png": 57613,
      "./clock_gold_midnight.png": 57617,
      "./clock_gold_sunrise.png": 57621,
      "./clock_gold_sunset.png": 57625,
      "./clock_wood_early_day.png": 57628,
      "./clock_wood_early_night.png": 57632,
      "./clock_wood_late_day.png": 57637,
      "./clock_wood_late_night.png": 57639,
      "./clock_wood_midday.png": 57647,
      "./clock_wood_midnight.png": 57649,
      "./clock_wood_sunrise.png": 57655,
      "./clock_wood_sunset.png": 57658,
      "./coal.png": 57661,
      "./coastal_mullet.png": 57667,
      "./cobweb.png": 57674,
      "./coconut.png": 57681,
      "./coelacanth.png": 57690,
      "./coffee_plant_stage0.png": 57692,
      "./coffee_plant_stage1.png": 57694,
      "./coffee_plant_stage2.png": 57699,
      "./coleslaw.png": 57703,
      "./comet_beacon.png": 57711,
      "./comet_core.png": 57714,
      "./comet_shard.png": 57717,
      "./compass.png": 57726,
      "./compass_dir_10.png": 57733,
      "./compass_dir_11.png": 57741,
      "./compass_dir_12.png": 57744,
      "./compass_dir_2.png": 57751,
      "./compass_dir_3.png": 57760,
      "./compass_dir_4.png": 57764,
      "./compass_dir_5.png": 57772,
      "./compass_dir_6.png": 57778,
      "./compass_dir_7.png": 57782,
      "./compass_dir_8.png": 57791,
      "./compass_dir_9.png": 57797,
      "./containment_plate.png": 57805,
      "./cooked_mutton.png": 57810,
      "./cooked_porkchop.png": 57813,
      "./cooked_venison.png": 57815,
      "./copper_bar.png": 57823,
      "./copper_grit.png": 57830,
      "./copper_wire.png": 57832,
      "./core_tier_2.png": 57838,
      "./core_tier_3.png": 57845,
      "./core_tier_4.png": 57848,
      "./core_tier_5.png": 57857,
      "./corn.png": 57861,
      "./corn_seeds.png": 57865,
      "./cornbread.png": 57874,
      "./cornflower.png": 57882,
      "./cotton.png": 57891,
      "./cotton_seeds.png": 57893,
      "./cow_painting.png": 57902,
      "./cow_spawn_orb.png": 57908,
      "./cow_spawner_block_icon.png": 57911,
      "./cows_milk.png": 57913,
      "./cracked_coconut.png": 57918,
      "./cranberries.png": 57927,
      "./crimson_trapdoor.png": 57929,
      "./crone_spawn_orb.png": 57934,
      "./crone_spawner_block_icon.png": 57939,
      "./crowned_flame_angelfish.png": 57943,
      "./crystal.png": 57946,
      "./crystalized_wheatfish.png": 57953,
      "./cursed_rod.png": 57958,
      "./cursemetal_armour_2.png": 57961,
      "./cursemetal_boots.png": 57966,
      "./cursemetal_chestplate.png": 57973,
      "./cursemetal_gauntlets.png": 57980,
      "./cursemetal_helmet.png": 57988,
      "./cursemetal_leggings.png": 57995,
      "./cyan_balloon.png": 58001,
      "./cyan_bed.png": 58007,
      "./cyan_directional_arrow.png": 58013,
      "./cyan_heavy_paintball_gun.png": 58017,
      "./cyan_kart.png": 58021,
      "./cyan_paint_bow.png": 58025,
      "./cyan_paint_bow_charging_2.png": 58028,
      "./cyan_paint_bow_charging_3.png": 58034,
      "./cyan_paint_bow_charging_4.png": 58037,
      "./cyan_paintball.png": 58040,
      "./cyan_paintball_gun.png": 58047,
      "./cyan_popup_tower.png": 58055,
      "./cyan_strongbed.png": 58064,
      "./dandelion.png": 58069,
      "./dangling_rope.png": 58077,
      "./dangling_vine.png": 58083,
      "./darter.png": 58088,
      "./darter_shadow.png": 58095,
      "./date_pudding.png": 58104,
      "./date_pudding_option2.png": 58107,
      "./dates.png": 58113,
      "./dates_option2.png": 58121,
      "./dead_bush.png": 58126,
      "./deep_sea_rod.png": 58132,
      "./deepbite_drill_tip.png": 58138,
      "./deepwater_lanternfish.png": 58146,
      "./deer_painting.png": 58151,
      "./deer_spawn_orb.png": 58160,
      "./deer_spawner_block_icon.png": 58163,
      "./defense_arrow.png": 58165,
      "./defense_potion.png": 58172,
      "./deposit_seed_coal.png": 58180,
      "./deposit_seed_copper.png": 58184,
      "./deposit_seed_gold.png": 58190,
      "./deposit_seed_iron.png": 58197,
      "./deposit_seed_stone.png": 58204,
      "./deposit_seed_uranium.png": 58213,
      "./deposit_seed_voltite.png": 58215,
      "./diamond.png": 58221,
      "./diamond_armour_2.png": 58227,
      "./diamond_axe.png": 58232,
      "./diamond_blade.png": 58237,
      "./diamond_boomerang.png": 58246,
      "./diamond_boots.png": 58252,
      "./diamond_bow.png": 58260,
      "./diamond_bow_charging_2.png": 58266,
      "./diamond_bow_charging_3.png": 58270,
      "./diamond_bow_charging_4.png": 58275,
      "./diamond_chestplate.png": 58277,
      "./diamond_club.png": 58281,
      "./diamond_crossbow.png": 58285,
      "./diamond_crossbow_charged.png": 58289,
      "./diamond_crossbow_charging_2.png": 58296,
      "./diamond_crossbow_charging_3.png": 58300,
      "./diamond_crossbow_charging_4.png": 58306,
      "./diamond_dagger.png": 58308,
      "./diamond_enchanting_table.png": 58314,
      "./diamond_fragment.png": 58321,
      "./diamond_gauntlets.png": 58328,
      "./diamond_goofy_golem_spawn_orb.png": 58332,
      "./diamond_goofy_golem_spawner_block_icon.png": 58338,
      "./diamond_guard.png": 58344,
      "./diamond_guardian_spawn_orb.png": 58348,
      "./diamond_guardian_spawner_block_icon.png": 58357,
      "./diamond_handle.png": 58362,
      "./diamond_helmet.png": 58371,
      "./diamond_hoe.png": 58375,
      "./diamond_key.png": 58378,
      "./diamond_leggings.png": 58385,
      "./diamond_mace.png": 58393,
      "./diamond_pickaxe.png": 58396,
      "./diamond_shovel.png": 58401,
      "./diamond_spear.png": 58407,
      "./diamond_sword.png": 58415,
      "./diamond_trophy.png": 58421,
      "./diamond_whip.png": 58427,
      "./doom_crest.png": 58429,
      "./doom_rivet.png": 58438,
      "./double_jump_arrow.png": 58440,
      "./double_jump_potion.png": 58445,
      "./draugr_huntress_spawn_orb.png": 58453,
      "./draugr_huntress_spawner_block_icon.png": 58455,
      "./draugr_knight_spawn_orb.png": 58460,
      "./draugr_knight_spawner_block_icon.png": 58467,
      "./draugr_reaver_spawn_orb.png": 58471,
      "./draugr_reaver_spawner_block_icon.png": 58474,
      "./draugr_rod.png": 58478,
      "./draugr_skeleton_spawn_orb.png": 58483,
      "./draugr_skeleton_spawner_block_icon.png": 58489,
      "./draugr_warper_spawn_orb.png": 58491,
      "./draugr_warper_spawner_block_icon.png": 58496,
      "./draugr_zombie_spawn_orb.png": 58501,
      "./draugr_zombie_spawner_block_icon.png": 58508,
      "./driftice_capelin.png": 58510,
      "./driftwood_catfish.png": 58514,
      "./dusk_moss.png": 58520,
      "./eagle_ray.png": 58525,
      "./egg.png": 58532,
      "./eldertide_leviathan.png": 58538,
      "./electric_eel.png": 58543,
      "./ellie_fish.png": 58546,
      "./ember_chub.png": 58549,
      "./embermark_wrasse.png": 58553,
      "./empty_armor_slot_boots.png": 58561,
      "./empty_armor_slot_chestplate.png": 58570,
      "./empty_armor_slot_gauntlets.png": 58578,
      "./empty_armor_slot_helmet.png": 58585,
      "./empty_armor_slot_leggings.png": 58592,
      "./empty_bottle.png": 58595,
      "./empty_fuel_cell.png": 58598,
      "./empty_spawner_block_icon.png": 58601,
      "./eviota_vader.png": 58610,
      "./explosive_paint_black.png": 58617,
      "./explosive_paint_blue.png": 58621,
      "./explosive_paint_brown.png": 58627,
      "./explosive_paint_cyan.png": 58629,
      "./explosive_paint_gray.png": 58632,
      "./explosive_paint_green.png": 58635,
      "./explosive_paint_light_blue.png": 58640,
      "./explosive_paint_light_gray.png": 58643,
      "./explosive_paint_lime.png": 58652,
      "./explosive_paint_magenta.png": 58657,
      "./explosive_paint_orange.png": 58663,
      "./explosive_paint_pink.png": 58667,
      "./explosive_paint_purple.png": 58671,
      "./explosive_paint_quick_black.png": 58676,
      "./explosive_paint_quick_blue.png": 58680,
      "./explosive_paint_quick_brown.png": 58682,
      "./explosive_paint_quick_cyan.png": 58689,
      "./explosive_paint_quick_gray.png": 58698,
      "./explosive_paint_quick_green.png": 58703,
      "./explosive_paint_quick_light_blue.png": 58708,
      "./explosive_paint_quick_light_gray.png": 58714,
      "./explosive_paint_quick_lime.png": 58716,
      "./explosive_paint_quick_magenta.png": 58723,
      "./explosive_paint_quick_orange.png": 58725,
      "./explosive_paint_quick_pink.png": 58734,
      "./explosive_paint_quick_purple.png": 58743,
      "./explosive_paint_quick_red.png": 58747,
      "./explosive_paint_quick_white.png": 58753,
      "./explosive_paint_quick_yellow.png": 58760,
      "./explosive_paint_red.png": 58767,
      "./explosive_paint_seeking_black.png": 58774,
      "./explosive_paint_seeking_blue.png": 58782,
      "./explosive_paint_seeking_brown.png": 58788,
      "./explosive_paint_seeking_cyan.png": 58790,
      "./explosive_paint_seeking_gray.png": 58798,
      "./explosive_paint_seeking_green.png": 58801,
      "./explosive_paint_seeking_light_blue.png": 58806,
      "./explosive_paint_seeking_light_gray.png": 58808,
      "./explosive_paint_seeking_lime.png": 58816,
      "./explosive_paint_seeking_magenta.png": 58822,
      "./explosive_paint_seeking_orange.png": 58826,
      "./explosive_paint_seeking_pink.png": 58834,
      "./explosive_paint_seeking_purple.png": 58842,
      "./explosive_paint_seeking_red.png": 58851,
      "./explosive_paint_seeking_white.png": 58854,
      "./explosive_paint_seeking_yellow.png": 58857,
      "./explosive_paint_sticky_black.png": 58865,
      "./explosive_paint_sticky_blue.png": 58873,
      "./explosive_paint_sticky_brown.png": 58875,
      "./explosive_paint_sticky_cyan.png": 58878,
      "./explosive_paint_sticky_gray.png": 58887,
      "./explosive_paint_sticky_green.png": 58890,
      "./explosive_paint_sticky_light_blue.png": 58896,
      "./explosive_paint_sticky_light_gray.png": 58903,
      "./explosive_paint_sticky_lime.png": 58907,
      "./explosive_paint_sticky_magenta.png": 58913,
      "./explosive_paint_sticky_orange.png": 58915,
      "./explosive_paint_sticky_pink.png": 58923,
      "./explosive_paint_sticky_purple.png": 58929,
      "./explosive_paint_sticky_red.png": 58938,
      "./explosive_paint_sticky_white.png": 58942,
      "./explosive_paint_sticky_yellow.png": 58945,
      "./explosive_paint_white.png": 58951,
      "./explosive_paint_yellow.png": 58956,
      "./extractor_pipe.png": 58962,
      "./f1_racer.png": 58967,
      "./fallen_pine_cone.png": 58976,
      "./fatBrownMushroom.png": 58983,
      "./fatRedMushroom.png": 58986,
      "./fertiliser.png": 58990,
      "./filter_pipe.png": 58993,
      "./fireball.png": 59002,
      "./firecracker.png": 59008,
      "./firecracker_black.png": 59013,
      "./firecracker_blue.png": 59021,
      "./firecracker_brown.png": 59026,
      "./firecracker_cyan.png": 59035,
      "./firecracker_gray.png": 59043,
      "./firecracker_green.png": 59049,
      "./firecracker_light_blue.png": 59057,
      "./firecracker_light_gray.png": 59060,
      "./firecracker_lime.png": 59067,
      "./firecracker_magenta.png": 59075,
      "./firecracker_orange.png": 59078,
      "./firecracker_pebble.png": 59084,
      "./firecracker_pebble_black.png": 59092,
      "./firecracker_pebble_blue.png": 59098,
      "./firecracker_pebble_brown.png": 59100,
      "./firecracker_pebble_cyan.png": 59109,
      "./firecracker_pebble_gray.png": 59113,
      "./firecracker_pebble_green.png": 59121,
      "./firecracker_pebble_light_blue.png": 59130,
      "./firecracker_pebble_light_gray.png": 59135,
      "./firecracker_pebble_lime.png": 59137,
      "./firecracker_pebble_magenta.png": 59142,
      "./firecracker_pebble_orange.png": 59144,
      "./firecracker_pebble_pink.png": 59147,
      "./firecracker_pebble_purple.png": 59154,
      "./firecracker_pebble_rainbow.png": 59158,
      "./firecracker_pebble_red.png": 59163,
      "./firecracker_pebble_white.png": 59169,
      "./firecracker_pebble_yellow.png": 59174,
      "./firecracker_pink.png": 59180,
      "./firecracker_purple.png": 59184,
      "./firecracker_rainbow.png": 59189,
      "./firecracker_red.png": 59191,
      "./firecracker_white.png": 59200,
      "./firecracker_yellow.png": 59203,
      "./fish_fillet.png": 59211,
      "./fish_n_chips.png": 59214,
      "./flashlight.png": 59223,
      "./floor_creator.png": 59230,
      "./fluid_pipe.png": 59233,
      "./flywheel.png": 59235,
      "./focus_lens.png": 59243,
      "./football.png": 59249,
      "./frag_grenade.png": 59255,
      "./fried_rice.png": 59261,
      "./frost_golem_spawn_orb.png": 59268,
      "./frost_golem_spawner_block_icon.png": 59270,
      "./frost_herring.png": 59277,
      "./frost_rod.png": 59279,
      "./frost_shard.png": 59287,
      "./frost_skeleton_spawn_orb.png": 59291,
      "./frost_skeleton_spawner_block_icon.png": 59294,
      "./frost_wolf_eel.png": 59298,
      "./frost_wraith_spawn_orb.png": 59302,
      "./frost_wraith_spawner_block_icon.png": 59308,
      "./frost_zombie_spawn_orb.png": 59315,
      "./frost_zombie_spawner_block_icon.png": 59317,
      "./frostpaint_notie.png": 59326,
      "./frozen_grenadier.png": 59329,
      "./fur.png": 59335,
      "./fur_armour_2.png": 59343,
      "./fur_chestplate.png": 59351,
      "./furnace.png": 59359,
      "./geo_armour_2.png": 59363,
      "./geo_boots.png": 59371,
      "./geo_bow.png": 59378,
      "./geo_bow_charging_2.png": 59381,
      "./geo_bow_charging_3.png": 59390,
      "./geo_bow_charging_4.png": 59395,
      "./geo_chestplate.png": 59398,
      "./geo_club.png": 59406,
      "./geo_crossbow.png": 59408,
      "./geo_crossbow_charged.png": 59414,
      "./geo_crossbow_charging_2.png": 59418,
      "./geo_crossbow_charging_3.png": 59426,
      "./geo_crossbow_charging_4.png": 59434,
      "./geo_dagger.png": 59438,
      "./geo_gauntlets.png": 59446,
      "./geo_helmet.png": 59448,
      "./geo_leggings.png": 59454,
      "./geo_mace.png": 59462,
      "./geo_shard.png": 59465,
      "./geo_spear.png": 59467,
      "./geo_staff.png": 59469,
      "./geo_sword.png": 59472,
      "./geo_whip.png": 59478,
      "./giant_grouper.png": 59485,
      "./giant_moray.png": 59487,
      "./giant_stingray.png": 59489,
      "./giant_trevally.png": 59495,
      "./glacial_lanternfish.png": 59504,
      "./glacial_silverfish.png": 59507,
      "./glass_black_pane.png": 59514,
      "./glass_blue_pane.png": 59518,
      "./glass_brown_pane.png": 59525,
      "./glass_cyan_pane.png": 59532,
      "./glass_gray_pane.png": 59534,
      "./glass_green_pane.png": 59536,
      "./glass_light_blue_pane.png": 59541,
      "./glass_light_gray_pane.png": 59543,
      "./glass_lime_pane.png": 59546,
      "./glass_magenta_pane.png": 59553,
      "./glass_orange_pane.png": 59558,
      "./glass_pane.png": 59561,
      "./glass_pink_pane.png": 59565,
      "./glass_purple_pane.png": 59574,
      "./glass_red_pane.png": 59578,
      "./glass_white_pane.png": 59580,
      "./glass_yellow_pane.png": 59587,
      "./glistering_melon_slice.png": 59589,
      "./glistering_watermelon_slice.png": 59596,
      "./glow_dust.png": 59599,
      "./glowing_mushroom.png": 59606,
      "./glowing_soup.png": 59610,
      "./gold_antlers_icon.png": 59619,
      "./gold_armour_2.png": 59628,
      "./gold_blade.png": 59631,
      "./gold_boomerang.png": 59637,
      "./gold_bow.png": 59643,
      "./gold_bow_charging_2.png": 59651,
      "./gold_bow_charging_3.png": 59657,
      "./gold_bow_charging_4.png": 59662,
      "./gold_carrot.png": 59668,
      "./gold_club.png": 59670,
      "./gold_coin.png": 59677,
      "./gold_crop.png": 59686,
      "./gold_crossbow.png": 59688,
      "./gold_crossbow_charged.png": 59697,
      "./gold_crossbow_charging_2.png": 59701,
      "./gold_crossbow_charging_3.png": 59710,
      "./gold_crossbow_charging_4.png": 59718,
      "./gold_dagger.png": 59727,
      "./gold_enchanting_table.png": 59736,
      "./gold_fragment.png": 59741,
      "./gold_goofy_golem_spawn_orb.png": 59749,
      "./gold_goofy_golem_spawner_block_icon.png": 59758,
      "./gold_grit.png": 59766,
      "./gold_guard.png": 59770,
      "./gold_guardian_spawn_orb.png": 59774,
      "./gold_guardian_spawner_block_icon.png": 59781,
      "./gold_handle.png": 59784,
      "./gold_ingot.png": 59786,
      "./gold_key.png": 59791,
      "./gold_mace.png": 59799,
      "./gold_plate.png": 59806,
      "./gold_spear.png": 59814,
      "./gold_trophy.png": 59822,
      "./gold_watermelon_stag_spawn_orb.png": 59826,
      "./gold_watermelon_stag_spawner_block_icon.png": 59833,
      "./gold_whip.png": 59842,
      "./golden_axe.png": 59849,
      "./golden_boots.png": 59852,
      "./golden_chestplate.png": 59857,
      "./golden_gauntlets.png": 59864,
      "./golden_helmet.png": 59871,
      "./golden_hoe.png": 59876,
      "./golden_leggings.png": 59879,
      "./golden_lucky_clover.png": 59887,
      "./golden_mahseer.png": 59894,
      "./golden_pickaxe.png": 59901,
      "./golden_shovel.png": 59904,
      "./golden_sword.png": 59910,
      "./goldheart_engine.png": 59919,
      "./golem_eye.png": 59925,
      "./golem_pickaxe.png": 59927,
      "./gorilla_spawn_orb.png": 59932,
      "./gorilla_spawner_block_icon.png": 59938,
      "./graphite.png": 59943,
      "./grass_snapper.png": 59945,
      "./gray_balloon.png": 59948,
      "./gray_bed.png": 59957,
      "./gray_heavy_paintball_gun.png": 59965,
      "./gray_kart.png": 59971,
      "./gray_paint_bow.png": 59979,
      "./gray_paint_bow_charging_2.png": 59985,
      "./gray_paint_bow_charging_3.png": 59988,
      "./gray_paint_bow_charging_4.png": 59992,
      "./gray_paintball.png": 6e4,
      "./gray_paintball_gun.png": 60007,
      "./gray_popup_tower.png": 60010,
      "./gray_strongbed.png": 60017,
      "./green_balloon.png": 60020,
      "./green_bed.png": 60025,
      "./green_directional_arrow.png": 60027,
      "./green_heavy_paintball_gun.png": 60034,
      "./green_kart.png": 60037,
      "./green_paint_bow.png": 60042,
      "./green_paint_bow_charging_2.png": 60048,
      "./green_paint_bow_charging_3.png": 60053,
      "./green_paint_bow_charging_4.png": 60061,
      "./green_paintball.png": 60069,
      "./green_paintball_gun.png": 60071,
      "./green_popup_tower.png": 60074,
      "./green_present.png": 60081,
      "./green_strongbed.png": 60083,
      "./greenfin_loach.png": 60086,
      "./grenade_launcher.png": 60088,
      "./grey_directional_arrow.png": 60097,
      "./hang_glider.png": 60103,
      "./hang_glider_diamond.png": 60106,
      "./hang_glider_gold.png": 60111,
      "./hang_glider_iron.png": 60120,
      "./haste_arrow.png": 60122,
      "./haste_potion.png": 60126,
      "./hatchetfish.png": 60128,
      "./heal_arrow.png": 60136,
      "./heal_potion.png": 60138,
      "./heat_exchanger.png": 60147,
      "./heat_resistance_arrow.png": 60150,
      "./heat_resistance_potion.png": 60153,
      "./heatwarp_flounder.png": 60155,
      "./homing_beacon.png": 60160,
      "./horse_painting.png": 60167,
      "./horse_spawn_orb.png": 60175,
      "./horse_spawner_block_icon.png": 60182,
      "./hovercraft.png": 60187,
      "./ice_bridge.png": 60189,
      "./ice_spined_notothenia.png": 60196,
      "./iceball.png": 60200,
      "./iceshelf_skate.png": 60204,
      "./icy_sculpin.png": 60206,
      "./inactive_radar.png": 60214,
      "./instant_damage_arrow.png": 60219,
      "./instant_damage_potion.png": 60225,
      "./invisibility_arrow.png": 60228,
      "./invisibility_potion.png": 60235,
      "./iron_armour_2.png": 60244,
      "./iron_axe.png": 60250,
      "./iron_blade.png": 60254,
      "./iron_boomerang.png": 60262,
      "./iron_boots.png": 60270,
      "./iron_bow.png": 60276,
      "./iron_bow_charging_2.png": 60281,
      "./iron_bow_charging_3.png": 60289,
      "./iron_bow_charging_4.png": 60296,
      "./iron_chestplate.png": 60302,
      "./iron_club.png": 60311,
      "./iron_crossbow.png": 60320,
      "./iron_crossbow_charged.png": 60323,
      "./iron_crossbow_charging_2.png": 60330,
      "./iron_crossbow_charging_3.png": 60337,
      "./iron_crossbow_charging_4.png": 60346,
      "./iron_dagger.png": 60348,
      "./iron_enchanting_table.png": 60354,
      "./iron_fragment.png": 60358,
      "./iron_gauntlets.png": 60361,
      "./iron_goofy_golem_spawn_orb.png": 60370,
      "./iron_goofy_golem_spawner_block_icon.png": 60375,
      "./iron_grit.png": 60383,
      "./iron_guard.png": 60387,
      "./iron_guardian_spawn_orb.png": 60389,
      "./iron_guardian_spawner_block_icon.png": 60394,
      "./iron_hammer.png": 60396,
      "./iron_handle.png": 60400,
      "./iron_helmet.png": 60403,
      "./iron_hoe.png": 60405,
      "./iron_ingot.png": 60410,
      "./iron_key.png": 60413,
      "./iron_ladder.png": 60416,
      "./iron_leggings.png": 60421,
      "./iron_mace.png": 60425,
      "./iron_pickaxe.png": 60434,
      "./iron_plate.png": 60437,
      "./iron_shovel.png": 60443,
      "./iron_spear.png": 60449,
      "./iron_sword.png": 60452,
      "./iron_trapdoor.png": 60460,
      "./iron_trophy.png": 60469,
      "./iron_whip.png": 60474,
      "./jet_armour_2.png": 60479,
      "./jetpack.png": 60482,
      "./job_application.png": 60490,
      "./john_beef.png": 60495,
      "./jump_arrow.png": 60499,
      "./jump_pad.png": 60505,
      "./jump_pad_strong.png": 60512,
      "./jump_pad_super.png": 60518,
      "./jump_pad_weak.png": 60522,
      "./jump_potion.png": 60527,
      "./jungle_door.png": 60535,
      "./jungle_fence.png": 60541,
      "./jungle_fence_gate.png": 60550,
      "./jungle_item_pedestal.png": 60557,
      "./jungle_rod.png": 60561,
      "./jungle_sapling.png": 60564,
      "./jungle_spinefish.png": 60567,
      "./jungle_tall_grass_bottom.png": 60575,
      "./jungle_tall_grass_top.png": 60581,
      "./jungle_trapdoor.png": 60589,
      "./kingly_amethite_armour_2.png": 60597,
      "./kingly_amethite_boots.png": 60601,
      "./kingly_amethite_chestplate.png": 60609,
      "./kingly_amethite_gauntlets.png": 60611,
      "./kingly_amethite_helmet.png": 60615,
      "./kingly_amethite_leggings.png": 60624,
      "./kingly_diamond_armour_2.png": 60627,
      "./kingly_diamond_boots.png": 60634,
      "./kingly_diamond_chestplate.png": 60640,
      "./kingly_diamond_gauntlets.png": 60642,
      "./kingly_diamond_helmet.png": 60647,
      "./kingly_diamond_leggings.png": 60652,
      "./knight_heart.png": 60657,
      "./knight_sword.png": 60663,
      "./knockback_arrow.png": 60670,
      "./knockback_potion.png": 60676,
      "./ladder_aspen.png": 60678,
      "./ladder_cedar.png": 60685,
      "./ladder_cherry.png": 60689,
      "./ladder_jungle.png": 60697,
      "./ladder_mango.png": 60702,
      "./ladder_maple.png": 60708,
      "./ladder_palm.png": 60717,
      "./ladder_pear.png": 60724,
      "./ladder_pine.png": 60733,
      "./ladder_plum.png": 60737,
      "./ladder_spectral.png": 60745,
      "./landing_pad.png": 60751,
      "./lantern.png": 60753,
      "./lava_bucket.png": 60761,
      "./lavaflow_trout.png": 60765,
      "./lavawake_slopefish.png": 60768,
      "./leaf_bed.png": 60773,
      "./leather.png": 60780,
      "./lettuce.png": 60782,
      "./lettuce_plant_stage0.png": 60789,
      "./lettuce_plant_stage1.png": 60797,
      "./lettuce_plant_stage2.png": 60800,
      "./light_blue_balloon.png": 60806,
      "./light_blue_bed.png": 60811,
      "./light_blue_car.png": 60819,
      "./light_blue_directional_arrow.png": 60826,
      "./light_blue_heavy_paintball_gun.png": 60835,
      "./light_blue_kart.png": 60840,
      "./light_blue_paint_bow.png": 60845,
      "./light_blue_paint_bow_charging_2.png": 60850,
      "./light_blue_paint_bow_charging_3.png": 60855,
      "./light_blue_paint_bow_charging_4.png": 60859,
      "./light_blue_paintball.png": 60868,
      "./light_blue_paintball_gun.png": 60875,
      "./light_blue_popup_tower.png": 60884,
      "./light_blue_strongbed.png": 60889,
      "./light_gray_balloon.png": 60892,
      "./light_gray_bed.png": 60900,
      "./light_gray_heavy_paintball_gun.png": 60905,
      "./light_gray_kart.png": 60914,
      "./light_gray_paint_bow.png": 60918,
      "./light_gray_paint_bow_charging_2.png": 60924,
      "./light_gray_paint_bow_charging_3.png": 60929,
      "./light_gray_paint_bow_charging_4.png": 60934,
      "./light_gray_paintball.png": 60939,
      "./light_gray_paintball_gun.png": 60946,
      "./light_gray_popup_tower.png": 60950,
      "./light_gray_strongbed.png": 60955,
      "./light_grey_directional_arrow.png": 60961,
      "./lily_of_the_valley.png": 60970,
      "./lily_pad.png": 60975,
      "./lime_balloon.png": 60978,
      "./lime_bed.png": 60982,
      "./lime_directional_arrow.png": 60987,
      "./lime_heavy_paintball_gun.png": 60994,
      "./lime_kart.png": 60998,
      "./lime_paint_bow.png": 61e3,
      "./lime_paint_bow_charging_2.png": 61004,
      "./lime_paint_bow_charging_3.png": 61008,
      "./lime_paint_bow_charging_4.png": 61016,
      "./lime_paintball.png": 61023,
      "./lime_paintball_gun.png": 61028,
      "./lime_popup_tower.png": 61033,
      "./lime_strongbed.png": 61035,
      "./logic_board.png": 61044,
      "./lucky_armour_upgrade.png": 61052,
      "./lucky_bomb.png": 61055,
      "./lucky_clover.png": 61058,
      "./lucky_rod.png": 61066,
      "./lucky_sword_upgrade.png": 61072,
      "./lucky_tools_upgrade.png": 61079,
      "./lunite.png": 61087,
      "./machine_hull.png": 61093,
      "./machine_parts.png": 61097,
      "./magenta_balloon.png": 61101,
      "./magenta_bed.png": 61107,
      "./magenta_directional_arrow.png": 61111,
      "./magenta_heavy_paintball_gun.png": 61118,
      "./magenta_kart.png": 61120,
      "./magenta_paint_bow.png": 61128,
      "./magenta_paint_bow_charging_2.png": 61131,
      "./magenta_paint_bow_charging_3.png": 61137,
      "./magenta_paint_bow_charging_4.png": 61144,
      "./magenta_paintball.png": 61150,
      "./magenta_paintball_gun.png": 61159,
      "./magenta_popup_tower.png": 61167,
      "./magenta_strongbed.png": 61175,
      "./magma_golem_spawn_orb.png": 61179,
      "./magma_golem_spawner_block_icon.png": 61183,
      "./magma_sardinella.png": 61188,
      "./magma_trout.png": 61191,
      "./magmasteel.png": 61193,
      "./magmasteel_armour_2.png": 61195,
      "./magmasteel_axe.png": 61204,
      "./magmasteel_blade.png": 61206,
      "./magmasteel_boomerang.png": 61208,
      "./magmasteel_boots.png": 61216,
      "./magmasteel_bow.png": 61224,
      "./magmasteel_bow_charging_2.png": 61227,
      "./magmasteel_bow_charging_3.png": 61232,
      "./magmasteel_bow_charging_4.png": 61237,
      "./magmasteel_chestplate.png": 61244,
      "./magmasteel_club.png": 61252,
      "./magmasteel_crossbow.png": 61259,
      "./magmasteel_crossbow_charged.png": 61266,
      "./magmasteel_crossbow_charging_2.png": 61270,
      "./magmasteel_crossbow_charging_3.png": 61277,
      "./magmasteel_crossbow_charging_4.png": 61281,
      "./magmasteel_dagger.png": 61286,
      "./magmasteel_fragment.png": 61293,
      "./magmasteel_gauntlets.png": 61302,
      "./magmasteel_guard.png": 61305,
      "./magmasteel_handle.png": 61309,
      "./magmasteel_helmet.png": 61313,
      "./magmasteel_hoe.png": 61321,
      "./magmasteel_leggings.png": 61328,
      "./magmasteel_mace.png": 61332,
      "./magmasteel_pickaxe.png": 61341,
      "./magmasteel_shovel.png": 61346,
      "./magmasteel_spear.png": 61349,
      "./magmasteel_sword.png": 61356,
      "./magmasteel_whip.png": 61361,
      "./magmaward_fuel.png": 61364,
      "./mangler_catfish.png": 61367,
      "./mango.png": 61369,
      "./mango_door.png": 61377,
      "./mango_fence.png": 61381,
      "./mango_fence_gate.png": 61385,
      "./mango_item_pedestal.png": 61391,
      "./mango_sapling.png": 61395,
      "./mango_trapdoor.png": 61397,
      "./mangrove_herring.png": 61405,
      "./maple_door.png": 61410,
      "./maple_fence.png": 61418,
      "./maple_fence_gate.png": 61427,
      "./maple_planks_bridge.png": 61433,
      "./maple_sapling.png": 61439,
      "./maple_trapdoor.png": 61446,
      "./marbled_moray_cod.png": 61448,
      "./master_rod.png": 61451,
      "./meaty_bone.png": 61454,
      "./medkit.png": 61457,
      "./melon_seeds.png": 61466,
      "./melon_slice.png": 61468,
      "./merger_pipe.png": 61471,
      "./messy_stone_bridge.png": 61475,
      "./military_armour_2.png": 61481,
      "./military_boots.png": 61484,
      "./military_chestplate.png": 61490,
      "./military_gauntlets.png": 61494,
      "./military_helmet.png": 61497,
      "./military_leggings.png": 61500,
      "./milk_arrow.png": 61505,
      "./milk_potion.png": 61509,
      "./mining_grenade.png": 61517,
      "./mining_helmet.png": 61520,
      "./mining_yield_arrow.png": 61527,
      "./mining_yield_potion.png": 61535,
      "./mireback_carp.png": 61541,
      "./mob_cage.png": 61545,
      "./mob_cage_filled.png": 61547,
      "./mob_capsule.png": 61550,
      "./mob_capsule_filled.png": 61556,
      "./mob_catcher.png": 61561,
      "./molten_cog.png": 61566,
      "./molten_lotella_cod.png": 61568,
      "./molten_magma_rod.png": 61576,
      "./monster_truck.png": 61584,
      "./moonfish.png": 61586,
      "./moonlit_boomerang_fish.png": 61590,
      "./moonstone.png": 61593,
      "./moonstone_axe.png": 61596,
      "./moonstone_blade.png": 61601,
      "./moonstone_boomerang.png": 61608,
      "./moonstone_club.png": 61612,
      "./moonstone_dagger.png": 61617,
      "./moonstone_dust.png": 61620,
      "./moonstone_fragment.png": 61628,
      "./moonstone_goofy_golem_spawn_orb.png": 61630,
      "./moonstone_goofy_golem_spawner_block_icon.png": 61635,
      "./moonstone_guard.png": 61639,
      "./moonstone_guardian_spawn_orb.png": 61646,
      "./moonstone_guardian_spawner_block_icon.png": 61654,
      "./moonstone_handle.png": 61661,
      "./moonstone_mace.png": 61667,
      "./moonstone_orb.png": 61669,
      "./moonstone_pickaxe.png": 61677,
      "./moonstone_pupfish.png": 61680,
      "./moonstone_remote.png": 61689,
      "./moonstone_remote_explosive.png": 61694,
      "./moonstone_spear.png": 61697,
      "./moonstone_sword.png": 61700,
      "./moonstone_trophy.png": 61705,
      "./moonstone_whip.png": 61708,
      "./mossback_arapaima.png": 61716,
      "./motor.png": 61718,
      "./motorcycle.png": 61725,
      "./mudbelly_tilapia.png": 61727,
      "./mudline_perch.png": 61735,
      "./murk_stingray.png": 61743,
      "./murkborne_ray.png": 61749,
      "./muscle_car.png": 61753,
      "./mushroom_soup.png": 61758,
      "./mythic_rod.png": 61762,
      "./name_tag.png": 61771,
      "./needlefish.png": 61780,
      "./net.png": 61782,
      "./netherite_hoe.png": 61786,
      "./night_vision_soup.png": 61788,
      "./nomai_moray.png": 61794,
      "./northern_wolffish.png": 61800,
      "./noticeboard.png": 61806,
      "./noticeboard_standing.png": 61815,
      "./noticeboard_standing_bottom.png": 61819,
      "./noticeboard_standing_bottom_left.png": 61828,
      "./noticeboard_standing_bottom_right.png": 61831,
      "./noticeboard_standing_left.png": 61840,
      "./noticeboard_standing_leg.png": 61847,
      "./noticeboard_standing_right.png": 61852,
      "./noticeboard_standing_top.png": 61856,
      "./noticeboard_standing_top_left.png": 61863,
      "./noticeboard_standing_top_right.png": 61869,
      "./noticeboard_wall.png": 61873,
      "./noticeboard_wall_bottom.png": 61881,
      "./noticeboard_wall_bottom_left.png": 61885,
      "./noticeboard_wall_bottom_right.png": 61893,
      "./noticeboard_wall_left.png": 61899,
      "./noticeboard_wall_right.png": 61907,
      "./noticeboard_wall_top.png": 61916,
      "./noticeboard_wall_top_left.png": 61923,
      "./noticeboard_wall_top_right.png": 61931,
      "./nova_armour_2.png": 61933,
      "./nova_blade.png": 61938,
      "./nova_boots.png": 61942,
      "./nova_chestplate.png": 61947,
      "./nova_gauntlets.png": 61949,
      "./nova_helmet.png": 61952,
      "./nova_jet_armour_2.png": 61957,
      "./nova_jetpack.png": 61963,
      "./nova_leggings.png": 61967,
      "./nova_matter.png": 61970,
      "./nova_multitool.png": 61976,
      "./nova_trophy.png": 61979,
      "./nova_upgrade.png": 61987,
      "./nova_wrench.png": 61993,
      "./oak_boat.png": 62002,
      "./oarfish.png": 62011,
      "./oats.png": 62019,
      "./obsidian_boat.png": 62025,
      "./obsidian_rod.png": 62034,
      "./off_roader.png": 62043,
      "./omelette.png": 62051,
      "./onion.png": 62056,
      "./orange_balloon.png": 62064,
      "./orange_bed.png": 62066,
      "./orange_directional_arrow.png": 62074,
      "./orange_heavy_paintball_gun.png": 62077,
      "./orange_kart.png": 62080,
      "./orange_paint_bow.png": 62089,
      "./orange_paint_bow_charging_2.png": 62095,
      "./orange_paint_bow_charging_3.png": 62102,
      "./orange_paint_bow_charging_4.png": 62107,
      "./orange_paintball.png": 62114,
      "./orange_paintball_gun.png": 62123,
      "./orange_popup_tower.png": 62130,
      "./orange_strongbed.png": 62138,
      "./orange_tulip.png": 62147,
      "./ore_lens.png": 62155,
      "./oxeye_daisy.png": 62158,
      "./paleice_rockcod.png": 62166,
      "./palm_door.png": 62174,
      "./palm_fence.png": 62181,
      "./palm_fence_gate.png": 62190,
      "./palm_item_pedestal.png": 62198,
      "./palm_sapling.png": 62205,
      "./palm_trapdoor.png": 62207,
      "./parsnip_plant_stage0.png": 62213,
      "./parsnip_plant_stage1.png": 62221,
      "./parsnip_plant_stage2.png": 62230,
      "./patterned_glass_black_pane.png": 62235,
      "./patterned_glass_blue_pane.png": 62238,
      "./patterned_glass_brown_pane.png": 62246,
      "./patterned_glass_cyan_pane.png": 62248,
      "./patterned_glass_gray_pane.png": 62254,
      "./patterned_glass_green_pane.png": 62257,
      "./patterned_glass_light_blue_pane.png": 62260,
      "./patterned_glass_light_gray_pane.png": 62269,
      "./patterned_glass_lime_pane.png": 62271,
      "./patterned_glass_magenta_pane.png": 62276,
      "./patterned_glass_orange_pane.png": 62283,
      "./patterned_glass_pink_pane.png": 62288,
      "./patterned_glass_purple_pane.png": 62297,
      "./patterned_glass_red_pane.png": 62301,
      "./patterned_glass_white_pane.png": 62309,
      "./patterned_glass_yellow_pane.png": 62311,
      "./pear.png": 62316,
      "./pear_door.png": 62322,
      "./pear_fence.png": 62330,
      "./pear_fence_gate.png": 62336,
      "./pear_item_pedestal.png": 62344,
      "./pear_sapling.png": 62351,
      "./pear_trapdoor.png": 62358,
      "./pearlescent_moonfish.png": 62367,
      "./pebble.png": 62369,
      "./permafrost_halibut.png": 62374,
      "./pig_painting.png": 62376,
      "./pig_spawn_orb.png": 62378,
      "./pig_spawner_block_icon.png": 62383,
      "./pine_door.png": 62388,
      "./pine_fence.png": 62396,
      "./pine_fence_gate.png": 62403,
      "./pine_fern.png": 62408,
      "./pine_grass.png": 62414,
      "./pine_item_pedestal.png": 62420,
      "./pine_sapling.png": 62428,
      "./pine_trapdoor.png": 62435,
      "./pink_balloon.png": 62443,
      "./pink_bed.png": 62448,
      "./pink_directional_arrow.png": 62450,
      "./pink_heavy_paintball_gun.png": 62454,
      "./pink_kart.png": 62459,
      "./pink_paint_bow.png": 62462,
      "./pink_paint_bow_charging_2.png": 62468,
      "./pink_paint_bow_charging_3.png": 62477,
      "./pink_paint_bow_charging_4.png": 62479,
      "./pink_paintball.png": 62487,
      "./pink_paintball_gun.png": 62490,
      "./pink_popup_tower.png": 62493,
      "./pink_strongbed.png": 62499,
      "./pink_tulip.png": 62502,
      "./pipe.png": 62505,
      "./pithead.png": 62510,
      "./placeholder.png": 62513,
      "./plum.png": 62522,
      "./plum_door.png": 62525,
      "./plum_fence.png": 62534,
      "./plum_fence_gate.png": 62543,
      "./plum_item_pedestal.png": 62545,
      "./plum_sapling.png": 62548,
      "./plum_trapdoor.png": 62553,
      "./plutonium_pellet.png": 62560,
      "./pocket_terminal.png": 62568,
      "./poison.png": 62571,
      "./poison_arrow.png": 62574,
      "./polarflash_electron.png": 62582,
      "./police_car.png": 62586,
      "./poop.png": 62593,
      "./poppy.png": 62595,
      "./porridge.png": 62597,
      "./potato_plant_stage0.png": 62602,
      "./potato_plant_stage1.png": 62609,
      "./potato_plant_stage2.png": 62611,
      "./potato_seeds.png": 62614,
      "./potion.png": 62619,
      "./potion_table.png": 62621,
      "./power_coupler.png": 62627,
      "./pull_charm.png": 62629,
      "./pumpkin_pie.png": 62638,
      "./pumpkin_seeds.png": 62641,
      "./purple_balloon.png": 62647,
      "./purple_bed.png": 62656,
      "./purple_directional_arrow.png": 62660,
      "./purple_heavy_paintball_gun.png": 62665,
      "./purple_kart.png": 62670,
      "./purple_paint_bow.png": 62674,
      "./purple_paint_bow_charging_2.png": 62678,
      "./purple_paint_bow_charging_3.png": 62684,
      "./purple_paint_bow_charging_4.png": 62688,
      "./purple_paintball.png": 62694,
      "./purple_paintball_gun.png": 62699,
      "./purple_popup_tower.png": 62705,
      "./purple_strongbed.png": 62713,
      "./pyroclast_eel.png": 62718,
      "./pyroscale_grouper.png": 62721,
      "./radiant_spark.png": 62723,
      "./rainbow_guppy.png": 62726,
      "./raw_beef.png": 62734,
      "./raw_copper.png": 62742,
      "./raw_gold.png": 62750,
      "./raw_iron.png": 62754,
      "./raw_mutton.png": 62763,
      "./raw_porkchop.png": 62765,
      "./raw_potato.png": 62772,
      "./raw_uranium.png": 62774,
      "./raw_venison.png": 62779,
      "./raw_voltite.png": 62787,
      "./reactor_blueprint.png": 62796,
      "./recall_beacon.png": 62804,
      "./red_balloon.png": 62806,
      "./red_bed.png": 62815,
      "./red_cabbage.png": 62818,
      "./red_cabbage_stage0.png": 62827,
      "./red_cabbage_stage1.png": 62832,
      "./red_cabbage_stage2.png": 62835,
      "./red_directional_arrow.png": 62842,
      "./red_heavy_paintball_gun.png": 62850,
      "./red_kart.png": 62856,
      "./red_mushroom.png": 62858,
      "./red_paint_bow.png": 62863,
      "./red_paint_bow_charging_2.png": 62872,
      "./red_paint_bow_charging_3.png": 62877,
      "./red_paint_bow_charging_4.png": 62886,
      "./red_paintball.png": 62889,
      "./red_paintball_gun.png": 62894,
      "./red_popup_tower.png": 62900,
      "./red_present.png": 62902,
      "./red_pyreside.png": 62911,
      "./red_snapper.png": 62918,
      "./red_strongbed.png": 62924,
      "./red_tulip.png": 62926,
      "./reedglass_minnow.png": 62929,
      "./reef_sardine.png": 62935,
      "./regen_arrow.png": 62944,
      "./regen_potion.png": 62950,
      "./reinforced_ball.png": 62955,
      "./reinforced_pebble.png": 62958,
      "./relay_coil.png": 62962,
      "./rice.png": 62970,
      "./rice_seeds.png": 62979,
      "./rimesnouted_lancetfish.png": 62988,
      "./river_water_bucket.png": 62993,
      "./roast_dinner.png": 62996,
      "./rocket.png": 63e3,
      "./root_flounder.png": 63008,
      "./root_perch.png": 63015,
      "./rotslab_eel.png": 63018,
      "./rotten_brain.png": 63020,
      "./rotten_flesh.png": 63024,
      "./rpg.png": 63026,
      "./rubellite.png": 63034,
      "./rubellite_armour_2.png": 63038,
      "./rubellite_axe.png": 63041,
      "./rubellite_boomerang.png": 63044,
      "./rubellite_boots.png": 63048,
      "./rubellite_bow.png": 63051,
      "./rubellite_bow_charging_2.png": 63056,
      "./rubellite_bow_charging_3.png": 63063,
      "./rubellite_bow_charging_4.png": 63071,
      "./rubellite_chestplate.png": 63078,
      "./rubellite_club.png": 63081,
      "./rubellite_crossbow.png": 63087,
      "./rubellite_crossbow_charged.png": 63089,
      "./rubellite_crossbow_charging_2.png": 63095,
      "./rubellite_crossbow_charging_3.png": 63098,
      "./rubellite_crossbow_charging_4.png": 63100,
      "./rubellite_dagger.png": 63108,
      "./rubellite_fragment.png": 63112,
      "./rubellite_gauntlets.png": 63115,
      "./rubellite_helmet.png": 63120,
      "./rubellite_hoe.png": 63125,
      "./rubellite_leggings.png": 63134,
      "./rubellite_mace.png": 63136,
      "./rubellite_pickaxe.png": 63144,
      "./rubellite_shovel.png": 63148,
      "./rubellite_spear.png": 63154,
      "./rubellite_sword.png": 63163,
      "./rubellite_whip.png": 63171,
      "./rust_scad.png": 63174,
      "./rusty_rod.png": 63183,
      "./saddle.png": 63185,
      "./salad.png": 63188,
      "./salvaging_table.png": 63197,
      "./sandbelly_piranha.png": 63206,
      "./sanguine_armour_2.png": 63213,
      "./sanguine_blade.png": 63218,
      "./sanguine_boots.png": 63223,
      "./sanguine_bow.png": 63225,
      "./sanguine_bow_charging_2.png": 63233,
      "./sanguine_bow_charging_3.png": 63239,
      "./sanguine_bow_charging_4.png": 63247,
      "./sanguine_chestplate.png": 63250,
      "./sanguine_club.png": 63254,
      "./sanguine_crossbow.png": 63261,
      "./sanguine_crossbow_charged.png": 63263,
      "./sanguine_crossbow_charging_2.png": 63266,
      "./sanguine_crossbow_charging_3.png": 63274,
      "./sanguine_crossbow_charging_4.png": 63279,
      "./sanguine_dagger.png": 63287,
      "./sanguine_gauntlets.png": 63290,
      "./sanguine_guard.png": 63292,
      "./sanguine_handle.png": 63298,
      "./sanguine_helmet.png": 63301,
      "./sanguine_leggings.png": 63310,
      "./sanguine_mace.png": 63314,
      "./sanguine_shard.png": 63318,
      "./sanguine_spear.png": 63327,
      "./sanguine_staff.png": 63334,
      "./sanguine_sword.png": 63337,
      "./sanguine_whip.png": 63342,
      "./scorched_sunfish.png": 63346,
      "./scored_dace.png": 63355,
      "./seahorse.png": 63363,
      "./serpentite.png": 63370,
      "./serpentite_armour_2.png": 63377,
      "./serpentite_axe.png": 63386,
      "./serpentite_boomerang.png": 63393,
      "./serpentite_boots.png": 63396,
      "./serpentite_bow.png": 63401,
      "./serpentite_bow_charging_2.png": 63405,
      "./serpentite_bow_charging_3.png": 63413,
      "./serpentite_bow_charging_4.png": 63418,
      "./serpentite_chestplate.png": 63427,
      "./serpentite_club.png": 63431,
      "./serpentite_crossbow.png": 63433,
      "./serpentite_crossbow_charged.png": 63441,
      "./serpentite_crossbow_charging_2.png": 63450,
      "./serpentite_crossbow_charging_3.png": 63458,
      "./serpentite_crossbow_charging_4.png": 63460,
      "./serpentite_dagger.png": 63464,
      "./serpentite_fragment.png": 63469,
      "./serpentite_gauntlets.png": 63477,
      "./serpentite_helmet.png": 63480,
      "./serpentite_hoe.png": 63486,
      "./serpentite_leggings.png": 63495,
      "./serpentite_mace.png": 63499,
      "./serpentite_pickaxe.png": 63503,
      "./serpentite_shovel.png": 63510,
      "./serpentite_spear.png": 63513,
      "./serpentite_sword.png": 63517,
      "./serpentite_whip.png": 63519,
      "./shadeback_ray.png": 63523,
      "./shadow_rose.png": 63528,
      "./shears.png": 63532,
      "./sheep_painting.png": 63534,
      "./sheep_spawn_orb.png": 63541,
      "./sheep_spawner_block_icon.png": 63544,
      "./sheeps_milk.png": 63548,
      "./shield_arrow.png": 63553,
      "./shield_potion.png": 63560,
      "./showcase.png": 63568,
      "./siege_core.png": 63577,
      "./silver_dragonfish.png": 63583,
      "./sky_pack.png": 63589,
      "./slime_spawn_orb.png": 63594,
      "./slime_spawner_block_icon.png": 63596,
      "./slime_trail.png": 63599,
      "./slowness_arrow.png": 63604,
      "./slowness_potion.png": 63613,
      "./small_cactus.png": 63616,
      "./small_pod_black_icon.png": 63621,
      "./small_pod_blue_icon.png": 63627,
      "./small_pod_brown_icon.png": 63632,
      "./small_pod_cyan_icon.png": 63641,
      "./small_pod_gray_icon.png": 63647,
      "./small_pod_green_icon.png": 63650,
      "./small_pod_light_blue_icon.png": 63654,
      "./small_pod_light_gray_icon.png": 63663,
      "./small_pod_lime_icon.png": 63670,
      "./small_pod_magenta_icon.png": 63676,
      "./small_pod_orange_icon.png": 63679,
      "./small_pod_pink_icon.png": 63688,
      "./small_pod_purple_icon.png": 63696,
      "./small_pod_red_icon.png": 63701,
      "./small_pod_white_icon.png": 63705,
      "./small_pod_yellow_icon.png": 63712,
      "./smoke_grenade.png": 63716,
      "./snakehead.png": 63722,
      "./snow_haddock.png": 63729,
      "./snowball.png": 63735,
      "./snowdash.png": 63742,
      "./solar_panel.png": 63748,
      "./spectral_armour_2.png": 63750,
      "./spectral_boots.png": 63758,
      "./spectral_bow.png": 63760,
      "./spectral_bow_charging_2.png": 63767,
      "./spectral_bow_charging_3.png": 63770,
      "./spectral_bow_charging_4.png": 63777,
      "./spectral_chestplate.png": 63780,
      "./spectral_club.png": 63784,
      "./spectral_crossbow.png": 63792,
      "./spectral_crossbow_charged.png": 63796,
      "./spectral_crossbow_charging_2.png": 63799,
      "./spectral_crossbow_charging_3.png": 63804,
      "./spectral_crossbow_charging_4.png": 63811,
      "./spectral_dagger.png": 63818,
      "./spectral_door.png": 63826,
      "./spectral_fence.png": 63829,
      "./spectral_fence_gate.png": 63838,
      "./spectral_gauntlets.png": 63842,
      "./spectral_grass.png": 63844,
      "./spectral_helmet.png": 63849,
      "./spectral_item_pedestal.png": 63852,
      "./spectral_leggings.png": 63854,
      "./spectral_mace.png": 63858,
      "./spectral_sapling.png": 63863,
      "./spectral_shard.png": 63870,
      "./spectral_spear.png": 63878,
      "./spectral_staff.png": 63884,
      "./spectral_sword.png": 63890,
      "./spectral_trapdoor.png": 63898,
      "./spectral_whip.png": 63903,
      "./speed_arrow.png": 63906,
      "./speed_potion.png": 63910,
      "./speed_rod.png": 63915,
      "./speedboat.png": 63918,
      "./spent_pellet.png": 63923,
      "./spiked_boots.png": 63926,
      "./spikes_diamond.png": 63934,
      "./spikes_gold.png": 63938,
      "./spikes_iron.png": 63947,
      "./spikes_kill.png": 63956,
      "./spikes_stone.png": 63961,
      "./spikes_wood.png": 63968,
      "./spined_stickleback.png": 63974,
      "./spirit_bear_spawn_orb.png": 63982,
      "./spirit_bear_spawner_block_icon.png": 63991,
      "./spirit_golem_spawn_orb.png": 63995,
      "./spirit_golem_spawner_block_icon.png": 64001,
      "./spirit_gorilla_spawn_orb.png": 64007,
      "./spirit_gorilla_spawner_block_icon.png": 64012,
      "./spirit_saddle.png": 64020,
      "./spirit_stag_spawn_orb.png": 64026,
      "./spirit_stag_spawner_block_icon.png": 64032,
      "./spirit_wolf_spawn_orb.png": 64036,
      "./spirit_wolf_spawner_block_icon.png": 64043,
      "./splash_aura_xp_potion.png": 64047,
      "./splash_brain_rot_potion.png": 64056,
      "./splash_defense_potion.png": 64058,
      "./splash_double_jump_potion.png": 64060,
      "./splash_haste_potion.png": 64062,
      "./splash_heal_potion.png": 64071,
      "./splash_heat_resistance_potion.png": 64075,
      "./splash_instant_damage_potion.png": 64077,
      "./splash_invisibility_potion.png": 64081,
      "./splash_jump_potion.png": 64086,
      "./splash_knockback_potion.png": 64094,
      "./splash_milk_potion.png": 64103,
      "./splash_mining_yield_potion.png": 64110,
      "./splash_poison.png": 64119,
      "./splash_regen_potion.png": 64127,
      "./splash_shield_potion.png": 64135,
      "./splash_slowness_potion.png": 64138,
      "./splash_speed_potion.png": 64140,
      "./splash_strength_potion.png": 64143,
      "./splash_weakness_potion.png": 64146,
      "./splash_x_ray_vision_potion.png": 64152,
      "./splitter_pipe.png": 64161,
      "./stag_spawn_orb.png": 64166,
      "./stag_spawner_block_icon.png": 64175,
      "./stalker_spawn_orb.png": 64184,
      "./stalker_spawner_block_icon.png": 64191,
      "./star_alloy.png": 64198,
      "./starbore_drill.png": 64205,
      "./steak.png": 64212,
      "./steel_bar.png": 64220,
      "./stick.png": 64229,
      "./still_lava_bucket.png": 64232,
      "./still_water_bucket.png": 64240,
      "./stone_axe.png": 64249,
      "./stone_blade.png": 64255,
      "./stone_boomerang.png": 64257,
      "./stone_bow.png": 64263,
      "./stone_bow_charging_2.png": 64267,
      "./stone_bow_charging_3.png": 64276,
      "./stone_bow_charging_4.png": 64283,
      "./stone_club.png": 64289,
      "./stone_crossbow.png": 64293,
      "./stone_crossbow_charged.png": 64296,
      "./stone_crossbow_charging_2.png": 64298,
      "./stone_crossbow_charging_3.png": 64301,
      "./stone_crossbow_charging_4.png": 64304,
      "./stone_dagger.png": 64308,
      "./stone_enchanting_table.png": 64311,
      "./stone_grouper.png": 64318,
      "./stone_guard.png": 64322,
      "./stone_handle.png": 64329,
      "./stone_hoe.png": 64334,
      "./stone_key.png": 64340,
      "./stone_mace.png": 64344,
      "./stone_pickaxe.png": 64346,
      "./stone_shovel.png": 64350,
      "./stone_spear.png": 64357,
      "./stone_sword.png": 64361,
      "./stone_trophy.png": 64368,
      "./stone_whip.png": 64371,
      "./strawberry_bush_stage0.png": 64374,
      "./strawberry_bush_stage1.png": 64383,
      "./strawberry_bush_stage2.png": 64386,
      "./strength_arrow.png": 64392,
      "./strength_potion.png": 64401,
      "./string.png": 64408,
      "./strongfish_green.png": 64413,
      "./strongfish_moon.png": 64422,
      "./strongfish_red.png": 64428,
      "./stuffed_pepper.png": 64435,
      "./sturdy_rod.png": 64441,
      "./sugar_cane_plant_stage0.png": 64445,
      "./sugar_cane_plant_stage1.png": 64451,
      "./sugar_cane_plant_stage2.png": 64456,
      "./sugar_cane_plant_stage2_top.png": 64458,
      "./sumpback_carp.png": 64461,
      "./sunset_minnow.png": 64470,
      "./super_rpg.png": 64474,
      "./sushi.png": 64477,
      "./swap_orb.png": 64479,
      "./tall_grass_bottom.png": 64482,
      "./tall_grass_top.png": 64491,
      "./tallgrass.png": 64499,
      "./tangle_resistant_rod.png": 64507,
      "./tarpon.png": 64514,
      "./teleport_heart.png": 64522,
      "./teleportation_potion.png": 64527,
      "./threadfin_bream.png": 64536,
      "./tiki_terror_spawn_orb.png": 64543,
      "./tiki_terror_spawner_block_icon.png": 64547,
      "./timed_spike_bomb.png": 64555,
      "./timed_spike_bomb_charging_2.png": 64564,
      "./timed_spike_bomb_charging_3.png": 64571,
      "./timed_spike_bomb_charging_4.png": 64577,
      "./tomato.png": 64583,
      "./tomato_plant_stage0.png": 64589,
      "./tomato_plant_stage1.png": 64598,
      "./tomato_plant_stage2.png": 64601,
      "./tomato_plant_stage2_top.png": 64608,
      "./torch.png": 64616,
      "./torch_black.png": 64623,
      "./torch_blue.png": 64629,
      "./torch_brown.png": 64631,
      "./torch_cyan.png": 64635,
      "./torch_gray.png": 64640,
      "./torch_green.png": 64642,
      "./torch_light_blue.png": 64647,
      "./torch_light_gray.png": 64653,
      "./torch_lime.png": 64660,
      "./torch_magenta.png": 64666,
      "./torch_orange.png": 64669,
      "./torch_pink.png": 64676,
      "./torch_purple.png": 64684,
      "./torch_red.png": 64686,
      "./torch_white.png": 64691,
      "./torch_yellow.png": 64697,
      "./toxin_ball.png": 64706,
      "./tri_pointed_needlefish.png": 64714,
      "./truck.png": 64719,
      "./truffle.png": 64727,
      "./truffle_oil.png": 64733,
      "./unlucky_bomb.png": 64739,
      "./updraft.png": 64746,
      "./uranium_grit.png": 64748,
      "./uranium_pellet.png": 64751,
      "./veg_soup.png": 64753,
      "./vein_breaker.png": 64760,
      "./vending_machine.png": 64764,
      "./vine.png": 64771,
      "./vine_coloured.png": 64775,
      "./void_net.png": 64779,
      "./volcanic_catfish.png": 64785,
      "./volcanic_semperi.png": 64788,
      "./voltite_cell.png": 64790,
      "./voltite_dust.png": 64797,
      "./voltplate_armour_2.png": 64805,
      "./voltplate_boots.png": 64808,
      "./voltplate_chestplate.png": 64816,
      "./voltplate_gauntlets.png": 64820,
      "./voltplate_helmet.png": 64828,
      "./voltplate_leggings.png": 64830,
      "./warped_trapdoor.png": 64832,
      "./water_bottle.png": 64836,
      "./water_bucket.png": 64841,
      "./watermelon_seeds.png": 64845,
      "./watermelon_slice.png": 64851,
      "./weakness_arrow.png": 64860,
      "./weakness_potion.png": 64868,
      "./wheat.png": 64876,
      "./wheat_seeds.png": 64883,
      "./wheatfish.png": 64891,
      "./wheel.png": 64895,
      "./white_balloon.png": 64904,
      "./white_bed.png": 64907,
      "./white_directional_arrow.png": 64911,
      "./white_heavy_paintball_gun.png": 64919,
      "./white_kart.png": 64924,
      "./white_paint_bow.png": 64933,
      "./white_paint_bow_charging_2.png": 64942,
      "./white_paint_bow_charging_3.png": 64945,
      "./white_paint_bow_charging_4.png": 64950,
      "./white_paintball.png": 64954,
      "./white_paintball_gun.png": 64963,
      "./white_popup_tower.png": 64970,
      "./white_strongbed.png": 64974,
      "./white_tulip.png": 64979,
      "./wildcat_painting.png": 64985,
      "./wildcat_spawn_orb.png": 64987,
      "./wildcat_spawner_block_icon.png": 64994,
      "./wire.png": 64997,
      "./wireless_terminal.png": 64999,
      "./wolf_painting.png": 65002,
      "./wolf_spawn_orb.png": 65005,
      "./wolf_spawner_block_icon.png": 65007,
      "./wood_armour_2.png": 65015,
      "./wood_blade.png": 65017,
      "./wood_boomerang.png": 65025,
      "./wood_boots.png": 65029,
      "./wood_bow.png": 65038,
      "./wood_bow_charging_2.png": 65040,
      "./wood_bow_charging_3.png": 65045,
      "./wood_bow_charging_4.png": 65048,
      "./wood_chestplate.png": 65052,
      "./wood_club.png": 65060,
      "./wood_crossbow.png": 65067,
      "./wood_crossbow_charged.png": 65071,
      "./wood_crossbow_charging_2.png": 65078,
      "./wood_crossbow_charging_3.png": 65081,
      "./wood_crossbow_charging_4.png": 65090,
      "./wood_dagger.png": 65093,
      "./wood_enchanting_table.png": 65097,
      "./wood_gauntlets.png": 65099,
      "./wood_guard.png": 65106,
      "./wood_handle.png": 65109,
      "./wood_helmet.png": 65116,
      "./wood_leggings.png": 65119,
      "./wood_mace.png": 65122,
      "./wood_spear.png": 65129,
      "./wood_trophy.png": 65133,
      "./wood_whip.png": 65139,
      "./wooden_axe.png": 65147,
      "./wooden_hoe.png": 65154,
      "./wooden_key.png": 65160,
      "./wooden_pickaxe.png": 65169,
      "./wooden_shovel.png": 65178,
      "./wooden_sword.png": 65184,
      "./workbench.png": 65192,
      "./worldbuilder_wand.png": 65197,
      "./wrench.png": 65206,
      "./x_ray_vision_arrow.png": 65209,
      "./x_ray_vision_potion.png": 65214,
      "./yellow_balloon.png": 65221,
      "./yellow_bed.png": 65228,
      "./yellow_directional_arrow.png": 65235,
      "./yellow_heavy_paintball_gun.png": 65240,
      "./yellow_kart.png": 65247,
      "./yellow_paint_bow.png": 65250,
      "./yellow_paint_bow_charging_2.png": 65252,
      "./yellow_paint_bow_charging_3.png": 65256,
      "./yellow_paint_bow_charging_4.png": 65265,
      "./yellow_paintball.png": 65270,
      "./yellow_paintball_gun.png": 65274,
      "./yellow_popup_tower.png": 65282,
      "./yellow_present.png": 65286,
      "./yellow_strongbed.png": 65289,
      "./yoghurt_pot.png": 65291
    };

    function XI(II) {
      var LI = aI(II);
      return eI(LI)
    }

    function aI(II) {
      if (!eI.o(AI, II)) {
        var LI = new Error("Cannot find module '" + II + "'");
        throw LI.code = "MODULE_NOT_FOUND", LI
      }
      return AI[II]
    }
    XI.keys = function() {
      return Object.keys(AI)
    }, XI.resolve = aI, II.exports = XI, XI.id = 55572
  },
  55579: (II, LI, eI) => {
    II.exports = eI.p + "static/media/67.62839e273a0fc3a86f63.png"
  },
  55582: (II, LI, eI) => {
    II.exports = eI.p + "static/media/67_projectile_base.201c2d8b5b2d32289d80.png"
  },
  55590: (II, LI, eI) => {
    II.exports = eI.p + "static/media/67_projectile_boosted.7d8fc377ab3a4a287960.png"
  },
  55595: (II, LI, eI) => {
    II.exports = eI.p + "static/media/AK-47.27c9881e31ad3fd0f09d.png"
  },
  55602: (II, LI, eI) => {
    II.exports = eI.p + "static/media/AWP.65002f3eed059eb5130c.png"
  },
  55608: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Block-19.fcde956ee0399391254f.png"
  },
  55613: (II, LI, eI) => {
    II.exports = eI.p + "static/media/DMR.bfbde1e9ec566324b991.png"
  },
  55622: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Deagle.60693f793892e8d23eac.png"
  },
  55626: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Double-barreled.332ea55ee72062150d29.png"
  },
  55634: (II, LI, eI) => {
    II.exports = eI.p + "static/media/FMR.bce4346f08189d4ad111.png"
  },
  55636: (II, LI, eI) => {
    II.exports = eI.p + "static/media/GPMG.b8a1a52019ec26729056.png"
  },
  55645: (II, LI, eI) => {
    II.exports = eI.p + "static/media/M16.24940f6ab1842ad4d034.png"
  },
  55651: (II, LI, eI) => {
    II.exports = eI.p + "static/media/M1911.c41cb2ee638283dd565b.png"
  },
  55657: (II, LI, eI) => {
    II.exports = eI.p + "static/media/MP40.725f6455c4675b73c26d.png"
  },
  55660: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Mini Izu.c4e3cf1c83bce9e7a9ad.png"
  },
  55662: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Minigun.41f9b10fa7e75d845aec.png"
  },
  55665: (II, LI, eI) => {
    II.exports = eI.p + "static/media/SKAR.005f47e9d4ecd4815dbd.png"
  },
  55672: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Striker-12.0eb1fde4042128062403.png"
  },
  55681: (II, LI, eI) => {
    II.exports = eI.p + "static/media/TAR-21.0632ac49a8c6f03795e0.png"
  },
  55684: (II, LI, eI) => {
    II.exports = eI.p + "static/media/VSR.e8cbb051f9152883d2f4.png"
  },
  55693: (II, LI, eI) => {
    II.exports = eI.p + "static/media/abyss_carp.b93187dd5d21e3640f7e.png"
  },
  55697: (II, LI, eI) => {
    II.exports = eI.p + "static/media/acorn.bbb456e3efe32d4adde8.png"
  },
  55705: (II, LI, eI) => {
    II.exports = eI.p + "static/media/acorn_jelly.a2ca9a5203b330f01a84.png"
  },
  55710: (II, LI, eI) => {
    II.exports = eI.p + "static/media/active_radar.0a1766a59f22f388d74b.png"
  },
  55715: (II, LI, eI) => {
    II.exports = eI.p + "static/media/advanced_coupler.981ccdef5f708c7c93e0.png"
  },
  55719: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aether_minnow.caaea0fe967c6db076fe.png"
  },
  55727: (II, LI, eI) => {
    II.exports = eI.p + "static/media/allium.f1d3e796bfcb373fe1b5.png"
  },
  55729: (II, LI, eI) => {
    II.exports = eI.p + "static/media/alpha_moon_strongfish.e83593b8707295ec4e48.png"
  },
  55732: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite.5ba52600581a348691d6.png"
  },
  55740: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_armour_2.fc5893e0f64b8d5ac3e4.png"
  },
  55744: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_axe.e773e62f59f49e35de61.png"
  },
  55753: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_boomerang.6f95686d5d0e668679f7.png"
  },
  55760: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_boots.6256b0e068aef38cfd3f.png"
  },
  55766: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_bow.50ec0b8fe85dbd9816a1.png"
  },
  55774: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_bow_charging_2.adc653dd96a39cb7c6c7.png"
  },
  55776: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_bow_charging_3.71358b7d3bbea9cc466d.png"
  },
  55781: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_bow_charging_4.a9ad5d71a3924af76897.png"
  },
  55786: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_chestplate.2d5738ca23dc7ebe4347.png"
  },
  55791: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_club.5c4728c817114ae61eab.png"
  },
  55798: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_crossbow.0e6d464e31fed81da7cc.png"
  },
  55804: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_crossbow_charged.a8c5b6fbd25aa3682832.png"
  },
  55810: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_crossbow_charging_2.ccc6fd26665c29cbf9ad.png"
  },
  55813: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_crossbow_charging_3.ee77d352da5ae801fe41.png"
  },
  55817: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_crossbow_charging_4.bd08f255a9cb37588555.png"
  },
  55819: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_dagger.9dfe00c4de3c44592666.png"
  },
  55826: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_fragment.5c003d9405ba7cb45634.png"
  },
  55831: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_gauntlets.3aee3a846a2e8118b4f9.png"
  },
  55837: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_helmet.a2635a1640dc3cb60cb9.png"
  },
  55842: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_hoe.27d751e64b5b641dd03a.png"
  },
  55849: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_leggings.3d53e6b70de9e088c6c7.png"
  },
  55854: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_mace.0f047161964042489f89.png"
  },
  55863: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_pickaxe.deb7543dcd9347cddeb6.png"
  },
  55865: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_shovel.5f470ae08098506d6a64.png"
  },
  55871: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_spear.98b74ed27d3917a3a0d3.png"
  },
  55878: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_sword.cc105503e5fbbeea43f8.png"
  },
  55880: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amethite_whip.6984edbba207d7a282df.png"
  },
  55882: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ammo.c6a8c60a869398c11bca.png"
  },
  55887: (II, LI, eI) => {
    II.exports = eI.p + "static/media/amphibious_buggy.dd0acaae0daac69f3d5c.png"
  },
  55891: (II, LI, eI) => {
    II.exports = eI.p + "static/media/apple.9363f9bedbe4d68a277a.png"
  },
  55900: (II, LI, eI) => {
    II.exports = eI.p + "static/media/arc_caster.e98c099c46e9014fc87c.png"
  },
  55905: (II, LI, eI) => {
    II.exports = eI.p + "static/media/armored_car.c3844bb5d461435b8c09.png"
  },
  55909: (II, LI, eI) => {
    II.exports = eI.p + "static/media/armoured_searobin.c1e264ea51c91fc9715c.png"
  },
  55912: (II, LI, eI) => {
    II.exports = eI.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  55918: (II, LI, eI) => {
    II.exports = eI.p + "static/media/artisan_axe.54541da820b877a0b45a.png"
  },
  55921: (II, LI, eI) => {
    II.exports = eI.p + "static/media/artisan_bench.ac22bfdb3ea2760277c5.png"
  },
  55925: (II, LI, eI) => {
    II.exports = eI.p + "static/media/artisan_shears.81679bb498e80a380d5c.png"
  },
  55929: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ash_lionfish.fa9d5497f5cd3b4881be.png"
  },
  55931: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aspen_door.2fb487c2b53ddc652b14.png"
  },
  55933: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aspen_fence.b511700d79750ff47250.png"
  },
  55937: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aspen_fence_gate.46078b329955bea14e38.png"
  },
  55942: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aspen_item_pedestal.0222ae82b12f0a89b7ab.png"
  },
  55949: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aspen_sapling.906f0c9e09a403e3a2e2.png"
  },
  55958: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aspen_trapdoor.6d80b430f1ea4900ac7e.png"
  },
  55967: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_armour_2.ac8a6daf61b537e0bb74.png"
  },
  55969: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_blade.b3a6b07e16ffd0c542d3.png"
  },
  55975: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_boots.dcee00449f739124e024.png"
  },
  55981: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_bow.c00df3b6fe51442fbb5c.png"
  },
  55983: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_bow_charging_2.3bbdf7947e080555484e.png"
  },
  55992: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_bow_charging_3.20aea1a7e3ed266aa59b.png"
  },
  56001: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_bow_charging_4.6f70b2179c751ab59410.png"
  },
  56007: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_chestplate.1fce9b027e87d3b74434.png"
  },
  56015: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_club.bb5410ece49bd44acc7f.png"
  },
  56018: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_crossbow.894ad757435c81442631.png"
  },
  56022: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_crossbow_charged.d30c175e14df0bcba40f.png"
  },
  56030: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_crossbow_charging_2.bcee533172cd10ba0cf8.png"
  },
  56034: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_crossbow_charging_3.2b649dea9ea2a1461ee7.png"
  },
  56040: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_crossbow_charging_4.727678ef4ed3ca7b9006.png"
  },
  56045: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_dagger.b15299bc6b27f0bcf0f7.png"
  },
  56051: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_gauntlets.5dfc1f1d3789fb009dfa.png"
  },
  56055: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_guard.9bfd31213dc957c5c06f.png"
  },
  56059: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_handle.b5aee0598a7042b3b405.png"
  },
  56061: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_helmet.84145fa970c33c85a659.png"
  },
  56065: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_leggings.e0a5e2c4a54f4edf52a8.png"
  },
  56069: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_mace.d8e231e41151f97a8488.png"
  },
  56077: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_shard.a44d59c7ec4302ac7068.png"
  },
  56086: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_spear.a407f6d9247f5fafd613.png"
  },
  56089: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_staff.c40c1d9c05ae0460503a.png"
  },
  56098: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_sword.e20dbd57eb90f5d46cb7.png"
  },
  56102: (II, LI, eI) => {
    II.exports = eI.p + "static/media/astral_whip.9f4462abda9ac2c75eca.png"
  },
  56108: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aura_xp_arrow.be64018a038a2f8d313f.png"
  },
  56112: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aura_xp_fragment.28ddaee308f28f2031eb.png"
  },
  56114: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aura_xp_orb.bd1466398b39720c7e72.png"
  },
  56116: (II, LI, eI) => {
    II.exports = eI.p + "static/media/aura_xp_potion.11186bace88936c68f99.png"
  },
  56121: (II, LI, eI) => {
    II.exports = eI.p + "static/media/auto_miner.4d25d823dfe7fb90e517.png"
  },
  56126: (II, LI, eI) => {
    II.exports = eI.p + "static/media/autominer_lunite.ceef5ac4dee892f9e0a8.png"
  },
  56131: (II, LI, eI) => {
    II.exports = eI.p + "static/media/autumn_fern.7add7b408d40f9b1198a.png"
  },
  56137: (II, LI, eI) => {
    II.exports = eI.p + "static/media/azure_bluet.3bb3fd07608ff837c974.png"
  },
  56144: (II, LI, eI) => {
    II.exports = eI.p + "static/media/baked_potato.3db7976b06657923183b.png"
  },
  56147: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ball.02fa601ffed71f1e133a.png"
  },
  56151: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bamboo_catfish.13139b1c89c37f2ffc7f.png"
  },
  56158: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banana.88b2d1063a1c204bc99e.png"
  },
  56165: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banana_seeds.06511961eb9bb212622f.png"
  },
  56174: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bandolier.72d57075f80a38ea53de.png"
  },
  56179: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_black.818736adadb49a716c11.png"
  },
  56185: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_blue.38c28dcca835541e6ab2.png"
  },
  56187: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_brown.3e62a10b43f0b5e5dd30.png"
  },
  56194: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_cyan.b04dcb2c2cd4c987f023.png"
  },
  56196: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_draugr.8fac0cc71ba6aaa3cdda.png"
  },
  56201: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_gray.fea3fbe6b5f41dcb5390.png"
  },
  56208: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_green.266be2fd89314d38e05a.png"
  },
  56210: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_light_blue.d7e8a246cd46a21a298c.png"
  },
  56216: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_light_gray.6b03fcb4b6678989eaef.png"
  },
  56224: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_lime.06850d7bf46b45280bcd.png"
  },
  56233: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_magenta.6ac6c30cbae08d482d6a.png"
  },
  56240: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_orange.d2ae112e8836a9164737.png"
  },
  56245: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_pink.e75e1acc1fccb1119678.png"
  },
  56247: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_purple.28d638b24a91a932b9ad.png"
  },
  56251: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_rainbow.9141c85ae0bbfe4bb701.png"
  },
  56253: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_red.3d9555b637b92c978255.png"
  },
  56262: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_skull.fc3206fb887990bd5c40.png"
  },
  56269: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_white.e21475c344b64a0d5c05.png"
  },
  56271: (II, LI, eI) => {
    II.exports = eI.p + "static/media/banner_yellow.7a03d4cc88250ac5a6a0.png"
  },
  56277: (II, LI, eI) => {
    II.exports = eI.p + "static/media/barefrost_toothfish.a28fded949da1a2bf965.png"
  },
  56281: (II, LI, eI) => {
    II.exports = eI.p + "static/media/barnaclejaw.c9fc7818e54ea5200344.png"
  },
  56286: (II, LI, eI) => {
    II.exports = eI.p + "static/media/basalt_pipefish.de323018a2b9465205b7.png"
  },
  56295: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bear_spawn_orb.ca7415cdacb8c04ec67c.png"
  },
  56297: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bear_spawner_block_icon.04c7f2cfb80d2a296d03.png"
  },
  56299: (II, LI, eI) => {
    II.exports = eI.p + "static/media/beef_stew.e1fc01d28b4ab20c0a2b.png"
  },
  56301: (II, LI, eI) => {
    II.exports = eI.p + "static/media/beetroot.e34f7ff6f89b872252fa.png"
  },
  56307: (II, LI, eI) => {
    II.exports = eI.p + "static/media/beetroot_plant_stage0.09f896ff24f3d5065580.png"
  },
  56313: (II, LI, eI) => {
    II.exports = eI.p + "static/media/beetroot_plant_stage1.996e6c6a559e3d4aa3d4.png"
  },
  56317: (II, LI, eI) => {
    II.exports = eI.p + "static/media/beetroot_plant_stage2.a3310b2faba622839bdc.png"
  },
  56323: (II, LI, eI) => {
    II.exports = eI.p + "static/media/beetroot_seeds.2c1c76d24d41a032f382.png"
  },
  56330: (II, LI, eI) => {
    II.exports = eI.p + "static/media/berry_bush_stage0.09ac0a367c3abb28554e.png"
  },
  56334: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bin.c268d2ca3458c5517287.png"
  },
  56342: (II, LI, eI) => {
    II.exports = eI.p + "static/media/biomass.c9c8ad48e8735528b26e.png"
  },
  56349: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_balloon.603c364c5460c1e96a5c.png"
  },
  56358: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_bed.14b22f160304fdbc01e1.png"
  },
  56366: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_directional_arrow.fa00ad9034d2d6087c04.png"
  },
  56371: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_heavy_paintball_gun.7be1c13ecd2f73e782e8.png"
  },
  56374: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_ice_rod.1dcb8aaba5cd5e036f6e.png"
  },
  56382: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_kart.2303d7b70af3d9d8fb0c.png"
  },
  56390: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_paint_bow.fe91e1981c4e207c414e.png"
  },
  56399: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_paint_bow_charging_2.a0533066f0a43a6e0f44.png"
  },
  56401: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_paint_bow_charging_3.2d69e787feed862ac0f1.png"
  },
  56409: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_paint_bow_charging_4.ed212034f7c399645656.png"
  },
  56413: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_paintball.bc1576091e419e16a1b3.png"
  },
  56419: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_paintball_gun.72c5ceae04b2af4c55ad.png"
  },
  56424: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_popup_tower.aafc41652c7c550a434a.png"
  },
  56427: (II, LI, eI) => {
    II.exports = eI.p + "static/media/black_strongbed.78efd458d8efd5fe99cb.png"
  },
  56436: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blackfin_icefish.010f00a4348e54818e2f.png"
  },
  56441: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blackfire_fuel_cell.c063f8056e27bf1ff31e.png"
  },
  56447: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blackwater_bream.064e3d8505fe7ec73cfc.png"
  },
  56454: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blackwater_leviathan.dc4090ffaebd4321da3d.png"
  },
  56458: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blinding_pebble.86cee57c917eca70fcba.png"
  },
  56461: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_balloon.d8f548006f80841d7a96.png"
  },
  56470: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_bed.f91f7c33731ed3502084.png"
  },
  56475: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_directional_arrow.80a3b7eca966fabdec22.png"
  },
  56484: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_heavy_paintball_gun.ea1de70de71617008269.png"
  },
  56493: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_kart.3064fe5a140a28822205.png"
  },
  56497: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_orchid.e4d9386ac9e9c6724c49.png"
  },
  56503: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_paint_bow.d9862158e571f13664a2.png"
  },
  56508: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_paint_bow_charging_2.6d1ee0288a0e80440a5b.png"
  },
  56510: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_paint_bow_charging_3.322fb113164909cd05cf.png"
  },
  56518: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_paint_bow_charging_4.5905bf9f777c4f594e55.png"
  },
  56525: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_paintball.07504e83e22ca56eb895.png"
  },
  56531: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_paintball_gun.8b74d5ce562f09014f05.png"
  },
  56538: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_popup_tower.642404e070e47250b940.png"
  },
  56544: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_present.d651e46a7de6f117d8f6.png"
  },
  56546: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blue_strongbed.213054597a1afbb1accf.png"
  },
  56549: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blueberry_bush_stage0.6150ed5821dd05c068b5.png"
  },
  56555: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blueberry_bush_stage1.ea38cb6de20731d224ac.png"
  },
  56559: (II, LI, eI) => {
    II.exports = eI.p + "static/media/blueberry_bush_stage2.bede54c3a1fb91a0288f.png"
  },
  56564: (II, LI, eI) => {
    II.exports = eI.p + "static/media/board.f4935d5547ca3446ad51.png"
  },
  56566: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bombfish.438c2fcc6d8f17e09398.png"
  },
  56572: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bone.ee5a2122e18829dc5666.png"
  },
  56575: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bone_antlers_icon.dfa9b50ae58cc3e57d24.png"
  },
  56583: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bone_meal.ca6a158893d10fb84d6e.png"
  },
  56590: (II, LI, eI) => {
    II.exports = eI.p + "static/media/boned_sturgeon.50a9ec756b418f9a2c69.png"
  },
  56596: (II, LI, eI) => {
    II.exports = eI.p + "static/media/book.317587fcbc685d4aa5f8.png"
  },
  56602: (II, LI, eI) => {
    II.exports = eI.p + "static/media/book_page.a29b16356371d81962cd.png"
  },
  56609: (II, LI, eI) => {
    II.exports = eI.p + "static/media/boomerang_fish.d3704541002f413da54a.png"
  },
  56611: (II, LI, eI) => {
    II.exports = eI.p + "static/media/boulder_bass.0464e6ce79fe1f1240d5.png"
  },
  56615: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bouncy_bomb.9e385954b719a85635a2.png"
  },
  56621: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bowl.ea4011a9cc3f34f5364f.png"
  },
  56629: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bowl_of_cranberries_1.4ff23dc0e40685088f3f.png"
  },
  56633: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bowl_of_cranberries_2.3f4bc103abad5713547b.png"
  },
  56638: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bowl_of_cranberries_3.c1a8f1e993c65039aeeb.png"
  },
  56644: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bowl_of_cranberries_4.a6202fe218d5acf10bd2.png"
  },
  56648: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bowl_of_rice.bb5f428344889383b231.png"
  },
  56657: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brain_rot_arrow.1628bae8638d17427a62.png"
  },
  56662: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brain_rot_potion.1a2c534c963b40800d7d.png"
  },
  56669: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bread.9a0fb2b1c46547fee601.png"
  },
  56672: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brimstone_spikefish.1db7dfee46ba7b43d573.png"
  },
  56680: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brood_sac.2837cd701889971abd63.png"
  },
  56685: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_balloon.256345da8b71a8b44002.png"
  },
  56694: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_bed.ccc7ee5617906042c0b8.png"
  },
  56698: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_directional_arrow.e0f9108e1112e7ca1edc.png"
  },
  56704: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_heavy_paintball_gun.78c9faac8ccc06c79ad0.png"
  },
  56706: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_kart.82586c127f42091e8bd9.png"
  },
  56714: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_mushroom.6a75c1838db883657f2b.png"
  },
  56716: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_paint_bow.a55f3183f34d5134ddaf.png"
  },
  56721: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_paint_bow_charging_2.fd85515f3f5d16f42f4d.png"
  },
  56727: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_paint_bow_charging_3.629e0f69fca45879c833.png"
  },
  56731: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_paint_bow_charging_4.6be32859dd6a7f58f675.png"
  },
  56734: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_paintball.7caf4e11a0e5658b3822.png"
  },
  56739: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_paintball_gun.81e78ca9c820c766abd2.png"
  },
  56744: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_popup_tower.cca4c7872df79b836623.png"
  },
  56747: (II, LI, eI) => {
    II.exports = eI.p + "static/media/brown_strongbed.70729035d13fdfbece33.png"
  },
  56755: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bucket.0df9f85c6608fd771ec4.png"
  },
  56760: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bull_shark.92b01036742e721ea522.png"
  },
  56768: (II, LI, eI) => {
    II.exports = eI.p + "static/media/camel_painting.5fc6c7b08c26a46e95d0.png"
  },
  56777: (II, LI, eI) => {
    II.exports = eI.p + "static/media/camel_painting_option2.2cc002b7efffd6a68d0a.png"
  },
  56783: (II, LI, eI) => {
    II.exports = eI.p + "static/media/camel_spawn_orb.af60c0fa82ad098244f6.png"
  },
  56785: (II, LI, eI) => {
    II.exports = eI.p + "static/media/camel_spawner_block_icon.287231fb8ae88d955652.png"
  },
  56794: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carbon_rod.f1d23b202a47ab0ae6b2.png"
  },
  56803: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_black_icon.76a2d6717222a976716c.png"
  },
  56812: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_blue_icon.4b985d34a7c5a7702c69.png"
  },
  56819: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_brown_icon.2eb97b249c721245202a.png"
  },
  56825: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_cyan_icon.0db0f68e53995eb03ad8.png"
  },
  56830: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_gray_icon.54a16302e4a6d6c790f5.png"
  },
  56834: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_green_icon.0b3ea6144ece75ecf67f.png"
  },
  56839: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_light_blue_icon.081af431cc38bfddaf70.png"
  },
  56841: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_light_gray_icon.1e445cc8c769d686cd60.png"
  },
  56846: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_lime_icon.896b27adf960c7555566.png"
  },
  56849: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_magenta_icon.1a0aff2c3660ab151845.png"
  },
  56856: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_orange_icon.264bfe7704261eae6b02.png"
  },
  56860: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_pink_icon.3276e7a1fbcda6820535.png"
  },
  56867: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_purple_icon.3c670887b037b798e460.png"
  },
  56874: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_red_icon.f1dd48c2608ced9e1de8.png"
  },
  56882: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_white_icon.173554c3d1cd298f6611.png"
  },
  56888: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carpet_yellow_icon.ebfe28101b348f541877.png"
  },
  56895: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carrot.fa66c90e9c0d1a12b3c7.png"
  },
  56901: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carrot_plant_stage0.13596177c858020a51a5.png"
  },
  56909: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carrot_plant_stage1.a7adbf6dee05cd8a8bf7.png"
  },
  56914: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carrot_plant_stage2.21b7a50f9c580224a27a.png"
  },
  56919: (II, LI, eI) => {
    II.exports = eI.p + "static/media/carrot_seeds.d8955bbf153b784d66e4.png"
  },
  56922: (II, LI, eI) => {
    II.exports = eI.p + "static/media/catnip.2d59e5f426014213097b.png"
  },
  56930: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_bear_default.7cd9e5865dc24803f4f1.png"
  },
  56939: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_camel_brown.27f2925f12017897d800.png"
  },
  56947: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_camel_default.71725cf6c8dc5da170cc.png"
  },
  56951: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_cave_golem_default.b8c07b00054864aae2bc.png"
  },
  56954: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_cave_golem_iron.d9563c3f00d914b62f73.png"
  },
  56963: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_cow_cream.d6a82bd05f3c5672ee54.png"
  },
  56966: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_cow_default.cf9d15ce8f47d0a4cd6d.png"
  },
  56972: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_crone_default.862527d61919e678ee27.png"
  },
  56981: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_deer_default.57784121d7605845877e.png"
  },
  56983: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_diamond_goofy_golem_bare.588841c762e9917b6c59.png"
  },
  56991: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_diamond_goofy_golem_default.1473ae1337c22be87ab4.png"
  },
  57e3: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_diamond_goofy_golem_flaking.ad9c1bf0e474c391385f.png"
  },
  57002: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_diamond_goofy_golem_patchy.90df9849e6756c33d26c.png"
  },
  57007: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_diamond_goofy_golem_shedding.c6f4e3d5b70ef5721b57.png"
  },
  57014: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_diamond_goofy_golem_stone.578638c4a09501610d84.png"
  },
  57018: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_diamond_guardian_default.4e515722dcd15b21a102.png"
  },
  57021: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_huntress_default.6ff709a5cb84dc5894c3.png"
  },
  57025: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_knight_default.91882beda4f1c1eb42b1.png"
  },
  57029: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_reaver_default.8075d0fccddbfd6df1d4.png"
  },
  57033: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_skeleton_default.82e96429aaa7de48bbcc.png"
  },
  57038: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_warper_default.ce427782c0043462d0e1.png"
  },
  57044: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_zombie_default.fc100ccd0531ac29f871.png"
  },
  57049: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_zombie_longHairChestplate.fc100ccd0531ac29f871.png"
  },
  57053: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_zombie_longHairClothed.fc100ccd0531ac29f871.png"
  },
  57059: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_draugr_zombie_shortHairClothed.fc100ccd0531ac29f871.png"
  },
  57066: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_fish.aa3fe0d0b44719dcf6f4.png"
  },
  57075: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_frost_golem_default.c5ddbae8320f52b159a2.png"
  },
  57080: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_frost_skeleton_default.103216093f03b40fb7e1.png"
  },
  57085: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_frost_wraith_default.5d6552766aeae247c158.png"
  },
  57094: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_frost_zombie_default.882fa10bf6bd4422cbd1.png"
  },
  57102: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_frost_zombie_longHairChestplate.882fa10bf6bd4422cbd1.png"
  },
  57105: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_frost_zombie_shortHairClothed.882fa10bf6bd4422cbd1.png"
  },
  57111: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_goofy_golem_bare.877ec21bd07e2944ccd8.png"
  },
  57114: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_goofy_golem_default.15c228200e05224c3961.png"
  },
  57122: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_goofy_golem_flaking.95a4f90c181d9eb77cd7.png"
  },
  57128: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_goofy_golem_patchy.58b4a55034e847c364ce.png"
  },
  57134: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_goofy_golem_shedding.54e673d6d37b38cd0613.png"
  },
  57142: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_goofy_golem_stone.0d3bd967ccc720cdae54.png"
  },
  57150: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_guardian_default.7e97ff6d0d1b3c3a7ced.png"
  },
  57156: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gold_watermelon_stag_default.ec2b879474503302bd7a.png"
  },
  57161: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_gorilla_default.0cdc320b9da45b584081.png"
  },
  57166: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_horse_black.30ca221cce746d520a88.png"
  },
  57171: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_horse_brown.ad636c90fdcf0e983332.png"
  },
  57173: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_horse_cream.536e6eaff4b951502bb7.png"
  },
  57180: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_horse_default.97896ee7e8d97427dad0.png"
  },
  57182: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_iron_goofy_golem_bare.494610873c3541e785a3.png"
  },
  57185: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_iron_goofy_golem_default.51ad0ae51e12f7b16bbc.png"
  },
  57192: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_iron_goofy_golem_flaking.073f85b11bd4557ae68d.png"
  },
  57196: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_iron_goofy_golem_patchy.9f1439c895bbbf72324f.png"
  },
  57198: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_iron_goofy_golem_shedding.1ab318997bcafb2107a1.png"
  },
  57207: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_iron_goofy_golem_stone.a6e1504ce874b86c9db1.png"
  },
  57212: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_iron_guardian_default.65832274551538f7c629.png"
  },
  57218: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_magma_golem_default.200b41acfb20d945184f.png"
  },
  57222: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_moonstone_goofy_golem_bare.7335851b36038c58411c.png"
  },
  57228: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_moonstone_goofy_golem_default.e6fcbcad74b806abdfe2.png"
  },
  57233: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_moonstone_goofy_golem_flaking.8b3c876e3a92b25c0dea.png"
  },
  57239: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_moonstone_goofy_golem_patchy.4113ff805f84beb27d2f.png"
  },
  57242: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_moonstone_goofy_golem_shedding.64a0e616d85ed5185740.png"
  },
  57250: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_moonstone_goofy_golem_stone.dca29930f6e6c73185de.png"
  },
  57259: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_moonstone_guardian_default.291bae7f43162a501ca6.png"
  },
  57266: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_pig_default.9e9b030b8792f12e9633.png"
  },
  57275: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_sheep_default.9f80ffb7d463ec139236.png"
  },
  57279: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_slime_default.77e9887c5e21220e28cd.png"
  },
  57285: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_spirit_bear_default.d854331b94a6a6c3281f.png"
  },
  57291: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_spirit_golem_default.a7e276541877e31f8e17.png"
  },
  57298: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_spirit_gorilla_default.fca5c1b28d1ad8b683b5.png"
  },
  57300: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_spirit_stag_default.1fd5c9d04bdafdb0ff54.png"
  },
  57304: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_spirit_wolf_default.f9f2caec5d4e468d3112.png"
  },
  57312: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_stag_default.8c7cda940e35197b9cea.png"
  },
  57321: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_stalker_crimson.071dec94ef36c65d36ca.png"
  },
  57326: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_stalker_default.a4ac2a47d4f0d6a8b5a2.png"
  },
  57332: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_stalker_frost.5e84a692fae58a50035e.png"
  },
  57335: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_stalker_void.72f556e513e28072c64e.png"
  },
  57338: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_tiki_terror_default.862527d61919e678ee27.png"
  },
  57342: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_tiki_terror_titan.862527d61919e678ee27.png"
  },
  57346: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_tiki_terror_tormentor.862527d61919e678ee27.png"
  },
  57355: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_tiki_terror_tyrant.862527d61919e678ee27.png"
  },
  57362: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wildcat_black.01838f614bf27e210483.png"
  },
  57365: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wildcat_calico.3ba28fb8b5e8d5fa8b76.png"
  },
  57367: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wildcat_default.05074f71cec26dd3ae17.png"
  },
  57376: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wildcat_grey.f7d90e3d0b69277cbde7.png"
  },
  57378: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wildcat_leopard.d09a8162295442d6d8bc.png"
  },
  57386: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wildcat_siamese.ee5413d01b7e289bc7be.png"
  },
  57390: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wildcat_tabby.7de69275e1906078b734.png"
  },
  57393: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wolf_brown.3fef755ff307eb61ad9f.png"
  },
  57401: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wolf_default.e3071c1a209d428882c3.png"
  },
  57403: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wolf_grey.7cb90e2ccd6c17352bba.png"
  },
  57410: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wolf_spectral.067f5b63729d25d6e538.png"
  },
  57416: (II, LI, eI) => {
    II.exports = eI.p + "static/media/caught_wolf_white.0a3041c0fee99b16643e.png"
  },
  57422: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cauliflower_plant_stage0.ffed00c4ff1533deba0f.png"
  },
  57429: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cauliflower_plant_stage1.2297288767251660edfa.png"
  },
  57433: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cauliflower_plant_stage2.9a6c9707ad0519b6c516.png"
  },
  57437: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cave_golem_spawn_orb.0c3b341d078b94b50313.png"
  },
  57445: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cave_golem_spawner_block_icon.5ae4b5b580ab9cee378d.png"
  },
  57454: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cedar_door.c9d27dd706d489a39d85.png"
  },
  57459: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cedar_fence.c82fc72fc48c88a1cb34.png"
  },
  57463: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cedar_fence_gate.d12dcf7c6cb493de91f4.png"
  },
  57472: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cedar_item_pedestal.a835aa4a01c6ea6052bb.png"
  },
  57476: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cedar_sapling.71dd6d4a7ffa3ec070f8.png"
  },
  57481: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cedar_trapdoor.bb0f95d5338a77882d21.png"
  },
  57485: (II, LI, eI) => {
    II.exports = eI.p + "static/media/channel_sawfish.a8e0dd1dd141aed1c9b4.png"
  },
  57489: (II, LI, eI) => {
    II.exports = eI.p + "static/media/chaos_potion.03b9d85ef9e9d285666f.png"
  },
  57497: (II, LI, eI) => {
    II.exports = eI.p + "static/media/charcoal.139fd6d1139f587a4112.png"
  },
  57503: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cheese.79269f85998ceba7a7ec.png"
  },
  57510: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cherry.61b056e2fc389ea5ccaa.png"
  },
  57519: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cherry_door.c81f1b4fc12cc3d211ba.png"
  },
  57528: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cherry_fence.f428df69a95a86188a4c.png"
  },
  57534: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cherry_fence_gate.09bfa9ba6f1e2aa50167.png"
  },
  57538: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cherry_item_pedestal.f325aa5dbc99bfd17e7e.png"
  },
  57541: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cherry_sapling.ccb9b6e610a91d4fb6dc.png"
  },
  57549: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cherry_trapdoor.77fc7017605673015c70.png"
  },
  57554: (II, LI, eI) => {
    II.exports = eI.p + "static/media/chicken.d3553ab994d0cae5cb1a.png"
  },
  57562: (II, LI, eI) => {
    II.exports = eI.p + "static/media/chili_pepper.d5a361360ab6e38c5101.png"
  },
  57565: (II, LI, eI) => {
    II.exports = eI.p + "static/media/chili_pepper_seeds.3fcbfd7b28c8b1a4b428.png"
  },
  57567: (II, LI, eI) => {
    II.exports = eI.p + "static/media/choir_bell.f92095c4a6cafbaac1a4.png"
  },
  57573: (II, LI, eI) => {
    II.exports = eI.p + "static/media/chunk_map.16e69aa5c056d42fddd9.png"
  },
  57580: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cinder_leviathan.a1ec4aaa114de0593fed.png"
  },
  57585: (II, LI, eI) => {
    II.exports = eI.p + "static/media/city_mini.039ba68c88e663e40de7.png"
  },
  57591: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_early_day.f30b772e51b119142798.png"
  },
  57599: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_early_night.9d6f5af632e09c972280.png"
  },
  57606: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_late_day.f203db044b4f32f3b580.png"
  },
  57610: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_late_night.875570d629374006bfcc.png"
  },
  57613: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_midday.b8f7ab111515f7884c1f.png"
  },
  57617: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_midnight.b18bf9fe64c20351ed93.png"
  },
  57621: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_sunrise.64c2bdddfa0b77b9f5fc.png"
  },
  57625: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_gold_sunset.024fff1def831e5b0c45.png"
  },
  57628: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_early_day.1c9010dcb93d0c5f2031.png"
  },
  57632: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_early_night.b4fbb93004c0553d79eb.png"
  },
  57637: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_late_day.b8a8b6a5c32ca78a8c5e.png"
  },
  57639: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_late_night.19946400a81f6fb44309.png"
  },
  57647: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_midday.7675291f5172284962ec.png"
  },
  57649: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_midnight.a3a8430237b0300636da.png"
  },
  57655: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_sunrise.c1c265bc86f56f3abc43.png"
  },
  57658: (II, LI, eI) => {
    II.exports = eI.p + "static/media/clock_wood_sunset.bdffb51c25f9c531f114.png"
  },
  57661: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coal.21d1759e918ec09aa62a.png"
  },
  57667: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coastal_mullet.701eeed95ece82410f0f.png"
  },
  57674: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cobweb.9e0d381641ba6a1f1d53.png"
  },
  57681: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coconut.43d66e9345918fc2c8c5.png"
  },
  57690: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coelacanth.9d9256590d7ec6ba09d1.png"
  },
  57692: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coffee_plant_stage0.7290920f2d912fde0bed.png"
  },
  57694: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coffee_plant_stage1.9380477ec9217fde3744.png"
  },
  57699: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coffee_plant_stage2.7c8f282e573a965e4177.png"
  },
  57703: (II, LI, eI) => {
    II.exports = eI.p + "static/media/coleslaw.7a72cb0bebbfa33ccbc6.png"
  },
  57711: (II, LI, eI) => {
    II.exports = eI.p + "static/media/comet_beacon.3632437003762d5cb98b.png"
  },
  57714: (II, LI, eI) => {
    II.exports = eI.p + "static/media/comet_core.53ef16c6dfaae8c087be.png"
  },
  57717: (II, LI, eI) => {
    II.exports = eI.p + "static/media/comet_shard.f41581bc24976237aee2.png"
  },
  57726: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass.15dd6421a603d8b0f8a0.png"
  },
  57733: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_10.c0657eda38f7664625aa.png"
  },
  57741: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_11.d307ede41fc4057823d2.png"
  },
  57744: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_12.d723bd09e6ec34c57893.png"
  },
  57751: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_2.c6dc2134b1e001c98acc.png"
  },
  57760: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_3.0339f6933bcae905f15b.png"
  },
  57764: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_4.9b929de88e8696188a3c.png"
  },
  57772: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_5.a813d7071ea6934ee32b.png"
  },
  57778: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_6.56f4ac855759b6b3b3c8.png"
  },
  57782: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_7.2c330963d36c81aa6f1c.png"
  },
  57791: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_8.f87513f2d071965080c2.png"
  },
  57797: (II, LI, eI) => {
    II.exports = eI.p + "static/media/compass_dir_9.57209fca8382770b7477.png"
  },
  57805: (II, LI, eI) => {
    II.exports = eI.p + "static/media/containment_plate.75df1be2b228621f1f34.png"
  },
  57810: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cooked_mutton.eb2bc777a569c7424533.png"
  },
  57813: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cooked_porkchop.352fa3aec1a92ab48900.png"
  },
  57815: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cooked_venison.23b474963d09f1aca910.png"
  },
  57823: (II, LI, eI) => {
    II.exports = eI.p + "static/media/copper_bar.219e7e275a7f98f631bc.png"
  },
  57830: (II, LI, eI) => {
    II.exports = eI.p + "static/media/copper_grit.2cbdbb67458dc7ea648c.png"
  },
  57832: (II, LI, eI) => {
    II.exports = eI.p + "static/media/copper_wire.719b4670842b569d6a47.png"
  },
  57838: (II, LI, eI) => {
    II.exports = eI.p + "static/media/core_tier_2.f80c4727c8878ab249b1.png"
  },
  57845: (II, LI, eI) => {
    II.exports = eI.p + "static/media/core_tier_3.2e11c8073f0371d6d4a5.png"
  },
  57848: (II, LI, eI) => {
    II.exports = eI.p + "static/media/core_tier_4.faaa36e8452f0f92f43f.png"
  },
  57857: (II, LI, eI) => {
    II.exports = eI.p + "static/media/core_tier_5.67e7021bb3eae0676a0a.png"
  },
  57861: (II, LI, eI) => {
    II.exports = eI.p + "static/media/corn.4b4efdaff081fdb6b3aa.png"
  },
  57865: (II, LI, eI) => {
    II.exports = eI.p + "static/media/corn_seeds.41214aa863b3d0203ef7.png"
  },
  57874: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cornbread.17792c739a6f0c900897.png"
  },
  57882: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cornflower.5dffa4efb19990928255.png"
  },
  57891: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cotton.5761ba78dc8ddafb482c.png"
  },
  57893: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cotton_seeds.62f77cfe073d7b102fd8.png"
  },
  57902: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cow_painting.b91f71cd3feb5c8e124b.png"
  },
  57908: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cow_spawn_orb.745970909fcc3fce36ab.png"
  },
  57911: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cow_spawner_block_icon.0fd2772216b9f89cb12a.png"
  },
  57913: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cows_milk.2605e0091dc3ed1dce5e.png"
  },
  57918: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cracked_coconut.0bebf2f9722cd3a88ec7.png"
  },
  57927: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cranberries.e85fa023d5dba0070b67.png"
  },
  57929: (II, LI, eI) => {
    II.exports = eI.p + "static/media/crimson_trapdoor.b74415b0fdb626b96182.png"
  },
  57934: (II, LI, eI) => {
    II.exports = eI.p + "static/media/crone_spawn_orb.d3aea312527843c14f86.png"
  },
  57939: (II, LI, eI) => {
    II.exports = eI.p + "static/media/crone_spawner_block_icon.400df784d38b77ac0de8.png"
  },
  57943: (II, LI, eI) => {
    II.exports = eI.p + "static/media/crowned_flame_angelfish.9c18849d8e90919879fe.png"
  },
  57946: (II, LI, eI) => {
    II.exports = eI.p + "static/media/crystal.ac2a6aa379c7ce8f2e0e.png"
  },
  57953: (II, LI, eI) => {
    II.exports = eI.p + "static/media/crystalized_wheatfish.2d17537cecbcdaf48789.png"
  },
  57958: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cursed_rod.09b64e3ffae62b3cfee1.png"
  },
  57961: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cursemetal_armour_2.ef3a66382bc58b49027e.png"
  },
  57966: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cursemetal_boots.95de4c8477eb0797b99c.png"
  },
  57973: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cursemetal_chestplate.4ce00be4be7a3b96b252.png"
  },
  57980: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cursemetal_gauntlets.66879e2fe982f564a50a.png"
  },
  57988: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cursemetal_helmet.bd0135d814c1629f3bed.png"
  },
  57995: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cursemetal_leggings.019b95c35db17e3a59ed.png"
  },
  58001: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_balloon.67547c00f2bc2d3be22d.png"
  },
  58007: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_bed.b586ba5a6fc324316d1a.png"
  },
  58013: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_directional_arrow.52f0a2044a86671d96c8.png"
  },
  58017: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_heavy_paintball_gun.f342bafff52a58c943e2.png"
  },
  58021: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_kart.931532faa4eca95b8465.png"
  },
  58025: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_paint_bow.7a57fc9dc4334e3e0d77.png"
  },
  58028: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_paint_bow_charging_2.ea6a34de5da2fef7aa22.png"
  },
  58034: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_paint_bow_charging_3.a984355e4a198d991861.png"
  },
  58037: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_paint_bow_charging_4.4cbf068ad19879fa8d74.png"
  },
  58040: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_paintball.4b1dc564dc08b7af6a16.png"
  },
  58047: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_paintball_gun.79cbfc23705e9cd82c10.png"
  },
  58055: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_popup_tower.7a3624e39235ce4dfb38.png"
  },
  58064: (II, LI, eI) => {
    II.exports = eI.p + "static/media/cyan_strongbed.3d08fe8f235867b12db1.png"
  },
  58069: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dandelion.1f8c4b42cb75491d1dbf.png"
  },
  58077: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dangling_rope.2b27641448e521483717.png"
  },
  58083: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dangling_vine.f08e2a28f962e60cfae9.png"
  },
  58088: (II, LI, eI) => {
    II.exports = eI.p + "static/media/darter.2bfce12c688cc9948900.png"
  },
  58095: (II, LI, eI) => {
    II.exports = eI.p + "static/media/darter_shadow.765db8d48ff09a87c241.png"
  },
  58104: (II, LI, eI) => {
    II.exports = eI.p + "static/media/date_pudding.b9f579a1edeed6b3ed56.png"
  },
  58107: (II, LI, eI) => {
    II.exports = eI.p + "static/media/date_pudding_option2.8343c6e61d56790a2bdf.png"
  },
  58113: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dates.da25e849d596ef458a0f.png"
  },
  58121: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dates_option2.de8e35602c4b4866cb87.png"
  },
  58126: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dead_bush.1ba169f3ecbdd9546b12.png"
  },
  58132: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deep_sea_rod.4c1f837b0dabb783f400.png"
  },
  58138: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deepbite_drill_tip.0615cb967b9e836a04f7.png"
  },
  58146: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deepwater_lanternfish.948e4a7634b17d8f5fd9.png"
  },
  58151: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deer_painting.255a0b317f4ec6453c88.png"
  },
  58160: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deer_spawn_orb.664093a15d6de0843e38.png"
  },
  58163: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deer_spawner_block_icon.0bb788c2e3863ee54eb3.png"
  },
  58165: (II, LI, eI) => {
    II.exports = eI.p + "static/media/defense_arrow.8a3081467fd2af5d7660.png"
  },
  58172: (II, LI, eI) => {
    II.exports = eI.p + "static/media/defense_potion.5dc66ffce163c3b4ab2e.png"
  },
  58180: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deposit_seed_coal.03f5c182c25bc72452a6.png"
  },
  58184: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deposit_seed_copper.cfebabbdcf63c7f29a66.png"
  },
  58190: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deposit_seed_gold.7115a03cc67ab9228a9a.png"
  },
  58197: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deposit_seed_iron.322761bff40028718f1e.png"
  },
  58204: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deposit_seed_stone.63aa928c795bcb281671.png"
  },
  58213: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deposit_seed_uranium.f9f086975d0fd309ba4f.png"
  },
  58215: (II, LI, eI) => {
    II.exports = eI.p + "static/media/deposit_seed_voltite.b934d6e66f4d3c25fae1.png"
  },
  58221: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond.e73337b4e54cf84018b6.png"
  },
  58227: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_armour_2.4008ec316b8a70366149.png"
  },
  58232: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_axe.787e32dea15c7649dcaf.png"
  },
  58237: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_blade.29c6596c25352097390d.png"
  },
  58246: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_boomerang.5d6ff3034ad1ee000ace.png"
  },
  58252: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_boots.26bb55e1c9cd7de5bcfd.png"
  },
  58260: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_bow.7f815aa7f7c907501d3a.png"
  },
  58266: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_bow_charging_2.6a3c92f3a7a597e80ae2.png"
  },
  58270: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_bow_charging_3.dac6a3531dca169d5fd0.png"
  },
  58275: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_bow_charging_4.fa85bfb48d2236ef98fd.png"
  },
  58277: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_chestplate.25af4a27446f360ce602.png"
  },
  58281: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_club.d0db1247eb184f29caec.png"
  },
  58285: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_crossbow.87ecfd746ebf2050ad39.png"
  },
  58289: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_crossbow_charged.6035ac683676799af18f.png"
  },
  58296: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_crossbow_charging_2.059bebea65c4fa3add63.png"
  },
  58300: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_crossbow_charging_3.55ac0933b2832f6f20af.png"
  },
  58306: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_crossbow_charging_4.854f39e4a96039483870.png"
  },
  58308: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_dagger.75659ab2c27642ecf4cb.png"
  },
  58314: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_enchanting_table.0e20709ec4860a19afaa.png"
  },
  58321: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_fragment.e5586e9e2e38ca70d904.png"
  },
  58328: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_gauntlets.9f18d4534942d835ed59.png"
  },
  58332: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_goofy_golem_spawn_orb.5c9fd77750871ddd7b7e.png"
  },
  58338: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_goofy_golem_spawner_block_icon.5234a0ee41ed437b814a.png"
  },
  58344: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_guard.ccd32e76e592f8e6bcf0.png"
  },
  58348: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_guardian_spawn_orb.8aefb9da3b7a173f271b.png"
  },
  58357: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_guardian_spawner_block_icon.2292564eda1acc3a4ff2.png"
  },
  58362: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_handle.4ac655851050031f6705.png"
  },
  58371: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_helmet.a53e283761a93a12897c.png"
  },
  58375: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_hoe.4d7eabb6652e934c8793.png"
  },
  58378: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_key.fdfdc2cd71e1addbb18b.png"
  },
  58385: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_leggings.464b586972e7362e9ca5.png"
  },
  58393: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_mace.740395f1cb4e4627897c.png"
  },
  58396: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_pickaxe.75ffc1f84c05b9290798.png"
  },
  58401: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_shovel.f8c3d5b299accea9dcc5.png"
  },
  58407: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_spear.aa713ca908a28e846c36.png"
  },
  58415: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_sword.45d7d3bf6d095e4e9695.png"
  },
  58421: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_trophy.8fe902fb1c9a3a9dc773.png"
  },
  58427: (II, LI, eI) => {
    II.exports = eI.p + "static/media/diamond_whip.7a3f642ee7a75ff8ca10.png"
  },
  58429: (II, LI, eI) => {
    II.exports = eI.p + "static/media/doom_crest.983579ab5f1169a500d1.png"
  },
  58438: (II, LI, eI) => {
    II.exports = eI.p + "static/media/doom_rivet.5c1508b72d46de522879.png"
  },
  58440: (II, LI, eI) => {
    II.exports = eI.p + "static/media/double_jump_arrow.76b44b06049bd14e2aac.png"
  },
  58445: (II, LI, eI) => {
    II.exports = eI.p + "static/media/double_jump_potion.e736d8c38f75c4d34117.png"
  },
  58453: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_huntress_spawn_orb.84bd50948399502d7b94.png"
  },
  58455: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_huntress_spawner_block_icon.70577217f220e088d46e.png"
  },
  58460: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_knight_spawn_orb.7f4048b89bc326d20411.png"
  },
  58467: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_knight_spawner_block_icon.3d10203eb008e7041e79.png"
  },
  58471: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_reaver_spawn_orb.90a72f3055b9aa8fb9b2.png"
  },
  58474: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_reaver_spawner_block_icon.2eb80b9bc7f256056e34.png"
  },
  58478: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_rod.7620dcdf08941482031d.png"
  },
  58483: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_skeleton_spawn_orb.cd116730f75c2f754087.png"
  },
  58489: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_skeleton_spawner_block_icon.6e4fdfd1890402d1ef74.png"
  },
  58491: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_warper_spawn_orb.fea637bb48a501d2e670.png"
  },
  58496: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_warper_spawner_block_icon.59d743b1aec7670d88e0.png"
  },
  58501: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_zombie_spawn_orb.d780a1b546098bf28b32.png"
  },
  58508: (II, LI, eI) => {
    II.exports = eI.p + "static/media/draugr_zombie_spawner_block_icon.625ff671f050fd5c218a.png"
  },
  58510: (II, LI, eI) => {
    II.exports = eI.p + "static/media/driftice_capelin.c65ca5d40b6a9f5e8484.png"
  },
  58514: (II, LI, eI) => {
    II.exports = eI.p + "static/media/driftwood_catfish.f2534b81e743c8ac3a7c.png"
  },
  58520: (II, LI, eI) => {
    II.exports = eI.p + "static/media/dusk_moss.6be595a1ea0a9a721fe4.png"
  },
  58525: (II, LI, eI) => {
    II.exports = eI.p + "static/media/eagle_ray.69c6cfd4a6e1184483cb.png"
  },
  58532: (II, LI, eI) => {
    II.exports = eI.p + "static/media/egg.6adcb39c775a1671b15e.png"
  },
  58538: (II, LI, eI) => {
    II.exports = eI.p + "static/media/eldertide_leviathan.cc0288d48361b25239a3.png"
  },
  58543: (II, LI, eI) => {
    II.exports = eI.p + "static/media/electric_eel.0d3a88d8a9d23744b100.png"
  },
  58546: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ellie_fish.a21528de50b484e057c0.png"
  },
  58549: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ember_chub.3b4bf3d1ba16a82599ab.png"
  },
  58553: (II, LI, eI) => {
    II.exports = eI.p + "static/media/embermark_wrasse.6c94b717540c538a7077.png"
  },
  58561: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_armor_slot_boots.94765e97fa7403ba9317.png"
  },
  58570: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_armor_slot_chestplate.f0d796410317d676b6d4.png"
  },
  58578: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_armor_slot_gauntlets.3671194be050df2d7a56.png"
  },
  58585: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_armor_slot_helmet.a8b63df4e5bfd221ea03.png"
  },
  58592: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_armor_slot_leggings.39c07edcb32577b80553.png"
  },
  58595: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_bottle.60d13380b891a8da150a.png"
  },
  58598: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_fuel_cell.cbf3b4c875571e9d288b.png"
  },
  58601: (II, LI, eI) => {
    II.exports = eI.p + "static/media/empty_spawner_block_icon.8402ec2f09aebfeca8d8.png"
  },
  58610: (II, LI, eI) => {
    II.exports = eI.p + "static/media/eviota_vader.7a2141029be901fec9e4.png"
  },
  58617: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_black.912e6d81a87868f245f9.png"
  },
  58621: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_blue.2c7190a02ad28ed4b19e.png"
  },
  58627: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_brown.422415f544e32592911f.png"
  },
  58629: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_cyan.be11fb27505ce090f8c6.png"
  },
  58632: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_gray.ac1da684580383039aa1.png"
  },
  58635: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_green.eec8958fba764425abbd.png"
  },
  58640: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_light_blue.fffa1b2ee122a6900eab.png"
  },
  58643: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_light_gray.612d7eafd696996a5d24.png"
  },
  58652: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_lime.bd072f7c7575625e9dd9.png"
  },
  58657: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_magenta.4390d94c5865e3533e9a.png"
  },
  58663: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_orange.a4dd41395dd5126d7fad.png"
  },
  58667: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_pink.89db3ee953ab4dccae12.png"
  },
  58671: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_purple.c1bd423c0104e43333e0.png"
  },
  58676: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_black.5b3a6ba7ef407c3504b1.png"
  },
  58680: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_blue.502b8a6b57f5dc820876.png"
  },
  58682: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_brown.9a69a97c6e30af812b64.png"
  },
  58689: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_cyan.b63b0555f6a3257eafbe.png"
  },
  58698: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_gray.3189a1faae6d3d45de7b.png"
  },
  58703: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_green.5a22282969112e0cf7f7.png"
  },
  58708: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_light_blue.45971c96e953bae20abf.png"
  },
  58714: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_light_gray.5b99a33520068f843ab8.png"
  },
  58716: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_lime.f6021acf4f6313f2ab7b.png"
  },
  58723: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_magenta.782a0728eeb2b27dfe3e.png"
  },
  58725: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_orange.8238befa261e4fcd0abc.png"
  },
  58734: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_pink.3f2efab23915e8305cc9.png"
  },
  58743: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_purple.84a77c94924762ba122b.png"
  },
  58747: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_red.26451cf829cd16d502b2.png"
  },
  58753: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_white.9a655810b2e7047a28f9.png"
  },
  58760: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_quick_yellow.5a3e8a7d3ca9daa74e8b.png"
  },
  58767: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_red.ab8438329998a1d97ece.png"
  },
  58774: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_black.b9f34f54fc0982e49b41.png"
  },
  58782: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_blue.8fd7b15e9213a9ca58c8.png"
  },
  58788: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_brown.c2ec168e1ad64edd34ba.png"
  },
  58790: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_cyan.f88343cccf7d83651ce0.png"
  },
  58798: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_gray.fab835334915c84a0395.png"
  },
  58801: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_green.7ad28012e230dea98c83.png"
  },
  58806: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_light_blue.d7aa74654dab5eb3857c.png"
  },
  58808: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_light_gray.707461339a62bed0389f.png"
  },
  58816: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_lime.b2cf561bcb430df71482.png"
  },
  58822: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_magenta.e6e734544f0ca35dccaf.png"
  },
  58826: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_orange.1848c2f77c99d6fdac6a.png"
  },
  58834: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_pink.cc48686d030bf453d54d.png"
  },
  58842: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_purple.0a6ce226d31d5b67c715.png"
  },
  58851: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_red.6e081aacd19ee2d644dd.png"
  },
  58854: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_white.ae0018b5ac04ed197b54.png"
  },
  58857: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_seeking_yellow.33c2f648cae04701b1e5.png"
  },
  58865: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_black.5c3f057f5cf1469d443f.png"
  },
  58873: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_blue.3d0fa6917ae1faf304bc.png"
  },
  58875: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_brown.d1be411d23f22a1f7cac.png"
  },
  58878: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_cyan.09fb43e95aa01db56584.png"
  },
  58887: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_gray.933dfda778b8cf9b728a.png"
  },
  58890: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_green.3adb8f27f4ae0efa9947.png"
  },
  58896: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_light_blue.3d7a690bccda93f9445c.png"
  },
  58903: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_light_gray.f25ad3dea4fe61d8937d.png"
  },
  58907: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_lime.e738d7a6ece8518c27f2.png"
  },
  58913: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_magenta.1c03fbca534cf765f9be.png"
  },
  58915: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_orange.e50544d9c91a16e1116e.png"
  },
  58923: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_pink.52581a74eb2982093249.png"
  },
  58929: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_purple.1af02f23492c3b2c1faa.png"
  },
  58938: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_red.faf5ad5019293440e4e0.png"
  },
  58942: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_white.9223d6bfb0d0e78d4f93.png"
  },
  58945: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_sticky_yellow.54bb2bcd26020cad184a.png"
  },
  58951: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_white.ab5c5a4a4d5f9974349f.png"
  },
  58956: (II, LI, eI) => {
    II.exports = eI.p + "static/media/explosive_paint_yellow.428d995580bd3a6c4bc5.png"
  },
  58962: (II, LI, eI) => {
    II.exports = eI.p + "static/media/extractor_pipe.05c89d2d08d260b3e2e8.png"
  },
  58967: (II, LI, eI) => {
    II.exports = eI.p + "static/media/f1_racer.b14dd44a887e92dfef8d.png"
  },
  58976: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fallen_pine_cone.666ae278dfece2f5f54f.png"
  },
  58983: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fatBrownMushroom.281d22d7e91d0947958a.png"
  },
  58986: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fatRedMushroom.39154e594818b97d8a0f.png"
  },
  58990: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fertiliser.a1ddb423b9e11103b406.png"
  },
  58993: (II, LI, eI) => {
    II.exports = eI.p + "static/media/filter_pipe.b6acf36ba7b3448cbb06.png"
  },
  59002: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fireball.3b6035050c958c23869d.png"
  },
  59008: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker.253d8004ee134d6bf66d.png"
  },
  59013: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_black.655d4cc535eb021e24c9.png"
  },
  59021: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_blue.1e571e58e90f9c385469.png"
  },
  59026: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_brown.77f7541a6e1965600d1e.png"
  },
  59035: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_cyan.46acf67e8ad53eb5c536.png"
  },
  59043: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_gray.29f2aec49ac1f59630bd.png"
  },
  59049: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_green.bb8eccc1eb97f9cd9766.png"
  },
  59057: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_light_blue.48067cb510d9c26f682c.png"
  },
  59060: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_light_gray.44dd193328d7e361ea79.png"
  },
  59067: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_lime.6d8f3ab0e6989eb075f1.png"
  },
  59075: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_magenta.d6c035afd0cbd51a8f07.png"
  },
  59078: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_orange.fd2cfb9d237faa8231b3.png"
  },
  59084: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble.cb4ed164636feee142e5.png"
  },
  59092: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_black.e77f2d92788459369bf2.png"
  },
  59098: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_blue.1d65cc9607163bdb91f8.png"
  },
  59100: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_brown.6e3f466ef691ebd1a990.png"
  },
  59109: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_cyan.d9462e46678dba2426d3.png"
  },
  59113: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_gray.31c595d7a0ae03fceb32.png"
  },
  59121: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_green.fae7b82bb446d2404f4d.png"
  },
  59130: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_light_blue.578999176b5a0060d8a1.png"
  },
  59135: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_light_gray.89cdc89209bd68b834c3.png"
  },
  59137: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_lime.864c03e81b8a7e9cee94.png"
  },
  59142: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_magenta.faad6d1407444490cee9.png"
  },
  59144: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_orange.b25a7b20e1e67ceaef61.png"
  },
  59147: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_pink.53841fdad87448478593.png"
  },
  59154: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_purple.92a08b0d426084778d2c.png"
  },
  59158: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_rainbow.8357037105df3461eff7.png"
  },
  59163: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_red.dc4ae7f9b6fd370d63dc.png"
  },
  59169: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_white.4753f6e312fe91ce7e72.png"
  },
  59174: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pebble_yellow.285cbcbe1dfe1d3fd1fa.png"
  },
  59180: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_pink.b574429357d8eddfff8f.png"
  },
  59184: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_purple.947b665a4729ca83cfd8.png"
  },
  59189: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_rainbow.f868cc7e9ccba040e2f1.png"
  },
  59191: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_red.167966a4686d351ddd28.png"
  },
  59200: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_white.ba4ebac9adfb7f520abf.png"
  },
  59203: (II, LI, eI) => {
    II.exports = eI.p + "static/media/firecracker_yellow.b2343e68d19e70657b35.png"
  },
  59211: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fish_fillet.94d5e950ca1813be98a7.png"
  },
  59214: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fish_n_chips.0d7c719a38e23e4cb491.png"
  },
  59223: (II, LI, eI) => {
    II.exports = eI.p + "static/media/flashlight.dc7c6ba1fe3c8c4436b7.png"
  },
  59230: (II, LI, eI) => {
    II.exports = eI.p + "static/media/floor_creator.ad4dc4564247bf2e00f5.png"
  },
  59233: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fluid_pipe.cf581709cd662b607ea4.png"
  },
  59235: (II, LI, eI) => {
    II.exports = eI.p + "static/media/flywheel.259b6638b6441015ad19.png"
  },
  59243: (II, LI, eI) => {
    II.exports = eI.p + "static/media/focus_lens.bf9864160e9c3b473866.png"
  },
  59249: (II, LI, eI) => {
    II.exports = eI.p + "static/media/football.69ee5a6daf878df19b3c.png"
  },
  59255: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frag_grenade.3de84cc59403e12fb33f.png"
  },
  59261: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fried_rice.5a9c0d5523e6d61b2c21.png"
  },
  59268: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_golem_spawn_orb.dff6698920069ecd09cd.png"
  },
  59270: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_golem_spawner_block_icon.47b693bd9d24de64d564.png"
  },
  59277: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_herring.38a0d02c595eed606420.png"
  },
  59279: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_rod.7e34e86252996a38a134.png"
  },
  59287: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_shard.c810968659fe974e6407.png"
  },
  59291: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_skeleton_spawn_orb.bbd48929e3e2f54f16ec.png"
  },
  59294: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_skeleton_spawner_block_icon.575324e72014ad43bc62.png"
  },
  59298: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_wolf_eel.6e99cfa6a9d05df0a65d.png"
  },
  59302: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_wraith_spawn_orb.1f10db474a7cd4f8aa5f.png"
  },
  59308: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_wraith_spawner_block_icon.4440869b480c6215a6bc.png"
  },
  59315: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_zombie_spawn_orb.29cf50c325675dfe17c2.png"
  },
  59317: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frost_zombie_spawner_block_icon.ce5854a66caaa0480d68.png"
  },
  59326: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frostpaint_notie.91f009f07284239c50fb.png"
  },
  59329: (II, LI, eI) => {
    II.exports = eI.p + "static/media/frozen_grenadier.a5bd65db6949cc0cc27c.png"
  },
  59335: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fur.6304bfb008e0d8cf9821.png"
  },
  59343: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fur_armour_2.813a7f0f15ac853a1f58.png"
  },
  59351: (II, LI, eI) => {
    II.exports = eI.p + "static/media/fur_chestplate.f69c01e54d239978101e.png"
  },
  59359: (II, LI, eI) => {
    II.exports = eI.p + "static/media/furnace.8ea51ed78f5e8258674d.png"
  },
  59363: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_armour_2.e60729bd37d9e28de88b.png"
  },
  59371: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_boots.bf0b678b4956ccc6c3d2.png"
  },
  59378: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_bow.bcec4ce669c70f3f83ca.png"
  },
  59381: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_bow_charging_2.39f1d3e9129bdc457fcd.png"
  },
  59390: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_bow_charging_3.3d1984ee99884ef98105.png"
  },
  59395: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_bow_charging_4.f31426919d27dbf5a22a.png"
  },
  59398: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_chestplate.8c3e2fbf6cb6910d0b56.png"
  },
  59406: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_club.89a708340b5e3f8a72ab.png"
  },
  59408: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_crossbow.d85c14c2b0538690507a.png"
  },
  59414: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_crossbow_charged.76874d911ab6e7c345a0.png"
  },
  59418: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_crossbow_charging_2.58e2233206a5fb8d8e56.png"
  },
  59426: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_crossbow_charging_3.5ea34d87edf3ab8d50c2.png"
  },
  59434: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_crossbow_charging_4.7af53b11c47cac8782d7.png"
  },
  59438: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_dagger.d5f96a590f21a251d5b1.png"
  },
  59446: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_gauntlets.b3aec2ab7372ac420753.png"
  },
  59448: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_helmet.5486c60d43950e68c502.png"
  },
  59454: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_leggings.2dcc1f10ceac3e02cc26.png"
  },
  59462: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_mace.62295aef712861a1b202.png"
  },
  59465: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_shard.5139da722a7873cc1a3b.png"
  },
  59467: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_spear.9c4f29a2b4bf888b8d73.png"
  },
  59469: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_staff.e61bde587dfc4d3dce20.png"
  },
  59472: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_sword.c2c9f8154b8fb84dc9d2.png"
  },
  59478: (II, LI, eI) => {
    II.exports = eI.p + "static/media/geo_whip.67df39909bf6f7928d87.png"
  },
  59485: (II, LI, eI) => {
    II.exports = eI.p + "static/media/giant_grouper.02cc528d0db1856e3fad.png"
  },
  59487: (II, LI, eI) => {
    II.exports = eI.p + "static/media/giant_moray.d858dca476c0a1bed745.png"
  },
  59489: (II, LI, eI) => {
    II.exports = eI.p + "static/media/giant_stingray.a342cadf9e8273e31f0d.png"
  },
  59495: (II, LI, eI) => {
    II.exports = eI.p + "static/media/giant_trevally.ede37b7634002c6bd9fe.png"
  },
  59504: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glacial_lanternfish.9d0e74d1b58fb399e56b.png"
  },
  59507: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glacial_silverfish.7deec4bba0fbd31d3abf.png"
  },
  59514: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_black_pane.59542abcb1c861aa5c41.png"
  },
  59518: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_blue_pane.2a34ce12a7516c647613.png"
  },
  59525: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_brown_pane.6006ac8e87eba0208858.png"
  },
  59532: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_cyan_pane.ae121d6d8634b7140b75.png"
  },
  59534: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_gray_pane.526808b7862f4a9f6a89.png"
  },
  59536: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_green_pane.98429649d9e22d97f15e.png"
  },
  59541: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_light_blue_pane.9ba542ad5443c3a19147.png"
  },
  59543: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_light_gray_pane.06ff402f6119996825e7.png"
  },
  59546: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_lime_pane.0f32f314f4f109c413b7.png"
  },
  59553: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_magenta_pane.e4e2aa4071d9076fac3e.png"
  },
  59558: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_orange_pane.26618ba57c96a0c06dd7.png"
  },
  59561: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_pane.fd0d4b507301ab90a8e7.png"
  },
  59565: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_pink_pane.4db67ad2d93963642146.png"
  },
  59574: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_purple_pane.e3350c263b8822573577.png"
  },
  59578: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_red_pane.8d51d91fecaafa1e217d.png"
  },
  59580: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_white_pane.e3af42f279a80e18c273.png"
  },
  59587: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glass_yellow_pane.2273731b587052df784f.png"
  },
  59589: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glistering_melon_slice.dc26cd45fc6ada650f26.png"
  },
  59596: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glistering_watermelon_slice.643444daa098b72b5748.png"
  },
  59599: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glow_dust.595402d881245cdc9ec0.png"
  },
  59606: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glowing_mushroom.34a44ca31b1bbf5019fb.png"
  },
  59610: (II, LI, eI) => {
    II.exports = eI.p + "static/media/glowing_soup.de17760d90b5f95a3ace.png"
  },
  59619: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_antlers_icon.624eb7e3aef001a6d462.png"
  },
  59628: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_armour_2.2e5aadfc574bdbef7c82.png"
  },
  59631: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_blade.a33bb67bdf31facf4e87.png"
  },
  59637: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_boomerang.641999831065cb38b395.png"
  },
  59643: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_bow.20b8105b6255b01fd4ea.png"
  },
  59651: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_bow_charging_2.8e2e09dc8b404ba0df13.png"
  },
  59657: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_bow_charging_3.bc47a4ecf42686970bbe.png"
  },
  59662: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_bow_charging_4.de4108dda3e539f209cf.png"
  },
  59668: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_carrot.c74fb316c908a2e98f20.png"
  },
  59670: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_club.164ffb4f4ca8619be8c7.png"
  },
  59677: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_coin.a67a5a6a4272d032c79f.png"
  },
  59686: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_crop.6335c7a8523d9c8d3e85.png"
  },
  59688: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_crossbow.e548226d711b51805ef0.png"
  },
  59697: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_crossbow_charged.525abf5501a120b91d9f.png"
  },
  59701: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_crossbow_charging_2.8ab94e532334e728619d.png"
  },
  59710: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_crossbow_charging_3.2e935758cfa3ab242854.png"
  },
  59718: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_crossbow_charging_4.8375422f73ba338c4f19.png"
  },
  59727: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_dagger.4c94cc29b086cc309ffe.png"
  },
  59736: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_enchanting_table.0354573f8ae0fbb52279.png"
  },
  59741: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_fragment.7b426bc22b591fd1f12e.png"
  },
  59749: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_goofy_golem_spawn_orb.d72bd547abe0d8d40868.png"
  },
  59758: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_goofy_golem_spawner_block_icon.de4bb4144a65b8137698.png"
  },
  59766: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_grit.ce29d8ce47507cec283b.png"
  },
  59770: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_guard.498396f8916dc66b3178.png"
  },
  59774: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_guardian_spawn_orb.54f262a0a09b2c58d7c0.png"
  },
  59781: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_guardian_spawner_block_icon.506288b5f28a8803d0c0.png"
  },
  59784: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_handle.6cf3eba1cca1587cbc63.png"
  },
  59786: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_ingot.08a36fa535df2833ce80.png"
  },
  59791: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_key.95dcf3e607892d882482.png"
  },
  59799: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_mace.adb395c00aee5c2b6905.png"
  },
  59806: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_plate.37b0cb1efaec22e11ee5.png"
  },
  59814: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_spear.0654b3a9072f721397bb.png"
  },
  59822: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_trophy.195577ec317f7f54cddf.png"
  },
  59826: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_watermelon_stag_spawn_orb.1d8640cb76da848cb802.png"
  },
  59833: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_watermelon_stag_spawner_block_icon.071e672c2c872443dc9a.png"
  },
  59842: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gold_whip.3c1faea415a67589a2dc.png"
  },
  59849: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_axe.523dc2420d96cde5a63f.png"
  },
  59852: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_boots.f83a8ffde87be6fe5e02.png"
  },
  59857: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_chestplate.5a73ad833f735bf24e79.png"
  },
  59864: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_gauntlets.1e7c221612536d41530a.png"
  },
  59871: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_helmet.d36d0c38d82acd87953f.png"
  },
  59876: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_hoe.e7db2e1b5ea7b75e4206.png"
  },
  59879: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_leggings.087fe19537c264fb7bd5.png"
  },
  59887: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_lucky_clover.6ac24f5f1931c20a296d.png"
  },
  59894: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_mahseer.2e6db0a3c3f0141a6fa5.png"
  },
  59901: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_pickaxe.205c848b0798acf1b67b.png"
  },
  59904: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_shovel.f131a37dcffeeab67202.png"
  },
  59910: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golden_sword.afe1c8c5f02fe3e6412c.png"
  },
  59919: (II, LI, eI) => {
    II.exports = eI.p + "static/media/goldheart_engine.ca85f54803cc9ccac62f.png"
  },
  59925: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golem_eye.02d43fabf45732bcc90e.png"
  },
  59927: (II, LI, eI) => {
    II.exports = eI.p + "static/media/golem_pickaxe.0aab521ba8408f2bac5a.png"
  },
  59932: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gorilla_spawn_orb.56ea585f179b4a63e29c.png"
  },
  59938: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gorilla_spawner_block_icon.8e8e2a3b0f6e5e029295.png"
  },
  59943: (II, LI, eI) => {
    II.exports = eI.p + "static/media/graphite.69e09ea1d780a3171bef.png"
  },
  59945: (II, LI, eI) => {
    II.exports = eI.p + "static/media/grass_snapper.9280453320a3e537389c.png"
  },
  59948: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_balloon.270d46c319f932af86bd.png"
  },
  59957: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_bed.a55bb245518e2754fbba.png"
  },
  59965: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_heavy_paintball_gun.658a69b886095e721f61.png"
  },
  59971: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_kart.dc32689d25a3bdd051ac.png"
  },
  59979: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_paint_bow.a17e51abf6f5aee6645c.png"
  },
  59985: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_paint_bow_charging_2.172396e0d0f5a80e8165.png"
  },
  59988: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_paint_bow_charging_3.fe6d17e614d06fdc8e9e.png"
  },
  59992: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_paint_bow_charging_4.81eb88a9d4008957d52d.png"
  },
  6e4: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_paintball.3fd4eb357ac8ba00d4b1.png"
  },
  60007: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_paintball_gun.ddddf8bf498a02b3c46d.png"
  },
  60010: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_popup_tower.25d01f7f04d3508869e2.png"
  },
  60017: (II, LI, eI) => {
    II.exports = eI.p + "static/media/gray_strongbed.ff56fcf9a62da2580fb4.png"
  },
  60020: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_balloon.19b0c54af28b695ba18c.png"
  },
  60025: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_bed.f4ea34e50aa5ad6d883a.png"
  },
  60027: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_directional_arrow.545cbea0d10f3cb50d8d.png"
  },
  60034: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_heavy_paintball_gun.66983bc62117d24646cd.png"
  },
  60037: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_kart.d099fdf6b3ffcbf317b9.png"
  },
  60042: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_paint_bow.354cd0b191b5fb84bc23.png"
  },
  60048: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_paint_bow_charging_2.d3fcf8e7666e51e4e693.png"
  },
  60053: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_paint_bow_charging_3.884f9b4d92aec0dbde1a.png"
  },
  60061: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_paint_bow_charging_4.6c69eb4c0c36fb313fee.png"
  },
  60069: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_paintball.b709e5da9114c5262671.png"
  },
  60071: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_paintball_gun.a522362cd16f0bae19a7.png"
  },
  60074: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_popup_tower.2d40a87413c81293d54c.png"
  },
  60081: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_present.88bfc3fe3775e1863405.png"
  },
  60083: (II, LI, eI) => {
    II.exports = eI.p + "static/media/green_strongbed.3383086a778fcae9686b.png"
  },
  60086: (II, LI, eI) => {
    II.exports = eI.p + "static/media/greenfin_loach.9a00e23efa5087f106bb.png"
  },
  60088: (II, LI, eI) => {
    II.exports = eI.p + "static/media/grenade_launcher.c408b3b0d888da20e16a.png"
  },
  60097: (II, LI, eI) => {
    II.exports = eI.p + "static/media/grey_directional_arrow.ab2af50b0fd42ed9f4cf.png"
  },
  60103: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hang_glider.4fd01858ea61b5229451.png"
  },
  60106: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hang_glider_diamond.0055143378e2c87e1138.png"
  },
  60111: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hang_glider_gold.37f99ef293ad11d21cdb.png"
  },
  60120: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hang_glider_iron.2cdfe6e5bddd6f9f61ab.png"
  },
  60122: (II, LI, eI) => {
    II.exports = eI.p + "static/media/haste_arrow.43cd5bf7b49ab4c8f9b0.png"
  },
  60126: (II, LI, eI) => {
    II.exports = eI.p + "static/media/haste_potion.b784a6cab2ee3b980a13.png"
  },
  60128: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hatchetfish.d59b3997f7f7a0e1bded.png"
  },
  60136: (II, LI, eI) => {
    II.exports = eI.p + "static/media/heal_arrow.5a44b4efcc27d04c269c.png"
  },
  60138: (II, LI, eI) => {
    II.exports = eI.p + "static/media/heal_potion.3c141c1219041a61a4d7.png"
  },
  60147: (II, LI, eI) => {
    II.exports = eI.p + "static/media/heat_exchanger.32d905b637167f55ca89.png"
  },
  60150: (II, LI, eI) => {
    II.exports = eI.p + "static/media/heat_resistance_arrow.79cae89da9cb25bc6ee0.png"
  },
  60153: (II, LI, eI) => {
    II.exports = eI.p + "static/media/heat_resistance_potion.fb878277980e03baf90f.png"
  },
  60155: (II, LI, eI) => {
    II.exports = eI.p + "static/media/heatwarp_flounder.80e6fd335a7a5b12ff21.png"
  },
  60160: (II, LI, eI) => {
    II.exports = eI.p + "static/media/homing_beacon.6120a23fe1d9521a174f.png"
  },
  60167: (II, LI, eI) => {
    II.exports = eI.p + "static/media/horse_painting.12933c48f81fbea89684.png"
  },
  60175: (II, LI, eI) => {
    II.exports = eI.p + "static/media/horse_spawn_orb.e0c42d71bad1d7d461e2.png"
  },
  60182: (II, LI, eI) => {
    II.exports = eI.p + "static/media/horse_spawner_block_icon.b60d892fcaa92a40ee08.png"
  },
  60187: (II, LI, eI) => {
    II.exports = eI.p + "static/media/hovercraft.9fb6126c3375d02305ca.png"
  },
  60189: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ice_bridge.1d8ade8d494f9bdb8d5f.png"
  },
  60196: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ice_spined_notothenia.b3baf1619c849a3c0247.png"
  },
  60200: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iceball.38a67d0de1a1a06e94b4.png"
  },
  60204: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iceshelf_skate.06688d9df6854ada2477.png"
  },
  60206: (II, LI, eI) => {
    II.exports = eI.p + "static/media/icy_sculpin.be5b0990f4da0deed2f6.png"
  },
  60214: (II, LI, eI) => {
    II.exports = eI.p + "static/media/inactive_radar.a718e3514070abdd8d3f.png"
  },
  60219: (II, LI, eI) => {
    II.exports = eI.p + "static/media/instant_damage_arrow.b05e176717c7114cc05a.png"
  },
  60225: (II, LI, eI) => {
    II.exports = eI.p + "static/media/instant_damage_potion.5139be36850dda61d6b5.png"
  },
  60228: (II, LI, eI) => {
    II.exports = eI.p + "static/media/invisibility_arrow.9b71a0bb4b5656a9e4f7.png"
  },
  60235: (II, LI, eI) => {
    II.exports = eI.p + "static/media/invisibility_potion.c79f95ef7f995122a9f3.png"
  },
  60244: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_armour_2.386e9a7036c2188fdd31.png"
  },
  60250: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_axe.91d5e73a1c93518dfaf3.png"
  },
  60254: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_blade.281f3c6b0b57622ce78f.png"
  },
  60262: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_boomerang.498f3cf239cc6364c56e.png"
  },
  60270: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_boots.bcd7ddf296bf6c069456.png"
  },
  60276: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_bow.ebcf7bc0b5cbaab8334d.png"
  },
  60281: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_bow_charging_2.f7fce6d0d8a8760e76da.png"
  },
  60289: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_bow_charging_3.b19177f6d044c4b03706.png"
  },
  60296: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_bow_charging_4.4b03a08e0c6958f88522.png"
  },
  60302: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_chestplate.9bbd2c2850fe40d70664.png"
  },
  60311: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_club.aa5aaff10c7c7e83d7de.png"
  },
  60320: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_crossbow.676332ed0aed3a790f84.png"
  },
  60323: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_crossbow_charged.c3c73a209f7d0a852704.png"
  },
  60330: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_crossbow_charging_2.558062e33cea7abcad5c.png"
  },
  60337: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_crossbow_charging_3.609d546a2dc97e46def2.png"
  },
  60346: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_crossbow_charging_4.cc70edaa9fe657dd3909.png"
  },
  60348: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_dagger.ca42b04fd7721a17ae77.png"
  },
  60354: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_enchanting_table.e2191cf201485d25706e.png"
  },
  60358: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_fragment.c1099fa23fa34366fb3e.png"
  },
  60361: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_gauntlets.6fcd04c00a08f55f52cb.png"
  },
  60370: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_goofy_golem_spawn_orb.10a73378b5dd56343342.png"
  },
  60375: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_goofy_golem_spawner_block_icon.1b0761ce1c0c1a826b51.png"
  },
  60383: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_grit.06d496910837cddf3b58.png"
  },
  60387: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_guard.eecc85c91fbd40b4f0ba.png"
  },
  60389: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_guardian_spawn_orb.6312b84b2b1d9a200b19.png"
  },
  60394: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_guardian_spawner_block_icon.54dd0e0c9aab910158d3.png"
  },
  60396: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_hammer.4ee405b0933086fa0657.png"
  },
  60400: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_handle.5f7bffaa2f1524b45137.png"
  },
  60403: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_helmet.d20b095304597a0621cd.png"
  },
  60405: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_hoe.f1865d7925eebc921cb0.png"
  },
  60410: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_ingot.630b7daba5648316bb0d.png"
  },
  60413: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_key.dde9847834df32736175.png"
  },
  60416: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_ladder.12d2cc588d8fadd15e49.png"
  },
  60421: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_leggings.2f0a90de5590970169e4.png"
  },
  60425: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_mace.2f2570baa5917de542d4.png"
  },
  60434: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_pickaxe.6d5a1c814208e26e926e.png"
  },
  60437: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_plate.51baaebb9b07e77f8410.png"
  },
  60443: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_shovel.7e0c723ceff900b4b0e4.png"
  },
  60449: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_spear.25e9bad65f997ca14f26.png"
  },
  60452: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_sword.41d755e470a1b0648b41.png"
  },
  60460: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_trapdoor.72dc4bd162dd8ec15509.png"
  },
  60469: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_trophy.685c637c5aa2764e11d5.png"
  },
  60474: (II, LI, eI) => {
    II.exports = eI.p + "static/media/iron_whip.a0e726851881718239d1.png"
  },
  60479: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jet_armour_2.58cb19e1cb5a89a9077b.png"
  },
  60482: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jetpack.156c22b6c5f7d1c63904.png"
  },
  60490: (II, LI, eI) => {
    II.exports = eI.p + "static/media/job_application.3f8a5ff40e11d633909d.png"
  },
  60495: (II, LI, eI) => {
    II.exports = eI.p + "static/media/john_beef.a15cea2e74b93228302f.png"
  },
  60499: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jump_arrow.0ec7515251d7e1be23a9.png"
  },
  60505: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jump_pad.02a22bc934db5c074d03.png"
  },
  60512: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jump_pad_strong.cfd302db48451003dbb5.png"
  },
  60518: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jump_pad_super.390eb7fa67a132a25f90.png"
  },
  60522: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jump_pad_weak.c5b9f8e81baaf0f74820.png"
  },
  60527: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jump_potion.70a540c780a2c3632a26.png"
  },
  60535: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_door.8eb6ccf53f9e63648785.png"
  },
  60541: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_fence.090916fe628e9113cade.png"
  },
  60550: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_fence_gate.2aa8ff4ebc49f1f6cd1f.png"
  },
  60557: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_item_pedestal.743f105046f57a93fd4b.png"
  },
  60561: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_rod.0b97a88bc65d1d003984.png"
  },
  60564: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_sapling.c7586f4d446df0918462.png"
  },
  60567: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_spinefish.ba80e3fe61ba65b2de99.png"
  },
  60575: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_tall_grass_bottom.e1f103c983be99d8673f.png"
  },
  60581: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_tall_grass_top.73290a2f6ccf0a351750.png"
  },
  60589: (II, LI, eI) => {
    II.exports = eI.p + "static/media/jungle_trapdoor.b36634024a418df731ee.png"
  },
  60597: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_amethite_armour_2.799a712ea0a146b91bdc.png"
  },
  60601: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_amethite_boots.53e329b03805e7537212.png"
  },
  60609: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_amethite_chestplate.9b9a9e786af0c1e93c75.png"
  },
  60611: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_amethite_gauntlets.1eb3f699abebe4da4f5d.png"
  },
  60615: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_amethite_helmet.4bc0034ce1c66994ef87.png"
  },
  60624: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_amethite_leggings.94fc1c2db86c45071b8c.png"
  },
  60627: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_diamond_armour_2.38c4e747375712926ee9.png"
  },
  60634: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_diamond_boots.794fc1b172dfc8b298a6.png"
  },
  60640: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_diamond_chestplate.849bdecc73b143016f39.png"
  },
  60642: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_diamond_gauntlets.5be6b93bf41f5f55e54f.png"
  },
  60647: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_diamond_helmet.c8f839f4ed8a52a3febc.png"
  },
  60652: (II, LI, eI) => {
    II.exports = eI.p + "static/media/kingly_diamond_leggings.7b8506ded79fda69dc64.png"
  },
  60657: (II, LI, eI) => {
    II.exports = eI.p + "static/media/knight_heart.8164f3912d464c340968.png"
  },
  60663: (II, LI, eI) => {
    II.exports = eI.p + "static/media/knight_sword.4fd4bad52de067c60324.png"
  },
  60670: (II, LI, eI) => {
    II.exports = eI.p + "static/media/knockback_arrow.4dd746ea60e152f8eb0f.png"
  },
  60676: (II, LI, eI) => {
    II.exports = eI.p + "static/media/knockback_potion.3e7024c2c0459f824c65.png"
  },
  60678: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_aspen.5dfe80eb3f210716f54a.png"
  },
  60685: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_cedar.205a2dbc31ca9736d612.png"
  },
  60689: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_cherry.11edd5731559faf214f2.png"
  },
  60697: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_jungle.89783a0d1d64f75825e3.png"
  },
  60702: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_mango.dbd11028af6c332d0204.png"
  },
  60708: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_maple.d09779afc3f29eea1689.png"
  },
  60717: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_palm.08119819af5787aad08d.png"
  },
  60724: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_pear.29344c0cfba12cefe63e.png"
  },
  60733: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_pine.10627c0e2201b3a6bf44.png"
  },
  60737: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_plum.49e32d0ac8d378d55cfb.png"
  },
  60745: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ladder_spectral.c007d573ac06831b054d.png"
  },
  60751: (II, LI, eI) => {
    II.exports = eI.p + "static/media/landing_pad.5810368314003d0e9257.png"
  },
  60753: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lantern.8638af99ad9f04c64756.png"
  },
  60761: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lava_bucket.7a5605f75811656fded1.png"
  },
  60765: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lavaflow_trout.b6fbfee56293f9a7c255.png"
  },
  60768: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lavawake_slopefish.feb01482bf39280aba0f.png"
  },
  60773: (II, LI, eI) => {
    II.exports = eI.p + "static/media/leaf_bed.14bfa7704ef32de533fd.png"
  },
  60780: (II, LI, eI) => {
    II.exports = eI.p + "static/media/leather.ed898817ca00919b6769.png"
  },
  60782: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lettuce.07a335ceaa07f9954549.png"
  },
  60789: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lettuce_plant_stage0.8909e0dc09b2a9b48ec5.png"
  },
  60797: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lettuce_plant_stage1.4d9fb770d2e35c533a5a.png"
  },
  60800: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lettuce_plant_stage2.31f7c8bd95f1757e5b16.png"
  },
  60806: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_balloon.9f13be37f081168e3136.png"
  },
  60811: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_bed.f65f12155417736e6856.png"
  },
  60819: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_car.43b65e81792eb9f552b8.png"
  },
  60826: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_directional_arrow.682edd663f85ef50eacc.png"
  },
  60835: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_heavy_paintball_gun.877ff361e8cd84efc9a7.png"
  },
  60840: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_kart.e04e3e7c5b5c85b5c712.png"
  },
  60845: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_paint_bow.c18086e08ee3579cddb5.png"
  },
  60850: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_paint_bow_charging_2.de1540c6f0bb73f1d712.png"
  },
  60855: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_paint_bow_charging_3.9ef06f0ad2f89b7df3d0.png"
  },
  60859: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_paint_bow_charging_4.0e538b1e6be17484f5e2.png"
  },
  60868: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_paintball.793ccbdd04b1c17b5dbf.png"
  },
  60875: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_paintball_gun.de5fa1443ac5556fbc9c.png"
  },
  60884: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_popup_tower.80c81f17d01c0ecd2b4d.png"
  },
  60889: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_blue_strongbed.dc232314b4c8cbbb9bfd.png"
  },
  60892: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_balloon.b05c29348af869601dba.png"
  },
  60900: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_bed.98b2ce9f61c6324dbd94.png"
  },
  60905: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_heavy_paintball_gun.7928b581fd5bd077cf2c.png"
  },
  60914: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_kart.c49009ae6f5305d7a317.png"
  },
  60918: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_paint_bow.9de97576367f9d4635b9.png"
  },
  60924: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_paint_bow_charging_2.bf279fe9191db3af8455.png"
  },
  60929: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_paint_bow_charging_3.f931ec2cc443178078d9.png"
  },
  60934: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_paint_bow_charging_4.c83196f13bb521b47fea.png"
  },
  60939: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_paintball.3617ab8223b6d056b98d.png"
  },
  60946: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_paintball_gun.bdd954043e9f864ec613.png"
  },
  60950: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_popup_tower.741c0cfd983aa0bba037.png"
  },
  60955: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_gray_strongbed.d466a9a8d62b5129366f.png"
  },
  60961: (II, LI, eI) => {
    II.exports = eI.p + "static/media/light_grey_directional_arrow.734c712203f99a9f7e5b.png"
  },
  60970: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lily_of_the_valley.5252d9ae741dc8dc75a3.png"
  },
  60975: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lily_pad.d0d36bdfe34d3284626b.png"
  },
  60978: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_balloon.c6f4edbc2ee82530095f.png"
  },
  60982: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_bed.5aa88b18a9372d675ff0.png"
  },
  60987: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_directional_arrow.0d0810868beda66629fe.png"
  },
  60994: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_heavy_paintball_gun.80e5208b5f6628bb91a4.png"
  },
  60998: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_kart.90fdae630d0f23a1b16b.png"
  },
  61e3: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_paint_bow.4576131f28a4d525d53f.png"
  },
  61004: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_paint_bow_charging_2.032923356de0eebddcbd.png"
  },
  61008: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_paint_bow_charging_3.b2e531c02fc61af67fc3.png"
  },
  61016: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_paint_bow_charging_4.cea81c6a599e4fc8df0b.png"
  },
  61023: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_paintball.3a6ab0974b4319880ee9.png"
  },
  61028: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_paintball_gun.40df22df9d1f6dc977c1.png"
  },
  61033: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_popup_tower.c18858c639abab727a27.png"
  },
  61035: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lime_strongbed.f0372d1fdf01ebd2f4ae.png"
  },
  61044: (II, LI, eI) => {
    II.exports = eI.p + "static/media/logic_board.d48ec2c1e152aee59ddd.png"
  },
  61052: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lucky_armour_upgrade.068700f127a44f55e84e.png"
  },
  61055: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lucky_bomb.2f9d17437a1fdfc6fd73.png"
  },
  61058: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lucky_clover.e3a612e7f48924937ea8.png"
  },
  61066: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lucky_rod.0df93e6188b469d82e79.png"
  },
  61072: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lucky_sword_upgrade.a698ce3c94898b05e6f7.png"
  },
  61079: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lucky_tools_upgrade.64164e25f13d3ee4ca80.png"
  },
  61087: (II, LI, eI) => {
    II.exports = eI.p + "static/media/lunite.9786c7374506d9d4fcef.png"
  },
  61093: (II, LI, eI) => {
    II.exports = eI.p + "static/media/machine_hull.1a0c615268519b6a913c.png"
  },
  61097: (II, LI, eI) => {
    II.exports = eI.p + "static/media/machine_parts.b4ffa197bdf88277ab73.png"
  },
  61101: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_balloon.ce91517e9f2739cf6bd9.png"
  },
  61107: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_bed.c79b2441b65b30bea1d6.png"
  },
  61111: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_directional_arrow.0226f9a507afbb9091fb.png"
  },
  61118: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_heavy_paintball_gun.0918a09e06bb4f538605.png"
  },
  61120: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_kart.826e42e6f42abe05d9a9.png"
  },
  61128: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_paint_bow.46c859154656f35f975f.png"
  },
  61131: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_paint_bow_charging_2.f990de9b954a94ca135f.png"
  },
  61137: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_paint_bow_charging_3.8b7056f03b553efe2a7c.png"
  },
  61144: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_paint_bow_charging_4.2df6757593ace57b535e.png"
  },
  61150: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_paintball.920bd5e79d203206d8c9.png"
  },
  61159: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_paintball_gun.22e7c870ee78ca60786d.png"
  },
  61167: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_popup_tower.258716c673511b064c6d.png"
  },
  61175: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magenta_strongbed.b56357f6c6b09ff30deb.png"
  },
  61179: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magma_golem_spawn_orb.d0f596bb822673d2909d.png"
  },
  61183: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magma_golem_spawner_block_icon.bac7b48ecaaeb6712dc5.png"
  },
  61188: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magma_sardinella.0a271978131ea23f7bc6.png"
  },
  61191: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magma_trout.265c8e3519a82dd6b17d.png"
  },
  61193: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel.317a15e333bf9914f4a4.png"
  },
  61195: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_armour_2.fa9d051c8858b31ee516.png"
  },
  61204: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_axe.2c72da9788561ae992c5.png"
  },
  61206: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_blade.19dc3d18f342d22f4fa7.png"
  },
  61208: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_boomerang.6ab199a0351704f6d8f2.png"
  },
  61216: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_boots.435e6e3d721c1f7e28e0.png"
  },
  61224: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_bow.26305bf21bcbdff4dda8.png"
  },
  61227: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_bow_charging_2.ce2bc50ff519e3397e17.png"
  },
  61232: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_bow_charging_3.c99513acc9e0dc1d15ea.png"
  },
  61237: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_bow_charging_4.dbac1f42f01f48ebcd9f.png"
  },
  61244: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_chestplate.bef4ffb6fd34c5d86a7a.png"
  },
  61252: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_club.13957d615370f98ce4f7.png"
  },
  61259: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_crossbow.52fbe06b5bbf1d3cdd8f.png"
  },
  61266: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_crossbow_charged.c008b9c4ba8d2605b85c.png"
  },
  61270: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_crossbow_charging_2.db0fb6ac91992ffbb08b.png"
  },
  61277: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_crossbow_charging_3.6d53748fe43048a41ecc.png"
  },
  61281: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_crossbow_charging_4.c58d502709596729af7b.png"
  },
  61286: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_dagger.40a3ce58a1a8baec5262.png"
  },
  61293: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_fragment.8085df3ed967ce6c8041.png"
  },
  61302: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_gauntlets.95b2a9e3b573688efa09.png"
  },
  61305: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_guard.841609ffb45cfd8de0dc.png"
  },
  61309: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_handle.84050f0dbc310d21620d.png"
  },
  61313: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_helmet.adffd7a0ce7a1add8b2e.png"
  },
  61321: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_hoe.370f274cc5e0a986d087.png"
  },
  61328: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_leggings.546f08e81088cd7b42fb.png"
  },
  61332: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_mace.08184454186de4b99ab4.png"
  },
  61341: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_pickaxe.cdabc2bc751df15eff9f.png"
  },
  61346: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_shovel.2adfa734696c6862ed1a.png"
  },
  61349: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_spear.2cb480f9328c7a3b1621.png"
  },
  61356: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_sword.edcf29994b3526c7f713.png"
  },
  61361: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmasteel_whip.c2f8db8e74da36be3882.png"
  },
  61364: (II, LI, eI) => {
    II.exports = eI.p + "static/media/magmaward_fuel.d3d133d7babf70fdbe3d.png"
  },
  61367: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mangler_catfish.07311abadc6ad6f7b579.png"
  },
  61369: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mango.3cee1dbc3b6263832f66.png"
  },
  61377: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mango_door.9cc36d2b23a708d058c4.png"
  },
  61381: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mango_fence.73c0b324251e1aa8a1cc.png"
  },
  61385: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mango_fence_gate.557aa1c1839617ccd592.png"
  },
  61391: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mango_item_pedestal.3e3861ef96db2bcaf1f2.png"
  },
  61395: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mango_sapling.a836ce41bd0641a70a34.png"
  },
  61397: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mango_trapdoor.79d65be7c4cd0fa0dd50.png"
  },
  61405: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mangrove_herring.c5b7717317ef37c2598b.png"
  },
  61410: (II, LI, eI) => {
    II.exports = eI.p + "static/media/maple_door.9bf53afd57178f4f3508.png"
  },
  61418: (II, LI, eI) => {
    II.exports = eI.p + "static/media/maple_fence.439e7c2ab5f08a88ab03.png"
  },
  61427: (II, LI, eI) => {
    II.exports = eI.p + "static/media/maple_fence_gate.542d0978befc20075121.png"
  },
  61433: (II, LI, eI) => {
    II.exports = eI.p + "static/media/maple_planks_bridge.37bff8ffdbc437bdb26d.png"
  },
  61439: (II, LI, eI) => {
    II.exports = eI.p + "static/media/maple_sapling.a458078d59cdff34be51.png"
  },
  61446: (II, LI, eI) => {
    II.exports = eI.p + "static/media/maple_trapdoor.7574633dcfd9d0918925.png"
  },
  61448: (II, LI, eI) => {
    II.exports = eI.p + "static/media/marbled_moray_cod.fe26a4263661883fa2c0.png"
  },
  61451: (II, LI, eI) => {
    II.exports = eI.p + "static/media/master_rod.2c98abc19ee54cd885bb.png"
  },
  61454: (II, LI, eI) => {
    II.exports = eI.p + "static/media/meaty_bone.17e91c9c2074b2388482.png"
  },
  61457: (II, LI, eI) => {
    II.exports = eI.p + "static/media/medkit.7ca0708ea06db0f7e272.png"
  },
  61466: (II, LI, eI) => {
    II.exports = eI.p + "static/media/melon_seeds.51629833033112778929.png"
  },
  61468: (II, LI, eI) => {
    II.exports = eI.p + "static/media/melon_slice.c2d096876e380e6ce746.png"
  },
  61471: (II, LI, eI) => {
    II.exports = eI.p + "static/media/merger_pipe.b9c3b5f866fbeaa370e5.png"
  },
  61475: (II, LI, eI) => {
    II.exports = eI.p + "static/media/messy_stone_bridge.aa0661a3021594ac2230.png"
  },
  61481: (II, LI, eI) => {
    II.exports = eI.p + "static/media/military_armour_2.0ef8f81725cd34acccca.png"
  },
  61484: (II, LI, eI) => {
    II.exports = eI.p + "static/media/military_boots.0ed34c9c6f1c9623bf7f.png"
  },
  61490: (II, LI, eI) => {
    II.exports = eI.p + "static/media/military_chestplate.602f984125d90397defa.png"
  },
  61494: (II, LI, eI) => {
    II.exports = eI.p + "static/media/military_gauntlets.95080aa86c803ea1172e.png"
  },
  61497: (II, LI, eI) => {
    II.exports = eI.p + "static/media/military_helmet.b49163199cb684b64b55.png"
  },
  61500: (II, LI, eI) => {
    II.exports = eI.p + "static/media/military_leggings.5bdb6cc77c3ce8a9dc6c.png"
  },
  61505: (II, LI, eI) => {
    II.exports = eI.p + "static/media/milk_arrow.8a1cc030ef9e6956af6d.png"
  },
  61509: (II, LI, eI) => {
    II.exports = eI.p + "static/media/milk_potion.2772e3a429a914c1ecfa.png"
  },
  61517: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_grenade.77eb7a023d82672e747f.png"
  },
  61520: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_helmet.a9dd1e2469c4778d40d2.png"
  },
  61527: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_yield_arrow.f13c464d78428ad7ef9d.png"
  },
  61535: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mining_yield_potion.a4c6e247c0efbfd54517.png"
  },
  61541: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mireback_carp.d286cf77cbdc02b128ff.png"
  },
  61545: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mob_cage.d89e6c03044e1699536a.png"
  },
  61547: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mob_cage_filled.851b53905f2fad9c7568.png"
  },
  61550: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mob_capsule.0e43f0c427ae21b04a45.png"
  },
  61556: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mob_capsule_filled.a86991bd71a4d0b50cc8.png"
  },
  61561: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mob_catcher.8755eff46c366e066aa2.png"
  },
  61566: (II, LI, eI) => {
    II.exports = eI.p + "static/media/molten_cog.e8d1818a1d5971857b23.png"
  },
  61568: (II, LI, eI) => {
    II.exports = eI.p + "static/media/molten_lotella_cod.6545717570a3cf7529c5.png"
  },
  61576: (II, LI, eI) => {
    II.exports = eI.p + "static/media/molten_magma_rod.110843ea867f6d50e9a4.png"
  },
  61584: (II, LI, eI) => {
    II.exports = eI.p + "static/media/monster_truck.3b2d34711b676d4af8f7.png"
  },
  61586: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonfish.09e71b06433f9c93b10e.png"
  },
  61590: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonlit_boomerang_fish.793e53e9186e336b4d1d.png"
  },
  61593: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone.53034e43ee1bdd5e6646.png"
  },
  61596: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_axe.c940eea3190bb3e135ef.png"
  },
  61601: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_blade.0ca9c14de61728a64add.png"
  },
  61608: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_boomerang.7b940f9577a824893a4a.png"
  },
  61612: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_club.e13ccc5c3fb04d9054a7.png"
  },
  61617: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_dagger.384327d0f5840d91a4b0.png"
  },
  61620: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_dust.1bb5e91ff17e296a9c87.png"
  },
  61628: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_fragment.98b9a171d520ab3f88ab.png"
  },
  61630: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_goofy_golem_spawn_orb.3f2b872552467a445e83.png"
  },
  61635: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_goofy_golem_spawner_block_icon.d06f4a30ed26ef3ec6d7.png"
  },
  61639: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_guard.894395d1a99464e27211.png"
  },
  61646: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_guardian_spawn_orb.0904d5ba999e783a528c.png"
  },
  61654: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_guardian_spawner_block_icon.43ee3c73c6473be6cf8d.png"
  },
  61661: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_handle.9819b8a9d727356bd8b1.png"
  },
  61667: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_mace.7cfd7bc7eba616c84b50.png"
  },
  61669: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_orb.7d625ad288e4092b5e21.png"
  },
  61677: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_pickaxe.15d466da78db2f58a668.png"
  },
  61680: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_pupfish.ef24f3a92c2a09e85d20.png"
  },
  61689: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_remote.226d30203895b8c14dd1.png"
  },
  61694: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_remote_explosive.07b532b0faca595bed52.png"
  },
  61697: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_spear.9f325cdcb51486a4d224.png"
  },
  61700: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_sword.15f4fc0e1a31f82d45b9.png"
  },
  61705: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_trophy.7bd12258d830ecc4d28f.png"
  },
  61708: (II, LI, eI) => {
    II.exports = eI.p + "static/media/moonstone_whip.ae0392d883fed5af7502.png"
  },
  61716: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mossback_arapaima.98ee59345075f34df56b.png"
  },
  61718: (II, LI, eI) => {
    II.exports = eI.p + "static/media/motor.7ae0b21856024d2d713f.png"
  },
  61725: (II, LI, eI) => {
    II.exports = eI.p + "static/media/motorcycle.4d17e12676bf8e91b20a.png"
  },
  61727: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mudbelly_tilapia.0922bff9026e0a989ea3.png"
  },
  61735: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mudline_perch.2f8c097dadfa53c786db.png"
  },
  61743: (II, LI, eI) => {
    II.exports = eI.p + "static/media/murk_stingray.857814a6de63742f305d.png"
  },
  61749: (II, LI, eI) => {
    II.exports = eI.p + "static/media/murkborne_ray.d9b1566742c5af0a867f.png"
  },
  61753: (II, LI, eI) => {
    II.exports = eI.p + "static/media/muscle_car.ac65a393c8ed01ac6a2f.png"
  },
  61758: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mushroom_soup.5aeee1e2a1f607343f77.png"
  },
  61762: (II, LI, eI) => {
    II.exports = eI.p + "static/media/mythic_rod.675af9b28b9b0e3f0e79.png"
  },
  61771: (II, LI, eI) => {
    II.exports = eI.p + "static/media/name_tag.122967d8e95cca77ca89.png"
  },
  61780: (II, LI, eI) => {
    II.exports = eI.p + "static/media/needlefish.5c66b23a5782e3625911.png"
  },
  61782: (II, LI, eI) => {
    II.exports = eI.p + "static/media/net.d475635049459ae3f79f.png"
  },
  61786: (II, LI, eI) => {
    II.exports = eI.p + "static/media/netherite_hoe.60f0121a3f8f045ce76d.png"
  },
  61788: (II, LI, eI) => {
    II.exports = eI.p + "static/media/night_vision_soup.0854474fa4ffd52e5274.png"
  },
  61794: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nomai_moray.9d5cf729df945d003b17.png"
  },
  61800: (II, LI, eI) => {
    II.exports = eI.p + "static/media/northern_wolffish.7436105ed52af7a25335.png"
  },
  61806: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard.ef4c76d6b8cc4e7c0d3a.png"
  },
  61815: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing.562a8fe6a034a1a63fcb.png"
  },
  61819: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_bottom.10da96bd20e85d7ee15f.png"
  },
  61828: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_bottom_left.df09343429ce0e0f6f42.png"
  },
  61831: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_bottom_right.df09343429ce0e0f6f42.png"
  },
  61840: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_left.7d0d03805de895cdb3da.png"
  },
  61847: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_leg.c58f733f9d0a56bd4c3e.png"
  },
  61852: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_right.7d0d03805de895cdb3da.png"
  },
  61856: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_top.940ddbdcc38372806e31.png"
  },
  61863: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_top_left.06bbf922e40737b837a4.png"
  },
  61869: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_standing_top_right.06bbf922e40737b837a4.png"
  },
  61873: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall.562a8fe6a034a1a63fcb.png"
  },
  61881: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_bottom.10da96bd20e85d7ee15f.png"
  },
  61885: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_bottom_left.df09343429ce0e0f6f42.png"
  },
  61893: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_bottom_right.df09343429ce0e0f6f42.png"
  },
  61899: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_left.7d0d03805de895cdb3da.png"
  },
  61907: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_right.7d0d03805de895cdb3da.png"
  },
  61916: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_top.940ddbdcc38372806e31.png"
  },
  61923: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_top_left.06bbf922e40737b837a4.png"
  },
  61931: (II, LI, eI) => {
    II.exports = eI.p + "static/media/noticeboard_wall_top_right.06bbf922e40737b837a4.png"
  },
  61933: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_armour_2.95308fcd32a39abdc055.png"
  },
  61938: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_blade.d507da7d50dff321becc.png"
  },
  61942: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_boots.e5be5dbb705fe7bdd0da.png"
  },
  61947: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_chestplate.1bd896fbf4ec720f7db3.png"
  },
  61949: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_gauntlets.b00ab10809fa7b737c4e.png"
  },
  61952: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_helmet.ad04e169a2db5c28c1be.png"
  },
  61957: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_jet_armour_2.03c5ce5972d2562b9717.png"
  },
  61963: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_jetpack.9c0373b28831d1b5672f.png"
  },
  61967: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_leggings.43b820baaa823dbd20c0.png"
  },
  61970: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_matter.338519c1b6b62f1d2c7b.png"
  },
  61976: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_multitool.70a9dbd623ed2e671b41.png"
  },
  61979: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_trophy.49abcd0abffebf4f1cea.png"
  },
  61987: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_upgrade.ccc65b9340a3d124be67.png"
  },
  61993: (II, LI, eI) => {
    II.exports = eI.p + "static/media/nova_wrench.2e406257332cdf48e0da.png"
  },
  62002: (II, LI, eI) => {
    II.exports = eI.p + "static/media/oak_boat.239280fa7d4f9d416cc1.png"
  },
  62011: (II, LI, eI) => {
    II.exports = eI.p + "static/media/oarfish.c0fe1df093abd7884a3e.png"
  },
  62019: (II, LI, eI) => {
    II.exports = eI.p + "static/media/oats.f5f4f62233fdbc35e1ce.png"
  },
  62025: (II, LI, eI) => {
    II.exports = eI.p + "static/media/obsidian_boat.1eaf502e4a8bd95edb7c.png"
  },
  62034: (II, LI, eI) => {
    II.exports = eI.p + "static/media/obsidian_rod.587eb112eeefd452454c.png"
  },
  62043: (II, LI, eI) => {
    II.exports = eI.p + "static/media/off_roader.f340569ecc42485d86b9.png"
  },
  62051: (II, LI, eI) => {
    II.exports = eI.p + "static/media/omelette.7a1343ef487642cf0d44.png"
  },
  62056: (II, LI, eI) => {
    II.exports = eI.p + "static/media/onion.623ce9f5a7d0a9d1c501.png"
  },
  62064: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_balloon.fc11812ae0a7d7e19dc9.png"
  },
  62066: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_bed.db8f0660212364cf27ba.png"
  },
  62074: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_directional_arrow.152d06a7d863ef407deb.png"
  },
  62077: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_heavy_paintball_gun.161e9e423e70b2bad5d4.png"
  },
  62080: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_kart.fbf82acd81be7b80179b.png"
  },
  62089: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_paint_bow.4a297eece9b95cc641e1.png"
  },
  62095: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_paint_bow_charging_2.8c75e65a7b210c00c2e2.png"
  },
  62102: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_paint_bow_charging_3.96402d9798c0d9efe0f6.png"
  },
  62107: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_paint_bow_charging_4.47eaa50c1ba66ac1bcee.png"
  },
  62114: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_paintball.138fa23d300b63604b6b.png"
  },
  62123: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_paintball_gun.ccc5b4c1485d17250f93.png"
  },
  62130: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_popup_tower.fb9873a5070a58f68975.png"
  },
  62138: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_strongbed.9a6f106303cb17a9af3a.png"
  },
  62147: (II, LI, eI) => {
    II.exports = eI.p + "static/media/orange_tulip.e718114316934958b914.png"
  },
  62155: (II, LI, eI) => {
    II.exports = eI.p + "static/media/ore_lens.ad50f62f3d772160c543.png"
  },
  62158: (II, LI, eI) => {
    II.exports = eI.p + "static/media/oxeye_daisy.ad1246a1daa7482659c3.png"
  },
  62166: (II, LI, eI) => {
    II.exports = eI.p + "static/media/paleice_rockcod.61db920b4fbe6caf9a64.png"
  },
  62174: (II, LI, eI) => {
    II.exports = eI.p + "static/media/palm_door.69f2cfc9e030e1d5dfb5.png"
  },
  62181: (II, LI, eI) => {
    II.exports = eI.p + "static/media/palm_fence.cb911e3dd33ed847de86.png"
  },
  62190: (II, LI, eI) => {
    II.exports = eI.p + "static/media/palm_fence_gate.27c561e2beaf0a3c89d4.png"
  },
  62198: (II, LI, eI) => {
    II.exports = eI.p + "static/media/palm_item_pedestal.41521f4421eb2bc28092.png"
  },
  62205: (II, LI, eI) => {
    II.exports = eI.p + "static/media/palm_sapling.c7e56e9bb507d43b16b1.png"
  },
  62207: (II, LI, eI) => {
    II.exports = eI.p + "static/media/palm_trapdoor.5d44053227da3c895981.png"
  },
  62213: (II, LI, eI) => {
    II.exports = eI.p + "static/media/parsnip_plant_stage0.3886f29c84ee49ee9c2d.png"
  },
  62221: (II, LI, eI) => {
    II.exports = eI.p + "static/media/parsnip_plant_stage1.9acc86279b7fdb9e99ac.png"
  },
  62230: (II, LI, eI) => {
    II.exports = eI.p + "static/media/parsnip_plant_stage2.b4375bdff91b92cc522e.png"
  },
  62235: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_black_pane.7b5fa56213d63bf4ad7a.png"
  },
  62238: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_blue_pane.c779f3a0c76e09a1d63c.png"
  },
  62246: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_brown_pane.de0d7ac49d792e283cbd.png"
  },
  62248: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_cyan_pane.9753e282a7fb525f34c6.png"
  },
  62254: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_gray_pane.8bebfa55657c3874e395.png"
  },
  62257: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_green_pane.3b12661ef5aa552e05e4.png"
  },
  62260: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_light_blue_pane.e9652fada62338b1b33e.png"
  },
  62269: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_light_gray_pane.a6046df189fccf5b3aec.png"
  },
  62271: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_lime_pane.32ca8eae99e9a7fe0fb7.png"
  },
  62276: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_magenta_pane.48ca0f5d23d7441914f6.png"
  },
  62283: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_orange_pane.41a428463263a4273925.png"
  },
  62288: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_pink_pane.05be2879d99039dcf8ec.png"
  },
  62297: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_purple_pane.fc2c6f556e42c22f5a37.png"
  },
  62301: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_red_pane.268a9d0fe223f012dab0.png"
  },
  62309: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_white_pane.1adcca6a1c64218f603c.png"
  },
  62311: (II, LI, eI) => {
    II.exports = eI.p + "static/media/patterned_glass_yellow_pane.ca74673211dbae83abcd.png"
  },
  62316: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pear.67351d7685fb2b75f046.png"
  },
  62322: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pear_door.00b00826ddb87555e75d.png"
  },
  62330: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pear_fence.57d245e574381faa477f.png"
  },
  62336: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pear_fence_gate.b401ee0c1f7221e1da29.png"
  },
  62344: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pear_item_pedestal.091b4192b5d1152688f1.png"
  },
  62351: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pear_sapling.bb7f9fe03cbd3a03c351.png"
  },
  62358: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pear_trapdoor.014ed69c3f7390648bb3.png"
  },
  62367: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pearlescent_moonfish.125f28e1174b9b52042e.png"
  },
  62369: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pebble.48bd7148b88b8329ac9b.png"
  },
  62374: (II, LI, eI) => {
    II.exports = eI.p + "static/media/permafrost_halibut.c0ba5891a65dd3ce5b29.png"
  },
  62376: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pig_painting.a2540f2d06cfd59e4358.png"
  },
  62378: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pig_spawn_orb.c8abf4f3de4ad38a58ed.png"
  },
  62383: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pig_spawner_block_icon.561f84c2d0c646925025.png"
  },
  62388: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_door.8af6576b8d5101084776.png"
  },
  62396: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_fence.4410a5caf400feba4b42.png"
  },
  62403: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_fence_gate.b879351a630c059754b5.png"
  },
  62408: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_fern.9246ba38000c33971c01.png"
  },
  62414: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_grass.9339a2186b62aeb03004.png"
  },
  62420: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_item_pedestal.bab2be7439b72017b940.png"
  },
  62428: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_sapling.e81e6472ff1caec8e047.png"
  },
  62435: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pine_trapdoor.29ed7cdf1e177046bf01.png"
  },
  62443: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_balloon.25aa219678dc47403522.png"
  },
  62448: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_bed.de3d4b127a9c02e0c96e.png"
  },
  62450: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_directional_arrow.e69ebd259b262a31ebdd.png"
  },
  62454: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_heavy_paintball_gun.def6712ae98a6e60e686.png"
  },
  62459: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_kart.4cfc48c51491cdd31b74.png"
  },
  62462: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_paint_bow.f396cfe6743d31fe2927.png"
  },
  62468: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_paint_bow_charging_2.67f53c4a028fcab475e1.png"
  },
  62477: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_paint_bow_charging_3.ffd8a430997e2f0acf81.png"
  },
  62479: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_paint_bow_charging_4.188035862031d6abc9ee.png"
  },
  62487: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_paintball.55870b5ed2e1d6b1c0b2.png"
  },
  62490: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_paintball_gun.dd705aa4b029885f8653.png"
  },
  62493: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_popup_tower.65f6d28c38ce05d18171.png"
  },
  62499: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_strongbed.304aeb693f29dcf93dc6.png"
  },
  62502: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pink_tulip.f6463eb4309d4df8c87c.png"
  },
  62505: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pipe.1e45178e4070e1014ae0.png"
  },
  62510: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pithead.9a958116c62347adb345.png"
  },
  62513: (II, LI, eI) => {
    II.exports = eI.p + "static/media/placeholder.fc4ffe2bcb99a26e6461.png"
  },
  62522: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plum.49b0918d08837eb1c8d1.png"
  },
  62525: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plum_door.77d579f30c46300f1397.png"
  },
  62534: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plum_fence.4c1a9525878183e80bd9.png"
  },
  62543: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plum_fence_gate.cd8f798fa4064445ff6d.png"
  },
  62545: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plum_item_pedestal.1cb5e3a9cb21b0d5374e.png"
  },
  62548: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plum_sapling.74d8cd91e65bb5d1ed70.png"
  },
  62553: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plum_trapdoor.df2226f024c1cf4d20a9.png"
  },
  62560: (II, LI, eI) => {
    II.exports = eI.p + "static/media/plutonium_pellet.9a5208bece3a4f0ea452.png"
  },
  62568: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pocket_terminal.a909e4fbb2cf52078f34.png"
  },
  62571: (II, LI, eI) => {
    II.exports = eI.p + "static/media/poison.590465b6aed70dea091b.png"
  },
  62574: (II, LI, eI) => {
    II.exports = eI.p + "static/media/poison_arrow.b7e2d87836c44460a1b9.png"
  },
  62582: (II, LI, eI) => {
    II.exports = eI.p + "static/media/polarflash_electron.5e602f007ba346349107.png"
  },
  62586: (II, LI, eI) => {
    II.exports = eI.p + "static/media/police_car.ff78a8ee0f01add15c06.png"
  },
  62593: (II, LI, eI) => {
    II.exports = eI.p + "static/media/poop.42538b1fa350d78e6843.png"
  },
  62595: (II, LI, eI) => {
    II.exports = eI.p + "static/media/poppy.30e041818d6d868c6eb9.png"
  },
  62597: (II, LI, eI) => {
    II.exports = eI.p + "static/media/porridge.16cd43f2d423d3d53b18.png"
  },
  62602: (II, LI, eI) => {
    II.exports = eI.p + "static/media/potato_plant_stage0.2788be967438450ff282.png"
  },
  62609: (II, LI, eI) => {
    II.exports = eI.p + "static/media/potato_plant_stage1.55123fd2e713e229625f.png"
  },
  62611: (II, LI, eI) => {
    II.exports = eI.p + "static/media/potato_plant_stage2.c2f1df6b4551ab514e5f.png"
  },
  62614: (II, LI, eI) => {
    II.exports = eI.p + "static/media/potato_seeds.14a5d53378955824aff8.png"
  },
  62619: (II, LI, eI) => {
    II.exports = eI.p + "static/media/potion.859cb589bf0cd9460b27.png"
  },
  62621: (II, LI, eI) => {
    II.exports = eI.p + "static/media/potion_table.c8292102dcaf609bd86a.png"
  },
  62627: (II, LI, eI) => {
    II.exports = eI.p + "static/media/power_coupler.d814466f0553a5b97c73.png"
  },
  62629: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pull_charm.9aeea4c0fc4a8b377ebd.png"
  },
  62638: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pumpkin_pie.ef2e27d7aaec9ae0873d.png"
  },
  62641: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pumpkin_seeds.1b18683b84fc9908aa7b.png"
  },
  62647: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_balloon.a27969598a466d131a73.png"
  },
  62656: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_bed.d2baf8c9c0c641859f9b.png"
  },
  62660: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_directional_arrow.67152b342bc83accafd1.png"
  },
  62665: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_heavy_paintball_gun.6d014958c16758ff9be0.png"
  },
  62670: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_kart.cc7e821390717412defe.png"
  },
  62674: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_paint_bow.8b6e7f1ace495daa6641.png"
  },
  62678: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_paint_bow_charging_2.7d6a8f0c0aee6b5d0b8b.png"
  },
  62684: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_paint_bow_charging_3.0484f0cda38b6a497583.png"
  },
  62688: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_paint_bow_charging_4.3ceb76aa6dbbd9916406.png"
  },
  62694: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_paintball.5b5004337aa33e6ffad8.png"
  },
  62699: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_paintball_gun.3b4f7131f7bd48da454f.png"
  },
  62705: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_popup_tower.ef7e10bf29621d4372b9.png"
  },
  62713: (II, LI, eI) => {
    II.exports = eI.p + "static/media/purple_strongbed.2c7d392b4cc6c4d88b05.png"
  },
  62718: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pyroclast_eel.10cb62f9b95e3b50944c.png"
  },
  62721: (II, LI, eI) => {
    II.exports = eI.p + "static/media/pyroscale_grouper.60e8dfb028ebea29880a.png"
  },
  62723: (II, LI, eI) => {
    II.exports = eI.p + "static/media/radiant_spark.61ade2b8a7f271413397.png"
  },
  62726: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rainbow_guppy.83414c8d9abc73f2dfa0.png"
  },
  62734: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_beef.2365fe5a957fe6b1162e.png"
  },
  62742: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_copper.65f1be3cea04ce549330.png"
  },
  62750: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_gold.d36356c3f526b0a89d97.png"
  },
  62754: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_iron.5ed058fa5b57a7fdece8.png"
  },
  62763: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_mutton.4ec1eca0b702db1146b5.png"
  },
  62765: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_porkchop.4b9461ebcb01f412a82b.png"
  },
  62772: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_potato.c05f247486bd3ea3b5d8.png"
  },
  62774: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_uranium.c74de8f10aa416533895.png"
  },
  62779: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_venison.2b7acfc7976950eb0932.png"
  },
  62787: (II, LI, eI) => {
    II.exports = eI.p + "static/media/raw_voltite.0485db6ebc869c6453cd.png"
  },
  62796: (II, LI, eI) => {
    II.exports = eI.p + "static/media/reactor_blueprint.d9b6b2d96bfd4cd33a2b.png"
  },
  62804: (II, LI, eI) => {
    II.exports = eI.p + "static/media/recall_beacon.d3eac26d8532c77206e2.png"
  },
  62806: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_balloon.5f71a5dcf67a71302070.png"
  },
  62815: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_bed.dd086220dfe1243d53eb.png"
  },
  62818: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_cabbage.3057b8abf4a125d9b794.png"
  },
  62827: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_cabbage_stage0.be41914ec5488e190bb9.png"
  },
  62832: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_cabbage_stage1.8ce9374d81b2d97e0fdd.png"
  },
  62835: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_cabbage_stage2.caf6e59b98605c8b68d4.png"
  },
  62842: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_directional_arrow.504dfd4c76694953b387.png"
  },
  62850: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_heavy_paintball_gun.127639b9823c41d9cbb5.png"
  },
  62856: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_kart.b741395448221ae9f81d.png"
  },
  62858: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_mushroom.3f8d0b597caf1a064b78.png"
  },
  62863: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_paint_bow.5a9f839d8d6cb2730377.png"
  },
  62872: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_paint_bow_charging_2.a1a2a4e20e7fb584cbf5.png"
  },
  62877: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_paint_bow_charging_3.bae784cfde730a5c02a3.png"
  },
  62886: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_paint_bow_charging_4.c482a409d1294e6e8668.png"
  },
  62889: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_paintball.32461509920eaaa64495.png"
  },
  62894: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_paintball_gun.4a36176d8be969ea2487.png"
  },
  62900: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_popup_tower.f0274af4cc0494119a1c.png"
  },
  62902: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_present.a90c04b391d0c649a7cc.png"
  },
  62911: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_pyreside.74720a1f057e35a4ab3d.png"
  },
  62918: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_snapper.5a40c3d12f6434bd2177.png"
  },
  62924: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_strongbed.1018853d157017b0eb51.png"
  },
  62926: (II, LI, eI) => {
    II.exports = eI.p + "static/media/red_tulip.dc171a26716ddeb5724a.png"
  },
  62929: (II, LI, eI) => {
    II.exports = eI.p + "static/media/reedglass_minnow.84eb745343fedeb692f5.png"
  },
  62935: (II, LI, eI) => {
    II.exports = eI.p + "static/media/reef_sardine.cc44869a0ac9a77853ae.png"
  },
  62944: (II, LI, eI) => {
    II.exports = eI.p + "static/media/regen_arrow.deefed26444a6481b4eb.png"
  },
  62950: (II, LI, eI) => {
    II.exports = eI.p + "static/media/regen_potion.3a2ff886a4bef79017db.png"
  },
  62955: (II, LI, eI) => {
    II.exports = eI.p + "static/media/reinforced_ball.ed1af82829c3ef758985.png"
  },
  62958: (II, LI, eI) => {
    II.exports = eI.p + "static/media/reinforced_pebble.b4e8b79c221d3c201f6b.png"
  },
  62962: (II, LI, eI) => {
    II.exports = eI.p + "static/media/relay_coil.aa52f7926823d2076c8e.png"
  },
  62970: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rice.ab55aae9cf7f73bdb22e.png"
  },
  62979: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rice_seeds.096b587ed340d399b525.png"
  },
  62988: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rimesnouted_lancetfish.fbf4d5167e70fd058f2f.png"
  },
  62993: (II, LI, eI) => {
    II.exports = eI.p + "static/media/river_water_bucket.7c746b14e3666da526dd.png"
  },
  62996: (II, LI, eI) => {
    II.exports = eI.p + "static/media/roast_dinner.4324fef2708203f2ab0f.png"
  },
  63e3: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rocket.bb91415b269ccacdd317.png"
  },
  63008: (II, LI, eI) => {
    II.exports = eI.p + "static/media/root_flounder.14283c1f3d2a5718d02f.png"
  },
  63015: (II, LI, eI) => {
    II.exports = eI.p + "static/media/root_perch.5d140eae059a019efcb4.png"
  },
  63018: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rotslab_eel.f2ff7dfdf15085e60309.png"
  },
  63020: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rotten_brain.e808bf985c93f347827b.png"
  },
  63024: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rotten_flesh.8bab1d95d1e474f45943.png"
  },
  63026: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rpg.087386949f66b195ef8d.png"
  },
  63034: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite.c9b43f2bd4f391eca7ee.png"
  },
  63038: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_armour_2.00e28e3c7f4bb222647d.png"
  },
  63041: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_axe.6fd6079c538321d31efc.png"
  },
  63044: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_boomerang.b8016511f93eee323f8a.png"
  },
  63048: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_boots.edea544e483de4d53464.png"
  },
  63051: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_bow.72d07b9dd7593e68bf60.png"
  },
  63056: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_bow_charging_2.50a82b8e0dbcde08c0e3.png"
  },
  63063: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_bow_charging_3.1d77b296937a73513ba2.png"
  },
  63071: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_bow_charging_4.14515eed4d1cda3ab87e.png"
  },
  63078: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_chestplate.e88632a70105b35f64e1.png"
  },
  63081: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_club.1364741167171f1c0cf8.png"
  },
  63087: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_crossbow.56adf7fc47a95d3ba955.png"
  },
  63089: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_crossbow_charged.425b8a2090cad922b163.png"
  },
  63095: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_crossbow_charging_2.59421060346a3a791d4c.png"
  },
  63098: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_crossbow_charging_3.52078e43d2ad39dbe4ce.png"
  },
  63100: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_crossbow_charging_4.12c79e65838321451cf0.png"
  },
  63108: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_dagger.12fe6b52d3d15c5266a3.png"
  },
  63112: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_fragment.5e408ffa5300fb72cb72.png"
  },
  63115: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_gauntlets.20f97a9491bd95e02674.png"
  },
  63120: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_helmet.d27f4f4f76b79c1445e2.png"
  },
  63125: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_hoe.974f22a494f15eaff3ee.png"
  },
  63134: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_leggings.323987b891c6b6706f40.png"
  },
  63136: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_mace.2d13d1dfd00a569beaa8.png"
  },
  63144: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_pickaxe.ffc82852201589cfde41.png"
  },
  63148: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_shovel.44f354833f7725cc8a60.png"
  },
  63154: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_spear.6cdc5f045e1972bf7270.png"
  },
  63163: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_sword.ad812456b131357eda73.png"
  },
  63171: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rubellite_whip.c9f3c402079df681d7c3.png"
  },
  63174: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rust_scad.171cfd4441431b188adc.png"
  },
  63183: (II, LI, eI) => {
    II.exports = eI.p + "static/media/rusty_rod.53c52abb9e4cd1efb757.png"
  },
  63185: (II, LI, eI) => {
    II.exports = eI.p + "static/media/saddle.4e1c3c296ffec6cda94f.png"
  },
  63188: (II, LI, eI) => {
    II.exports = eI.p + "static/media/salad.f78baeeddba4e9dbdfc1.png"
  },
  63197: (II, LI, eI) => {
    II.exports = eI.p + "static/media/salvaging_table.f7cde993601e083ae6ae.png"
  },
  63206: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sandbelly_piranha.f634aa245f2b6846ecfc.png"
  },
  63213: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_armour_2.b2c1cf1562553178798e.png"
  },
  63218: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_blade.3d37b4381ec57c7c5f12.png"
  },
  63223: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_boots.0df60f839f45d53b57db.png"
  },
  63225: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_bow.dd2193ccfeb79156b67a.png"
  },
  63233: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_bow_charging_2.64d23989c5581badc951.png"
  },
  63239: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_bow_charging_3.b9906f0f7a99a367cc55.png"
  },
  63247: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_bow_charging_4.1ee4cad3a24bbd3e1fe9.png"
  },
  63250: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_chestplate.3d33e8b8ffaafdfad9e6.png"
  },
  63254: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_club.8112caa407a0a101e707.png"
  },
  63261: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_crossbow.b90ddc1c846009091ba4.png"
  },
  63263: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_crossbow_charged.9ae206c3e357ce57d167.png"
  },
  63266: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_crossbow_charging_2.bbc17660c08b1ebaa13a.png"
  },
  63274: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_crossbow_charging_3.04b89d8961bcb278525f.png"
  },
  63279: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_crossbow_charging_4.c4fd7aff9a20b604da0a.png"
  },
  63287: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_dagger.e9a03cf00945c12ee497.png"
  },
  63290: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_gauntlets.2164cd9bf622609b5cf2.png"
  },
  63292: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_guard.747bd5a026191ba18981.png"
  },
  63298: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_handle.3cc085b00ad4551b6418.png"
  },
  63301: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_helmet.40a85d105b48c28c33d9.png"
  },
  63310: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_leggings.b90eae4d3ba00a399cb2.png"
  },
  63314: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_mace.78a1285b1b00da59b024.png"
  },
  63318: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_shard.4b0a9960a7d2d39dd11f.png"
  },
  63327: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_spear.31a12491a9388c79ad41.png"
  },
  63334: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_staff.ff065da93ff186040e17.png"
  },
  63337: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_sword.15c4480450068a1ea085.png"
  },
  63342: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sanguine_whip.71f69ef8fa8f286ac406.png"
  },
  63346: (II, LI, eI) => {
    II.exports = eI.p + "static/media/scorched_sunfish.6e15267e9ec642473c55.png"
  },
  63355: (II, LI, eI) => {
    II.exports = eI.p + "static/media/scored_dace.559abc15d3b6d26fefcd.png"
  },
  63363: (II, LI, eI) => {
    II.exports = eI.p + "static/media/seahorse.e1a0a3847cc122b63fd2.png"
  },
  63370: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite.39bb3275f6eb7115a365.png"
  },
  63377: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_armour_2.ec968e9f8083e2e5e899.png"
  },
  63386: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_axe.4c01b433c6a91ba72b7c.png"
  },
  63393: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_boomerang.5f896e2185e8fa2732ce.png"
  },
  63396: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_boots.2fea43759c52564ebd5c.png"
  },
  63401: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_bow.750c732c11edab42da07.png"
  },
  63405: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_bow_charging_2.df21d5dd980874fe3f45.png"
  },
  63413: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_bow_charging_3.b002edadbe62a0169c32.png"
  },
  63418: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_bow_charging_4.a9500f42e19fb7d02c0b.png"
  },
  63427: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_chestplate.af6ccfe43b31ace2ebbc.png"
  },
  63431: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_club.bd6b497f5825765a2e3b.png"
  },
  63433: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_crossbow.39cf10b238a3af26d76b.png"
  },
  63441: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_crossbow_charged.e205a92f7e000fc4005c.png"
  },
  63450: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_crossbow_charging_2.f1351798997b4e6c0d19.png"
  },
  63458: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_crossbow_charging_3.9c0beb54b899464b96a3.png"
  },
  63460: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_crossbow_charging_4.f2198bfb354193c0b71e.png"
  },
  63464: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_dagger.258527aa60ae9ee551fe.png"
  },
  63469: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_fragment.85b44e556bbf44d2e705.png"
  },
  63477: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_gauntlets.d62406c9809857007efb.png"
  },
  63480: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_helmet.1acc1a75ba5bf5ea2425.png"
  },
  63486: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_hoe.553e71a1609dfdd50ac8.png"
  },
  63495: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_leggings.54a5999c62687bbb2588.png"
  },
  63499: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_mace.5e9ee5b7dcda993ada87.png"
  },
  63503: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_pickaxe.a4d0f9d42e8c35143be8.png"
  },
  63510: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_shovel.3f3950f715cc001b4966.png"
  },
  63513: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_spear.90ba6108a1f4aa322b51.png"
  },
  63517: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_sword.789785891e276d7bd616.png"
  },
  63519: (II, LI, eI) => {
    II.exports = eI.p + "static/media/serpentite_whip.c56033b5493c7eecaeeb.png"
  },
  63523: (II, LI, eI) => {
    II.exports = eI.p + "static/media/shadeback_ray.0da74cbe3cc0f9ee57b6.png"
  },
  63528: (II, LI, eI) => {
    II.exports = eI.p + "static/media/shadow_rose.9780b0d37b88f705d599.png"
  },
  63532: (II, LI, eI) => {
    II.exports = eI.p + "static/media/shears.318f76bfb9072a2c2a39.png"
  },
  63534: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sheep_painting.92a16b60c6719e40ceea.png"
  },
  63541: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sheep_spawn_orb.225089a660ab5d5640f8.png"
  },
  63544: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sheep_spawner_block_icon.4ad5e868df6d2709aa8f.png"
  },
  63548: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sheeps_milk.0e916e45b0da96e6d503.png"
  },
  63553: (II, LI, eI) => {
    II.exports = eI.p + "static/media/shield_arrow.adfc93b3d7cd7a516604.png"
  },
  63560: (II, LI, eI) => {
    II.exports = eI.p + "static/media/shield_potion.56147717d258b882279e.png"
  },
  63568: (II, LI, eI) => {
    II.exports = eI.p + "static/media/showcase.f142283e352f5044d5ee.png"
  },
  63577: (II, LI, eI) => {
    II.exports = eI.p + "static/media/siege_core.38778b47a11d63cd426a.png"
  },
  63583: (II, LI, eI) => {
    II.exports = eI.p + "static/media/silver_dragonfish.33f4b523d8cba1730f7f.png"
  },
  63589: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sky_pack.14751e0c521f66e1e25c.png"
  },
  63594: (II, LI, eI) => {
    II.exports = eI.p + "static/media/slime_spawn_orb.421e4f8cb326c30bf640.png"
  },
  63596: (II, LI, eI) => {
    II.exports = eI.p + "static/media/slime_spawner_block_icon.da9acc5353ef468460a3.png"
  },
  63599: (II, LI, eI) => {
    II.exports = eI.p + "static/media/slime_trail.c3c43b8cf45fe5324fb9.png"
  },
  63604: (II, LI, eI) => {
    II.exports = eI.p + "static/media/slowness_arrow.636e1928b3087229a585.png"
  },
  63613: (II, LI, eI) => {
    II.exports = eI.p + "static/media/slowness_potion.b9c5dc669a75773c160b.png"
  },
  63616: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_cactus.db4b875acd802ae1191b.png"
  },
  63621: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_black_icon.9103c47fd98c0be0e3f2.png"
  },
  63627: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_blue_icon.968883453165a1ee4b57.png"
  },
  63632: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_brown_icon.739f837b3e378af76a1d.png"
  },
  63641: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_cyan_icon.6f84113e55d70b403452.png"
  },
  63647: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_gray_icon.b5210536165dedaaeb97.png"
  },
  63650: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_green_icon.8615ac082e2f83548c86.png"
  },
  63654: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_light_blue_icon.aaeae788c1236fa73084.png"
  },
  63663: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_light_gray_icon.fdef231e7e8ca445a65e.png"
  },
  63670: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_lime_icon.2025cbdaf7f8cd39b515.png"
  },
  63676: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_magenta_icon.6a96b5701da8bce867f3.png"
  },
  63679: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_orange_icon.93a3c82d1c11e310a2b2.png"
  },
  63688: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_pink_icon.bc575cd3f92abb8ef41e.png"
  },
  63696: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_purple_icon.5824f6f411c67c90f87d.png"
  },
  63701: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_red_icon.c75e45b584848c25a6dc.png"
  },
  63705: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_white_icon.f2ed64eeda4a3da3a42a.png"
  },
  63712: (II, LI, eI) => {
    II.exports = eI.p + "static/media/small_pod_yellow_icon.1e1cefe81360e7865b49.png"
  },
  63716: (II, LI, eI) => {
    II.exports = eI.p + "static/media/smoke_grenade.e890d234f18e70948cf1.png"
  },
  63722: (II, LI, eI) => {
    II.exports = eI.p + "static/media/snakehead.f2c74f314068e19456c0.png"
  },
  63729: (II, LI, eI) => {
    II.exports = eI.p + "static/media/snow_haddock.7ca1bb50667f7c0a5a08.png"
  },
  63735: (II, LI, eI) => {
    II.exports = eI.p + "static/media/snowball.f9b83057782f8e2ae9cc.png"
  },
  63742: (II, LI, eI) => {
    II.exports = eI.p + "static/media/snowdash.1a7648ba61f9d6014fa8.png"
  },
  63748: (II, LI, eI) => {
    II.exports = eI.p + "static/media/solar_panel.4eed061c3743c5f64260.png"
  },
  63750: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_armour_2.02378dfef7a377d7570d.png"
  },
  63758: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_boots.1a8a5304fd3f49480643.png"
  },
  63760: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_bow.10b31301458b3b372388.png"
  },
  63767: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_bow_charging_2.f2c4e9ae8a07b4991f6b.png"
  },
  63770: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_bow_charging_3.6015a5589a9c35a88883.png"
  },
  63777: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_bow_charging_4.285d687584bb9a511451.png"
  },
  63780: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_chestplate.e7a7cbad47fa3b7e526b.png"
  },
  63784: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_club.94ebc5fa9b92b26661b1.png"
  },
  63792: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_crossbow.4c2d1ca34471917a7b26.png"
  },
  63796: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_crossbow_charged.f73b4762fc1c2d611bc4.png"
  },
  63799: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_crossbow_charging_2.619637d809feed3bcc68.png"
  },
  63804: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_crossbow_charging_3.9a9e4d704e0552be13c9.png"
  },
  63811: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_crossbow_charging_4.c2e862ebe6f85c168690.png"
  },
  63818: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_dagger.1474632923906a9b28b8.png"
  },
  63826: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_door.0026087bc4226bda23eb.png"
  },
  63829: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_fence.0dc78c11fe927a448f5d.png"
  },
  63838: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_fence_gate.9a4ae63100acd36254e6.png"
  },
  63842: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_gauntlets.1ab9578b7ab08d58f981.png"
  },
  63844: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_grass.16aa1c506434ba29d2ef.png"
  },
  63849: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_helmet.a6e9d367d2146c47aad0.png"
  },
  63852: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_item_pedestal.5c981580bad214e7df9c.png"
  },
  63854: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_leggings.3cf407408a30962cdd27.png"
  },
  63858: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_mace.50c11d32a43b0a47fdb6.png"
  },
  63863: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_sapling.789fd28d738c93ece82f.png"
  },
  63870: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_shard.fffeb7e8c6a20f948f83.png"
  },
  63878: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_spear.c713bca9231175745703.png"
  },
  63884: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_staff.db1e821f211dfd64a266.png"
  },
  63890: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_sword.468e046d73691217296c.png"
  },
  63898: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_trapdoor.25d477d58844f722654d.png"
  },
  63903: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spectral_whip.4eda2aaeb7867d8189fb.png"
  },
  63906: (II, LI, eI) => {
    II.exports = eI.p + "static/media/speed_arrow.624a52fd9871b2bf0e73.png"
  },
  63910: (II, LI, eI) => {
    II.exports = eI.p + "static/media/speed_potion.fd5183d76145c085f6e2.png"
  },
  63915: (II, LI, eI) => {
    II.exports = eI.p + "static/media/speed_rod.e277c77106aca9eb946e.png"
  },
  63918: (II, LI, eI) => {
    II.exports = eI.p + "static/media/speedboat.221f983f4386a06bc8d9.png"
  },
  63923: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spent_pellet.bde6279bc5745b8fa209.png"
  },
  63926: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spiked_boots.2540c84c81d421781bbb.png"
  },
  63934: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spikes_diamond.4c3a82c94a3ec4ecf712.png"
  },
  63938: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spikes_gold.d602bdff340cd911b10a.png"
  },
  63947: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spikes_iron.b6645ea5b7a3652d9aa9.png"
  },
  63956: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spikes_kill.bb99462b79941a69a8ee.png"
  },
  63961: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spikes_stone.528de7cbddb16728c348.png"
  },
  63968: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spikes_wood.979cf3f00f6716c131d0.png"
  },
  63974: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spined_stickleback.b1da978183fd56f23a0e.png"
  },
  63982: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_bear_spawn_orb.20b32d9ff0734c24520f.png"
  },
  63991: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_bear_spawner_block_icon.3bc04ef5f8bc6a511a76.png"
  },
  63995: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_golem_spawn_orb.aca1a72f86ebf0e0b837.png"
  },
  64001: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_golem_spawner_block_icon.436a4cb053e6f599374c.png"
  },
  64007: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_gorilla_spawn_orb.28195fca5578ed249fba.png"
  },
  64012: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_gorilla_spawner_block_icon.318a441d46a8e2eefdd5.png"
  },
  64020: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_saddle.15155ae6f1d95c08d5cc.png"
  },
  64026: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_stag_spawn_orb.4d28ec6519b92b0c37c1.png"
  },
  64032: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_stag_spawner_block_icon.37fed858090e42faf9b8.png"
  },
  64036: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_wolf_spawn_orb.457829838a4f578087c9.png"
  },
  64043: (II, LI, eI) => {
    II.exports = eI.p + "static/media/spirit_wolf_spawner_block_icon.a82aa0eff42a9231599b.png"
  },
  64047: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_aura_xp_potion.ad516d0c505d433b004a.png"
  },
  64056: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_brain_rot_potion.5080ffde67b52c4573d5.png"
  },
  64058: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_defense_potion.554f8ea695d576e699d3.png"
  },
  64060: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_double_jump_potion.52c281472edd48e50ddc.png"
  },
  64062: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_haste_potion.c6d102dbdbfe9a586bd0.png"
  },
  64071: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_heal_potion.53237eafe7e4f033c4c7.png"
  },
  64075: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_heat_resistance_potion.a6cc1fab05252d19ef86.png"
  },
  64077: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_instant_damage_potion.c6a52336a182ad390a3d.png"
  },
  64081: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_invisibility_potion.652c5c5cf6d235ebf2dd.png"
  },
  64086: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_jump_potion.da093135c80da78a5327.png"
  },
  64094: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_knockback_potion.4c1501da1968ac8d976e.png"
  },
  64103: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_milk_potion.413cddfe9cfcc2392457.png"
  },
  64110: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_mining_yield_potion.17f5920845b07925d888.png"
  },
  64119: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_poison.a8d8936478e3e15b6daf.png"
  },
  64127: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_regen_potion.2d992adf5bd03e8696ae.png"
  },
  64135: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_shield_potion.9263122b1ccc1d34d493.png"
  },
  64138: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_slowness_potion.902e9ed2d792345b800f.png"
  },
  64140: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_speed_potion.caf1acb57403fb053507.png"
  },
  64143: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_strength_potion.9e1746b870259431c0f6.png"
  },
  64146: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_weakness_potion.a6e940cc4ddff5a12881.png"
  },
  64152: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splash_x_ray_vision_potion.0563e6645618b9f01bcc.png"
  },
  64161: (II, LI, eI) => {
    II.exports = eI.p + "static/media/splitter_pipe.af576d3ef1e3e8fb65b8.png"
  },
  64166: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stag_spawn_orb.d99cb6eca4749d972d76.png"
  },
  64175: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stag_spawner_block_icon.e52c7bc1abac1384d6f5.png"
  },
  64184: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stalker_spawn_orb.673d070fc2bf86619d41.png"
  },
  64191: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stalker_spawner_block_icon.6f4943e594d1e15630e2.png"
  },
  64198: (II, LI, eI) => {
    II.exports = eI.p + "static/media/star_alloy.2199a56f0a6a500f1f98.png"
  },
  64205: (II, LI, eI) => {
    II.exports = eI.p + "static/media/starbore_drill.7f7935f6cfcf13fc10d3.png"
  },
  64212: (II, LI, eI) => {
    II.exports = eI.p + "static/media/steak.0c462106b6b946bf7902.png"
  },
  64220: (II, LI, eI) => {
    II.exports = eI.p + "static/media/steel_bar.6089e924c53d753854e5.png"
  },
  64229: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stick.9f0437056b663c299eab.png"
  },
  64232: (II, LI, eI) => {
    II.exports = eI.p + "static/media/still_lava_bucket.1540ec57bbcb90af99ac.png"
  },
  64240: (II, LI, eI) => {
    II.exports = eI.p + "static/media/still_water_bucket.c31ea94aa3afaac72a61.png"
  },
  64249: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_axe.20082fa6158f1ea0a269.png"
  },
  64255: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_blade.0a0db93857ea9da4da5a.png"
  },
  64257: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_boomerang.787cf5b63c0ec0be57d3.png"
  },
  64263: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_bow.e23566af15e2b608cda7.png"
  },
  64267: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_bow_charging_2.924985823600865493c7.png"
  },
  64276: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_bow_charging_3.004a6211e708baf4993d.png"
  },
  64283: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_bow_charging_4.942baee1cbedb7c0f9f8.png"
  },
  64289: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_club.390fa83f767b56f17cee.png"
  },
  64293: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_crossbow.2866220af40b464df6b0.png"
  },
  64296: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_crossbow_charged.a814f933bb8dcdc7190e.png"
  },
  64298: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_crossbow_charging_2.fa23e62edc76bdeddf77.png"
  },
  64301: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_crossbow_charging_3.10e35325aab21f1e4cfb.png"
  },
  64304: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_crossbow_charging_4.f7e109dd56ce024c098b.png"
  },
  64308: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_dagger.016082105b78c39af65f.png"
  },
  64311: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_enchanting_table.601fff431af97b977291.png"
  },
  64318: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_grouper.02c901be33b5a10cc297.png"
  },
  64322: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_guard.1c9729ad79f8c36425dc.png"
  },
  64329: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_handle.f0b0b955a856aff6a239.png"
  },
  64334: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_hoe.0fd035ae77cd3425c2fb.png"
  },
  64340: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_key.70b593fd1a01a121b94d.png"
  },
  64344: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_mace.9714336bca8d915bf117.png"
  },
  64346: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_pickaxe.8129e5c95c819f02271d.png"
  },
  64350: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_shovel.648b6f2cb8d588987d5e.png"
  },
  64357: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_spear.aeaf6fe02762625526e2.png"
  },
  64361: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_sword.5bc8ad08e567e71050f3.png"
  },
  64368: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_trophy.500e60b8aa0e58d3a2aa.png"
  },
  64371: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stone_whip.5d766f66b89d93d1a960.png"
  },
  64374: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strawberry_bush_stage0.707abb9be614ae42e9df.png"
  },
  64383: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strawberry_bush_stage1.e2ce067529a2f8e98081.png"
  },
  64386: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strawberry_bush_stage2.d898a6544088ad5a7687.png"
  },
  64392: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strength_arrow.20cbae1021aaf6499ed3.png"
  },
  64401: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strength_potion.4fd19587a19efc671bca.png"
  },
  64408: (II, LI, eI) => {
    II.exports = eI.p + "static/media/string.90fb59015dec34b646ca.png"
  },
  64413: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strongfish_green.1011c9a18b738472b59a.png"
  },
  64422: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strongfish_moon.0dcdd72c535b8d2f0323.png"
  },
  64428: (II, LI, eI) => {
    II.exports = eI.p + "static/media/strongfish_red.dcea90487cf9da4a8b66.png"
  },
  64435: (II, LI, eI) => {
    II.exports = eI.p + "static/media/stuffed_pepper.9984ec0a4c07bf76c731.png"
  },
  64441: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sturdy_rod.89c15c94c68b40f27074.png"
  },
  64445: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sugar_cane_plant_stage0.2928703a140faafdf81a.png"
  },
  64451: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sugar_cane_plant_stage1.d46f403f644263db1c78.png"
  },
  64456: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sugar_cane_plant_stage2.5ead46df1c8ed428ea4e.png"
  },
  64458: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sugar_cane_plant_stage2_top.22f322f20c2243c08435.png"
  },
  64461: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sumpback_carp.e3147f5019ea2a24653f.png"
  },
  64470: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sunset_minnow.38561211d0b3d51bd014.png"
  },
  64474: (II, LI, eI) => {
    II.exports = eI.p + "static/media/super_rpg.3980bdf1f97f25f248ff.png"
  },
  64477: (II, LI, eI) => {
    II.exports = eI.p + "static/media/sushi.af5e1c0b5a20a1eda0ea.png"
  },
  64479: (II, LI, eI) => {
    II.exports = eI.p + "static/media/swap_orb.5a4b74457739c936a5cf.png"
  },
  64482: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tall_grass_bottom.d1486ff65d7053080df2.png"
  },
  64491: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tall_grass_top.c47b5954f3b634c3e8d3.png"
  },
  64499: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tallgrass.4023a10eead730ba902e.png"
  },
  64507: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tangle_resistant_rod.e4e879d83970a5096e83.png"
  },
  64514: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tarpon.cc8f3d006fd48b513992.png"
  },
  64522: (II, LI, eI) => {
    II.exports = eI.p + "static/media/teleport_heart.f2e4f19e8b5ad596ff2e.png"
  },
  64527: (II, LI, eI) => {
    II.exports = eI.p + "static/media/teleportation_potion.03b9d85ef9e9d285666f.png"
  },
  64536: (II, LI, eI) => {
    II.exports = eI.p + "static/media/threadfin_bream.1b576089249eaa5ff4c5.png"
  },
  64543: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tiki_terror_spawn_orb.d3aea312527843c14f86.png"
  },
  64547: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tiki_terror_spawner_block_icon.400df784d38b77ac0de8.png"
  },
  64555: (II, LI, eI) => {
    II.exports = eI.p + "static/media/timed_spike_bomb.b7871308bea0db64c553.png"
  },
  64564: (II, LI, eI) => {
    II.exports = eI.p + "static/media/timed_spike_bomb_charging_2.ff7f6d5f7ab235b7476e.png"
  },
  64571: (II, LI, eI) => {
    II.exports = eI.p + "static/media/timed_spike_bomb_charging_3.ebcdddf9bd96f5e95627.png"
  },
  64577: (II, LI, eI) => {
    II.exports = eI.p + "static/media/timed_spike_bomb_charging_4.13a2812ed9b6ec26ef5e.png"
  },
  64583: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tomato.e7617b7a90240ff8f0da.png"
  },
  64589: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tomato_plant_stage0.88ec6a308e2b5208057e.png"
  },
  64598: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tomato_plant_stage1.0f51dcf40612a56dfc4b.png"
  },
  64601: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tomato_plant_stage2.406c8cc0e768b506cb0f.png"
  },
  64608: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tomato_plant_stage2_top.e3c3e386cc51643d7435.png"
  },
  64616: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch.179c69f3e33d42b9cdf9.png"
  },
  64623: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_black.dfce4ad592bd4d6fadec.png"
  },
  64629: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_blue.c31bb6d335f9ce111822.png"
  },
  64631: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_brown.134f6aa06aab853da3e9.png"
  },
  64635: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_cyan.eea34504941dac7ea1e3.png"
  },
  64640: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_gray.6d42e5b972bd1c9db7e7.png"
  },
  64642: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_green.094cda24ed4438dc5657.png"
  },
  64647: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_light_blue.c4e379bcdb4b53e44b41.png"
  },
  64653: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_light_gray.f3f738aa9aa660005fbe.png"
  },
  64660: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_lime.1c68e40bb4c69acbaae6.png"
  },
  64666: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_magenta.caccfa4967e2c4e16949.png"
  },
  64669: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_orange.cf85bb2702abfaef9eb4.png"
  },
  64676: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_pink.0f2d12662c94208b4c8b.png"
  },
  64684: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_purple.67664df6b5dbff915395.png"
  },
  64686: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_red.84dd920286db776482d7.png"
  },
  64691: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_white.1d63ee0333d46017cd97.png"
  },
  64697: (II, LI, eI) => {
    II.exports = eI.p + "static/media/torch_yellow.63be56258df9f6b1043e.png"
  },
  64706: (II, LI, eI) => {
    II.exports = eI.p + "static/media/toxin_ball.3914d6432917873c3d70.png"
  },
  64714: (II, LI, eI) => {
    II.exports = eI.p + "static/media/tri_pointed_needlefish.5a49274d7e0c68fddddb.png"
  },
  64719: (II, LI, eI) => {
    II.exports = eI.p + "static/media/truck.2a9b997408d4ef12734c.png"
  },
  64727: (II, LI, eI) => {
    II.exports = eI.p + "static/media/truffle.3bbb43403fc456358da2.png"
  },
  64733: (II, LI, eI) => {
    II.exports = eI.p + "static/media/truffle_oil.0c0c758d262429b6238e.png"
  },
  64739: (II, LI, eI) => {
    II.exports = eI.p + "static/media/unlucky_bomb.b734b065a2a33b774f04.png"
  },
  64746: (II, LI, eI) => {
    II.exports = eI.p + "static/media/updraft.549a985d3c04068ac957.png"
  },
  64748: (II, LI, eI) => {
    II.exports = eI.p + "static/media/uranium_grit.2739facaf6004d1d8e00.png"
  },
  64751: (II, LI, eI) => {
    II.exports = eI.p + "static/media/uranium_pellet.98dc39d1a7b96baaa0df.png"
  },
  64753: (II, LI, eI) => {
    II.exports = eI.p + "static/media/veg_soup.c31eae8c241fa6356136.png"
  },
  64760: (II, LI, eI) => {
    II.exports = eI.p + "static/media/vein_breaker.49a1ac37e5429add07fe.png"
  },
  64764: (II, LI, eI) => {
    II.exports = eI.p + "static/media/vending_machine.b86a3b856a67929528b1.png"
  },
  64771: (II, LI, eI) => {
    II.exports = eI.p + "static/media/vine.4d485b02f3aaee2b47ee.png"
  },
  64775: (II, LI, eI) => {
    II.exports = eI.p + "static/media/vine_coloured.eb013da6a9ca501ce07a.png"
  },
  64779: (II, LI, eI) => {
    II.exports = eI.p + "static/media/void_net.a01a20ea3b802fe5a14e.png"
  },
  64785: (II, LI, eI) => {
    II.exports = eI.p + "static/media/volcanic_catfish.4ca95805901ab82f211c.png"
  },
  64788: (II, LI, eI) => {
    II.exports = eI.p + "static/media/volcanic_semperi.ff5a4c7bc5f796a7ab74.png"
  },
  64790: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltite_cell.0feb1f137e8b3640a9d4.png"
  },
  64797: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltite_dust.712ff89b4b433382b9d3.png"
  },
  64805: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltplate_armour_2.2985cc38fe18d535f3cb.png"
  },
  64808: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltplate_boots.ad2e7189dbd0219a8ebd.png"
  },
  64816: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltplate_chestplate.10287caaf2697f6c9687.png"
  },
  64820: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltplate_gauntlets.68f879a73a5d7ca01c48.png"
  },
  64828: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltplate_helmet.0b5e79a64571adf0e9be.png"
  },
  64830: (II, LI, eI) => {
    II.exports = eI.p + "static/media/voltplate_leggings.64c15dcf25d90e2136fa.png"
  },
  64832: (II, LI, eI) => {
    II.exports = eI.p + "static/media/warped_trapdoor.25d477d58844f722654d.png"
  },
  64836: (II, LI, eI) => {
    II.exports = eI.p + "static/media/water_bottle.3d7c4351a4ce829a6a4f.png"
  },
  64841: (II, LI, eI) => {
    II.exports = eI.p + "static/media/water_bucket.8706824e8667497734f5.png"
  },
  64845: (II, LI, eI) => {
    II.exports = eI.p + "static/media/watermelon_seeds.6f088f06e25aed52cf40.png"
  },
  64851: (II, LI, eI) => {
    II.exports = eI.p + "static/media/watermelon_slice.a4834dcedbfbaa43fe13.png"
  },
  64860: (II, LI, eI) => {
    II.exports = eI.p + "static/media/weakness_arrow.f5225d78018e9b8f7f22.png"
  },
  64868: (II, LI, eI) => {
    II.exports = eI.p + "static/media/weakness_potion.340e9a742a67b0837912.png"
  },
  64876: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wheat.fa0f52338c8c342fc6b2.png"
  },
  64883: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wheat_seeds.fc28697814b038127520.png"
  },
  64891: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wheatfish.8ba702542af538ad634b.png"
  },
  64895: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wheel.cfe844c7e15f73dbe5f5.png"
  },
  64904: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_balloon.833f4e779517fd821fa5.png"
  },
  64907: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_bed.79fdecb72085e53e0b7a.png"
  },
  64911: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_directional_arrow.a038ec4f309df85fac56.png"
  },
  64919: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_heavy_paintball_gun.7b786a5b3d336e2ff3d4.png"
  },
  64924: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_kart.b770358e8a1b5608b7dd.png"
  },
  64933: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_paint_bow.cb9af76dc0290fe54f35.png"
  },
  64942: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_paint_bow_charging_2.4725e1ef3b9fe2aac7fa.png"
  },
  64945: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_paint_bow_charging_3.d4104998c6234fb41e33.png"
  },
  64950: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_paint_bow_charging_4.d8b726258d60aafe1b98.png"
  },
  64954: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_paintball.1ab3b58a45c915f5641a.png"
  },
  64963: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_paintball_gun.dbdae503717b1ab1bf0e.png"
  },
  64970: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_popup_tower.b7f4ccf087fe2c2c0dae.png"
  },
  64974: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_strongbed.dc3407ac52d55f4f4ab9.png"
  },
  64979: (II, LI, eI) => {
    II.exports = eI.p + "static/media/white_tulip.7855711c5ddaa5d51278.png"
  },
  64985: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wildcat_painting.7665936e7385c2d0d3d5.png"
  },
  64987: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wildcat_spawn_orb.c4e8c3b3e898321c3ed0.png"
  },
  64994: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wildcat_spawner_block_icon.3195a458d56382968a19.png"
  },
  64997: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wire.ec7e49635241f8071059.png"
  },
  64999: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wireless_terminal.c4a8ac924e834638d0d2.png"
  },
  65002: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wolf_painting.6e3ae9494865c0d06884.png"
  },
  65005: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wolf_spawn_orb.d743087237c7c737deb0.png"
  },
  65007: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wolf_spawner_block_icon.c32c69b870e8e654e094.png"
  },
  65015: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_armour_2.7fa2d805081c7d30729c.png"
  },
  65017: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_blade.8d235f59ed33aab5cd03.png"
  },
  65025: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_boomerang.15bf93512d1a72535f30.png"
  },
  65029: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_boots.2f49dbee759122d42d0d.png"
  },
  65038: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_bow.8a5d6c9064c98cdbb416.png"
  },
  65040: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_bow_charging_2.1dc962531bd0231d1fdf.png"
  },
  65045: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_bow_charging_3.7d59a3bee7cc3185c8df.png"
  },
  65048: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_bow_charging_4.97d5ebf1e315032a977c.png"
  },
  65052: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_chestplate.fa1c8080ba0281b2b992.png"
  },
  65060: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_club.9b61b9d2d6b669490c45.png"
  },
  65067: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_crossbow.9e6328bea8e97686edc6.png"
  },
  65071: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_crossbow_charged.7148080397bfa1ce0dad.png"
  },
  65078: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_crossbow_charging_2.93c5b620e6aff2a6fe3a.png"
  },
  65081: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_crossbow_charging_3.5aedfc2dad2e7b2d7413.png"
  },
  65090: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_crossbow_charging_4.1df399770445a86f3d62.png"
  },
  65093: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_dagger.a519f8d32fffec3aa265.png"
  },
  65097: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_enchanting_table.6fad7ccd1676d32fbf29.png"
  },
  65099: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_gauntlets.71e9af82289ba51b657c.png"
  },
  65106: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_guard.4b6b22f2b17daeddc824.png"
  },
  65109: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_handle.b145a2be350b582e7949.png"
  },
  65116: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_helmet.9c2dd50283ee3f68a124.png"
  },
  65119: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_leggings.89e3831cce689fba46fa.png"
  },
  65122: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_mace.d71b8b7ef297ec59f510.png"
  },
  65129: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_spear.152190a0e0cb3d886d20.png"
  },
  65133: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_trophy.c3b97a60a3af6ced7793.png"
  },
  65139: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wood_whip.dd11c6df437302d992d6.png"
  },
  65147: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wooden_axe.89b509382eb5c01b01b1.png"
  },
  65154: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wooden_hoe.e2fcc7281ea874b92643.png"
  },
  65160: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wooden_key.a4de632d599b24e66dc3.png"
  },
  65169: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wooden_pickaxe.19590026aac4b54b502d.png"
  },
  65178: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wooden_shovel.a2526b439ddce51279fe.png"
  },
  65184: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wooden_sword.e16df3a892cf4c72dc36.png"
  },
  65192: (II, LI, eI) => {
    II.exports = eI.p + "static/media/workbench.9fa89dcd2ecc5c77cb07.png"
  },
  65197: (II, LI, eI) => {
    II.exports = eI.p + "static/media/worldbuilder_wand.b944c812cb8864a2da6d.png"
  },
  65206: (II, LI, eI) => {
    II.exports = eI.p + "static/media/wrench.d694b9a6eb66e2ff1cff.png"
  },
  65209: (II, LI, eI) => {
    II.exports = eI.p + "static/media/x_ray_vision_arrow.0e72ae484af7ccc9f081.png"
  },
  65214: (II, LI, eI) => {
    II.exports = eI.p + "static/media/x_ray_vision_potion.0e549bc0540815c2bec3.png"
  },
  65221: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_balloon.31e274ea1f810d8c600c.png"
  },
  65228: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_bed.1c59345ef0c97b0e9f31.png"
  },
  65235: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_directional_arrow.4aa90e46b0086e6d6486.png"
  },
  65240: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_heavy_paintball_gun.811749b6df332c67e3ad.png"
  },
  65247: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_kart.21cb957b7722caa182b2.png"
  },
  65250: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_paint_bow.78c4c1ca90d2c2f5c385.png"
  },
  65252: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_paint_bow_charging_2.44f5e25d46eeedec68a3.png"
  },
  65256: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_paint_bow_charging_3.010b1c1e9841dc2501c7.png"
  },
  65265: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_paint_bow_charging_4.db7bd5882283c9bbbf21.png"
  },
  65270: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_paintball.92adf4392c2fcbdeedb2.png"
  },
  65274: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_paintball_gun.526fed9852fcc7a3b9b1.png"
  },
  65282: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_popup_tower.5a71be472e7775dbb479.png"
  },
  65286: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_present.0ea266f28b6955402edd.png"
  },
  65289: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yellow_strongbed.c705d6de6a09381b64a9.png"
  },
  65291: (II, LI, eI) => {
    II.exports = eI.p + "static/media/yoghurt_pot.2b6de9af538ddb1200ad.png"
  },
  54141: (II, LI, eI) => {
    II.exports = eI.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);