const serverIp = "play.surventure.in";
const ticketChannelLink = "https://discord.gg/PxjmWqNcDE";
const pandaAssetPath = "assets/panda rank/";
const shogunAssetPath = "assets/shogun rank/";
const mythicAssetPath = "assets/mythic rank/";
const sakuraAssetPath = "assets/sakura rank/";
const titanAssetPath = "assets/titan rank/";
const pandaKitItems = [
    {
        name: "Panda's Great Lunge",
        id: "minecraft:netherite_spear",
        count: 1,
        icon: "S",
        image: `${pandaAssetPath}minecraft__netherite_spear.webp`,
        enchants: ["Lunge V", "Mending I", "Sharpness VI", "Unbreaking V"]
    },
    {
        name: "Panda The Digger",
        id: "minecraft:netherite_shovel",
        count: 1,
        icon: "SH",
        image: `${pandaAssetPath}Netherite_Shovel_JE2_BE1.webp`,
        enchants: ["Efficiency VII", "Mending I", "Unbreaking V"]
    },
    {
        name: "Panda The Miner",
        id: "minecraft:netherite_pickaxe",
        count: 1,
        icon: "P",
        image: `${pandaAssetPath}Netherite_Pickaxe_JE3_BE2.webp`,
        enchants: ["Efficiency VII", "Fortune V", "Mending I", "Unbreaking V"]
    },
    {
        name: "Panda Axe",
        id: "minecraft:netherite_axe",
        count: 1,
        icon: "A",
        image: `${pandaAssetPath}Netherite_Axe_JE2_BE2.webp`,
        enchants: ["Efficiency VII", "Mending I", "Sharpness VI", "Unbreaking V"]
    },
    {
        name: "Panda Terminator",
        id: "minecraft:crossbow",
        count: 1,
        icon: "CB",
        image: `${pandaAssetPath}Crossbow.webp`,
        enchants: ["Mending I", "Multishot I", "Piercing VI", "Quick Charge V", "Unbreaking V"]
    },
    {
        name: "Panda The Destroyer",
        id: "minecraft:mace",
        count: 1,
        icon: "M",
        image: `${pandaAssetPath}Mace_JE1_BE1.webp`,
        enchants: ["Density VI", "Mending I", "Sharpness VI", "Unbreaking V", "Wind Burst IV"]
    },
    {
        name: "Panda The Mermaid",
        id: "minecraft:trident",
        count: 1,
        icon: "T",
        image: `${pandaAssetPath}150px-Trident_(Dungeons).webp`,
        enchants: ["Mending I", "Riptide VII", "Unbreaking V"]
    },
    {
        name: "Panda Shield",
        id: "minecraft:shield",
        count: 1,
        icon: "SD",
        image: `${pandaAssetPath}160px-Shield_JE2_BE1.webp`,
        size: "shield",
        enchants: ["Mending I", "Unbreaking V"]
    },
    {
        name: "Panda Katana",
        id: "minecraft:netherite_sword",
        count: 1,
        icon: "K",
        image: `${pandaAssetPath}netherite_sword.webp`,
        enchants: ["Fire Aspect III", "Looting IV", "Mending I", "Sharpness VII", "Sweeping Edge IV", "Unbreaking V"]
    },
    {
        name: "Panda Helmet",
        id: "minecraft:netherite_helmet",
        count: 1,
        icon: "H",
        image: `${pandaAssetPath}160px-Netherite_Helmet_JE2_BE1.webp`,
        enchants: ["Aqua Affinity III", "Mending I", "Protection VI", "Unbreaking V"]
    },
    {
        name: "Panda Chestplate",
        id: "minecraft:netherite_chestplate",
        count: 1,
        icon: "C",
        image: `${pandaAssetPath}160px-Netherite_Chestplate_JE2_BE1.webp`,
        enchants: ["Mending I", "Protection VI", "Unbreaking V"]
    },
    {
        name: "Panda Leggings",
        id: "minecraft:netherite_leggings",
        count: 1,
        icon: "L",
        image: `${pandaAssetPath}160px-Netherite_Leggings_JE3_BE2.webp`,
        enchants: ["Mending I", "Protection VI", "Unbreaking V"]
    },
    {
        name: "Panda Boots",
        id: "minecraft:netherite_boots",
        count: 1,
        icon: "B",
        image: `${pandaAssetPath}160px-Baby_Netherite_Leggings_JE1_BE1.webp`,
        enchants: ["Depth Strider V", "Frost Walker IV", "Mending I", "Protection VI", "Soul Speed IV", "Unbreaking V"]
    },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Cooked Beef", id: "minecraft:cooked_beef", count: 64, icon: "BF", image: `${pandaAssetPath}beaf_cooked.webp`, enchants: [] },
    { name: "Enchanted Golden Apple", id: "minecraft:enchanted_golden_apple", count: 10, icon: "EG", image: `${pandaAssetPath}enchanted_golden_apple.webp`, enchants: [] },
    { name: "Diamond", id: "minecraft:diamond", count: 16, icon: "D", image: `${pandaAssetPath}418-4188622_minecraft-diamond-png-transparent-minecraft-diamond-png-png.webp`, enchants: [] },
    { name: "Golden Apple", id: "minecraft:golden_apple", count: 32, icon: "GA", image: `${pandaAssetPath}Minecraft-Golden-Apple-Visual-PNG-300x225.webp`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${pandaAssetPath}totem of undying.png`, enchants: [] }
];

const shogunKitItems = [
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Cooked Beef", id: "minecraft:cooked_beef", count: 64, icon: "BF", image: `${shogunAssetPath}beaf_cooked.webp`, enchants: [] },
    { name: "Enchanted Golden Apple", id: "minecraft:enchanted_golden_apple", count: 8, icon: "EG", image: `${shogunAssetPath}enchanted_golden_apple.webp`, enchants: [] },
    { name: "Diamond", id: "minecraft:diamond", count: 5, icon: "D", image: `${shogunAssetPath}418-4188622_minecraft-diamond-png-transparent-minecraft-diamond-png-png.webp`, enchants: [] },
    { name: "Golden Apple", id: "minecraft:golden_apple", count: 32, icon: "GA", image: `${shogunAssetPath}Minecraft-Golden-Apple-Visual-PNG-300x225.webp`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${shogunAssetPath}totem of undying.png`, enchants: [] },
    {
        name: "Shogun Katana",
        id: "minecraft:netherite_sword",
        count: 1,
        icon: "K",
        image: `${shogunAssetPath}netherite_sword.webp`,
        enchants: ["Fire Aspect III", "Looting IV", "Mending I", "Sharpness VI", "Sweeping Edge III", "Unbreaking IV"]
    },
    {
        name: "Shogun The Digger",
        id: "minecraft:netherite_shovel",
        count: 1,
        icon: "SH",
        image: `${shogunAssetPath}Netherite_Shovel_JE2_BE1.webp`,
        enchants: ["Efficiency VI", "Mending I", "Unbreaking IV"]
    },
    {
        name: "Shogun The Miner",
        id: "minecraft:netherite_pickaxe",
        count: 1,
        icon: "P",
        image: `${shogunAssetPath}Netherite_Pickaxe_JE3_BE2.webp`,
        enchants: ["Efficiency VI", "Fortune IV", "Mending I", "Unbreaking IV"]
    },
    {
        name: "Shogun Axe",
        id: "minecraft:netherite_axe",
        count: 1,
        icon: "A",
        image: `${shogunAssetPath}Netherite_Axe_JE2_BE2.webp`,
        enchants: ["Efficiency VI", "Mending I", "Sharpness V", "Unbreaking IV"]
    },
    {
        name: "Shogun Great Lunger",
        id: "minecraft:netherite_spear",
        count: 1,
        icon: "S",
        image: `${shogunAssetPath}minecraft__netherite_spear.webp`,
        enchants: ["Lunge IV", "Mending I", "Sharpness V", "Unbreaking IV"]
    },
    {
        name: "Shogun Sniper",
        id: "minecraft:crossbow",
        count: 1,
        icon: "CB",
        image: `${shogunAssetPath}Crossbow.webp`,
        enchants: ["Mending I", "Multishot I", "Piercing VI", "Quick Charge V", "Unbreaking IV"]
    },
    {
        name: "Shogun Shield",
        id: "minecraft:shield",
        count: 1,
        icon: "SD",
        image: `${shogunAssetPath}160px-Shield_JE2_BE1.webp`,
        size: "shield",
        enchants: ["Mending I", "Unbreaking IV"]
    },
    {
        name: "Shogun Aquaman",
        id: "minecraft:trident",
        count: 1,
        icon: "T",
        image: `${shogunAssetPath}150px-Trident_(Dungeons).webp`,
        enchants: ["Mending I", "Riptide VI", "Unbreaking IV"]
    },
    {
        name: "Shogun Mace",
        id: "minecraft:mace",
        count: 1,
        icon: "M",
        image: `${shogunAssetPath}Mace_JE1_BE1.webp`,
        enchants: ["Density V", "Mending I", "Sharpness V", "Unbreaking IV", "Wind Burst III"]
    },
    {
        name: "Shogun Helmet",
        id: "minecraft:netherite_helmet",
        count: 1,
        icon: "H",
        image: `${shogunAssetPath}160px-Netherite_Helmet_JE2_BE1.webp`,
        enchants: ["Aqua Affinity II", "Mending I", "Protection V", "Unbreaking IV"]
    },
    {
        name: "Shogun Chestplate",
        id: "minecraft:netherite_chestplate",
        count: 1,
        icon: "C",
        image: `${shogunAssetPath}160px-Netherite_Chestplate_JE2_BE1.webp`,
        enchants: ["Mending I", "Protection V", "Unbreaking IV"]
    },
    {
        name: "Shogun Leggings",
        id: "minecraft:netherite_leggings",
        count: 1,
        icon: "L",
        image: `${shogunAssetPath}160px-Netherite_Leggings_JE3_BE2.webp`,
        enchants: ["Mending I", "Protection V", "Unbreaking IV"]
    },
    {
        name: "Shogun Boots",
        id: "minecraft:netherite_boots",
        count: 1,
        icon: "B",
        image: `${shogunAssetPath}160px-Baby_Netherite_Leggings_JE1_BE1.webp`,
        enchants: ["Depth Strider IV", "Frost Walker III", "Mending I", "Protection V", "Soul Speed III", "Unbreaking IV"]
    }
];

const mythicKitItems = [
    {
        name: "Mythic Pickaxe",
        id: "minecraft:netherite_pickaxe",
        count: 1,
        icon: "P",
        image: `${mythicAssetPath}Netherite_Pickaxe_JE3_BE2.webp`,
        enchants: ["Efficiency V", "Fortune III", "Mending I", "Unbreaking III"]
    },
    {
        name: "Mythic Void Spear",
        id: "minecraft:netherite_spear",
        count: 1,
        icon: "S",
        image: `${mythicAssetPath}minecraft__netherite_spear.webp`,
        enchants: ["Lunge III", "Mending I", "Sharpness V", "Unbreaking III"]
    },
    {
        name: "Mythic Chopper",
        id: "minecraft:netherite_axe",
        count: 1,
        icon: "A",
        image: `${mythicAssetPath}Netherite_Axe_JE2_BE2.webp`,
        enchants: ["Efficiency V", "Mending I", "Sharpness V", "Unbreaking III"]
    },
    {
        name: "Mythic Blade Of Legends",
        id: "minecraft:netherite_sword",
        count: 1,
        icon: "K",
        image: `${mythicAssetPath}netherite_sword.webp`,
        enchants: ["Fire Aspect II", "Looting III", "Mending I", "Sharpness V", "Unbreaking III"]
    },
    {
        name: "Mythic Earthshaper",
        id: "minecraft:netherite_shovel",
        count: 1,
        icon: "SH",
        image: `${mythicAssetPath}Netherite_Shovel_JE2_BE1.webp`,
        enchants: ["Efficiency V", "Mending I", "Silk Touch I", "Unbreaking III"]
    },
    {
        name: "Mythic Worldbreaker",
        id: "minecraft:mace",
        count: 1,
        icon: "M",
        image: `${mythicAssetPath}Mace_JE1_BE1.webp`,
        enchants: ["Breach IV", "Density V", "Mending I", "Unbreaking III", "Wind Burst III"]
    },
    { name: "Golden Carrot", id: "minecraft:golden_carrot", count: 64, icon: "GC", image: `${mythicAssetPath}100px-Enchanted_Golden_Carrot.webp`, enchants: [] },
    { name: "Cooked Beef", id: "minecraft:cooked_beef", count: 64, icon: "BF", image: `${mythicAssetPath}beaf_cooked.webp`, enchants: [] },
    { name: "Water Bucket", id: "minecraft:water_bucket", count: 1, icon: "WB", image: `${mythicAssetPath}Water_Bucket_JE2_BE2.webp`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${mythicAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${mythicAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${mythicAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${mythicAssetPath}totem of undying.png`, enchants: [] },
    { name: "Ender Pearl", id: "minecraft:ender_pearl", count: 16, icon: "EP", image: `${mythicAssetPath}Ender_Pearl.webp`, enchants: [] },
    { name: "Ender Pearl", id: "minecraft:ender_pearl", count: 16, icon: "EP", image: `${mythicAssetPath}Ender_Pearl.webp`, enchants: [] },
    { name: "Ender Pearl", id: "minecraft:ender_pearl", count: 16, icon: "EP", image: `${mythicAssetPath}Ender_Pearl.webp`, enchants: [] },
    { name: "Cooked Beef", id: "minecraft:cooked_beef", count: 64, icon: "BF", image: `${mythicAssetPath}beaf_cooked.webp`, enchants: [] },
    { name: "Cooked Beef", id: "minecraft:cooked_beef", count: 64, icon: "BF", image: `${mythicAssetPath}beaf_cooked.webp`, enchants: [] },
    {
        name: "Mythic Crown",
        id: "minecraft:netherite_helmet",
        count: 1,
        icon: "H",
        image: `${mythicAssetPath}160px-Netherite_Helmet_JE2_BE1.webp`,
        enchants: ["Aqua Affinity I", "Mending I", "Protection IV", "Respiration III", "Unbreaking III"]
    },
    {
        name: "Mythic Chestguard",
        id: "minecraft:netherite_chestplate",
        count: 1,
        icon: "C",
        image: `${mythicAssetPath}160px-Netherite_Chestplate_JE2_BE1.webp`,
        enchants: ["Mending I", "Protection IV", "Unbreaking III"]
    },
    {
        name: "Mythic Legguard",
        id: "minecraft:netherite_leggings",
        count: 1,
        icon: "L",
        image: `${mythicAssetPath}160px-Netherite_Leggings_JE3_BE2.webp`,
        enchants: ["Mending I", "Protection IV", "Unbreaking III"]
    },
    {
        name: "Mythic Boots",
        id: "minecraft:netherite_boots",
        count: 1,
        icon: "B",
        image: `${mythicAssetPath}160px-Baby_Netherite_Leggings_JE1_BE1.webp`,
        enchants: ["Depth Strider III", "Feather Falling IV", "Mending I", "Protection IV", "Soul Speed III", "Unbreaking III"]
    },
    { name: "Golden Apple", id: "minecraft:golden_apple", count: 32, icon: "GA", image: `${mythicAssetPath}Minecraft-Golden-Apple-Visual-PNG-300x225.webp`, enchants: [] }
];

const sakuraKitItems = [
    {
        name: "Blade Of Sakura",
        id: "minecraft:diamond_sword",
        count: 1,
        icon: "SW",
        image: `${sakuraAssetPath}pngfind.com-swords-png-36950.png`,
        enchants: ["Mending I", "Sharpness V", "Unbreaking III"],
        lore: "Every swing carries the beauty of spring."
    },
    {
        name: "Sakura Crown",
        id: "minecraft:diamond_helmet",
        count: 1,
        icon: "H",
        image: `${sakuraAssetPath}160px-Diamond_Helmet_JE2_BE2.webp`,
        enchants: ["Mending I", "Protection IV", "Unbreaking III"],
        lore: "Blessed by the ancient Sakura Spirit."
    },
    {
        name: "Sakura Guardian",
        id: "minecraft:diamond_chestplate",
        count: 1,
        icon: "C",
        image: `${sakuraAssetPath}160px-Diamond_Chestplate_JE3_BE2.webp`,
        enchants: ["Mending I", "Protection IV", "Unbreaking III"],
        lore: "Armor forged beneath blooming cherry trees."
    },
    {
        name: "Sakura Leggings",
        id: "minecraft:diamond_leggings",
        count: 1,
        icon: "L",
        image: `${sakuraAssetPath}120px-Diamond_Leggings_JE2_BE2.webp`,
        enchants: ["Mending I", "Protection IV", "Unbreaking III"],
        lore: "Grace and strength in every step."
    },
    { name: "Golden Apple", id: "minecraft:golden_apple", count: 16, icon: "GA", image: `${sakuraAssetPath}Minecraft-Golden-Apple-Visual-PNG-300x225.webp`, enchants: [] },
    {
        name: "Sakura Boots",
        id: "minecraft:diamond_boots",
        count: 1,
        icon: "B",
        image: `${sakuraAssetPath}160px-Baby_Diamond_Boots_JE1_BE1.webp`,
        enchants: ["Feather Falling IV", "Mending I", "Protection IV", "Unbreaking III"],
        lore: "Walk like the falling petals of spring."
    },
    { name: "Ender Pearl", id: "minecraft:ender_pearl", count: 16, icon: "EP", image: `${sakuraAssetPath}Ender_Pearl.webp`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${sakuraAssetPath}totem of undying.png`, enchants: [] },
    { name: "Totem Of Undying", id: "minecraft:totem_of_undying", count: 1, icon: "TU", image: `${sakuraAssetPath}totem of undying.png`, enchants: [] },
    { name: "Water Bucket", id: "minecraft:water_bucket", count: 1, icon: "WB", image: `${sakuraAssetPath}Water_Bucket_JE2_BE2.webp`, enchants: [] },
    { name: "Golden Carrot", id: "minecraft:golden_carrot", count: 32, icon: "GC", image: `${sakuraAssetPath}100px-Enchanted_Golden_Carrot.webp`, enchants: [] },
    { name: "Cooked Beef", id: "minecraft:cooked_beef", count: 64, icon: "BF", image: `${sakuraAssetPath}beaf_cooked.webp`, enchants: [] },
    {
        name: "Petal Piercer",
        id: "minecraft:diamond_spear",
        count: 1,
        icon: "S",
        image: `${sakuraAssetPath}Diamond_Spear_JE1_BE1.webp`,
        enchants: ["Lunge III", "Mending I", "Unbreaking III"],
        lore: "Swift as the wind, sharp as a blossom's edge."
    },
    {
        name: "Sakura Shovel",
        id: "minecraft:diamond_shovel",
        count: 1,
        icon: "SH",
        image: `${sakuraAssetPath}357-3575714_diamond-shovel-minecraft-id-minecraft-diamond-shovel.webp`,
        enchants: ["Efficiency V", "Mending I", "Unbreaking III"]
    },
    {
        name: "Sakura Pickaxe",
        id: "minecraft:diamond_pickaxe",
        count: 1,
        icon: "P",
        image: `${sakuraAssetPath}Diamond_Pickaxe_JE3_BE3.webp`,
        enchants: ["Efficiency V", "Fortune III", "Mending I", "Unbreaking III"]
    },
    {
        name: "Sakura Crusher",
        id: "minecraft:mace",
        count: 1,
        icon: "M",
        image: `${sakuraAssetPath}Mace_JE1_BE1.webp`,
        enchants: ["Mending I", "Unbreaking III"]
    },
    {
        name: "Sakura Cleaver",
        id: "minecraft:diamond_axe",
        count: 1,
        icon: "A",
        image: `${sakuraAssetPath}Diamond_Axe_JE3_BE3.webp`,
        enchants: ["Efficiency V", "Mending I", "Sharpness V", "Unbreaking III"],
        lore: "Forged for warriors of the blossom."
    }
];

const titanKitItems = [
    {
        name: "Titan Blade",
        id: "minecraft:diamond_sword",
        count: 1,
        icon: "SW",
        image: `${titanAssetPath}pngfind.com-swords-png-36950.png`,
        enchants: ["Sharpness IV", "Unbreaking III"]
    },
    {
        name: "Titan Cleaver",
        id: "minecraft:diamond_axe",
        count: 1,
        icon: "A",
        image: `${titanAssetPath}Diamond_Axe_JE3_BE3.webp`,
        enchants: ["Efficiency IV", "Sharpness IV", "Unbreaking III"]
    },
    {
        name: "Titan Spear",
        id: "minecraft:diamond_spear",
        count: 1,
        icon: "S",
        image: `${titanAssetPath}Diamond_Spear_JE1_BE1.webp`,
        enchants: ["Lunge II", "Unbreaking III"]
    },
    {
        name: "Titan Crusher",
        id: "minecraft:mace",
        count: 1,
        icon: "M",
        image: `${titanAssetPath}Mace_JE1_BE1.webp`,
        enchants: []
    },
    {
        name: "Titan Pickaxe",
        id: "minecraft:diamond_pickaxe",
        count: 1,
        icon: "P",
        image: `${titanAssetPath}Diamond_Pickaxe_JE3_BE3.webp`,
        enchants: ["Efficiency III", "Unbreaking III"]
    },
    {
        name: "Titan Shovel",
        id: "minecraft:diamond_shovel",
        count: 1,
        icon: "SH",
        image: `${titanAssetPath}357-3575714_diamond-shovel-minecraft-id-minecraft-diamond-shovel.webp`,
        enchants: ["Efficiency III", "Unbreaking III"]
    },
    { name: "Cooked Beef", id: "minecraft:cooked_beef", count: 32, icon: "BF", image: `${titanAssetPath}beaf_cooked.webp`, enchants: [] },
    { name: "Golden Carrot", id: "minecraft:golden_carrot", count: 16, icon: "GC", image: `${titanAssetPath}100px-Enchanted_Golden_Carrot.webp`, enchants: [] },
    { name: "Golden Apple", id: "minecraft:golden_apple", count: 8, icon: "GA", image: `${titanAssetPath}Minecraft-Golden-Apple-Visual-PNG-300x225.webp`, enchants: [] },
    {
        name: "Titan Boots",
        id: "minecraft:diamond_boots",
        count: 1,
        icon: "B",
        image: `${titanAssetPath}160px-Baby_Diamond_Boots_JE1_BE1.webp`,
        enchants: ["Feather Falling III", "Protection III", "Unbreaking III"]
    },
    {
        name: "Titan Leggings",
        id: "minecraft:diamond_leggings",
        count: 1,
        icon: "L",
        image: `${titanAssetPath}120px-Diamond_Leggings_JE2_BE2.webp`,
        enchants: ["Protection III", "Unbreaking III"]
    },
    {
        name: "Titan Chestguard",
        id: "minecraft:diamond_chestplate",
        count: 1,
        icon: "C",
        image: `${titanAssetPath}160px-Diamond_Chestplate_JE3_BE2.webp`,
        enchants: ["Protection III", "Unbreaking III"]
    },
    {
        name: "Titan Helm",
        id: "minecraft:diamond_helmet",
        count: 1,
        icon: "H",
        image: `${titanAssetPath}160px-Diamond_Helmet_JE2_BE2.webp`,
        enchants: ["Protection III", "Unbreaking III"]
    }
];

const products = [
    {
        id: "panda",
        name: "Panda",
        price: 399,
        oldPrice: 899,
        type: "rank",
        badge: "Strongest",
        discount: "56% OFF",
        power: 1,
        kit: "panda",
        description: "The top Surventure rank with the strongest Season 1 perks, premium cosmetics, and the best store value.",
        perks: ["Best rank perks", "Premium kits", "Max homes", "Top Discord role"]
    },
    {
        id: "shogun",
        name: "Shogun",
        price: 299,
        oldPrice: 599,
        type: "rank",
        badge: "Warrior",
        discount: "50% OFF",
        power: 2,
        kit: "shogun",
        description: "A powerful samurai-inspired rank below Panda, built for players who want strong kit value and sharp style.",
        perks: ["Shogun prefix", "Strong daily kit", "Auction perks", "Priority support"]
    },
    {
        id: "mythic",
        name: "Mythic",
        price: 129,
        oldPrice: 299,
        type: "rank",
        badge: "Power",
        discount: "57% OFF",
        power: 3,
        kit: "mythic",
        description: "The middle power rank with Mythic styling, useful commands, and helpful Season 1 perks.",
        perks: ["Mythic tag", "Bonus homes", "Weekly key", "Vault access"]
    },
    {
        id: "sakura",
        name: "Sakura",
        price: 89,
        oldPrice: 199,
        type: "rank",
        badge: "Style",
        discount: "55% OFF",
        power: 4,
        kit: "sakura",
        description: "A Japanese-themed style rank with sakura cosmetics and simple daily utility.",
        perks: ["Sakura prefix", "Pink particles", "Daily reward", "Cosmetic trail"]
    },
    {
        id: "titan",
        name: "Titan",
        price: 49,
        oldPrice: 99,
        type: "rank",
        badge: "Value",
        discount: "51% OFF",
        power: 5,
        kit: "titan",
        description: "A low-cost starter upgrade for players who want a clean rank tag and basic perks.",
        perks: ["Titan tag", "Starter kit", "Extra sethome", "Discord role"]
    },
    {
        id: "media",
        name: "Media",
        price: null,
        type: "rank",
        badge: "Creator",
        discount: "Apply",
        supportOnly: true,
        description: "Media rank is not sold directly. Creators must contact support through a Discord ticket for approval.",
        perks: ["Ticket approval", "Media tag", "Creator support", "Discord highlight"]
    },
    {
        id: "panda-crate",
        name: "Panda Crate",
        price: 39,
        oldPrice: 79,
        type: "crate",
        badge: "Monthly",
        discount: "51% OFF",
        description: "Open a themed crate with Season 1 rewards, cosmetics, keys, and surprise loot.",
        perks: ["5 crate keys", "Rare cosmetics", "Money rewards", "Season loot"]
    },
    {
        id: "aura-boost",
        name: "Aura Boost",
        price: 29,
        oldPrice: 59,
        type: "boost",
        badge: "Progress",
        discount: "51% OFF",
        description: "Give your grind a faster start with a focused aura progression boost.",
        perks: ["Skill boost", "Grind bonus", "Starter resources", "Progress perks"]
    }
];

const productGrid = document.getElementById("store-products");
const filterButtons = document.querySelectorAll(".store-filter");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-btn");
const ignInput = document.getElementById("minecraft-name");
const copyIpButton = document.getElementById("copy-store-ip");
const particleWrap = document.getElementById("store-particles");
const storePopup = document.getElementById("store-popup");
const popupShopButton = document.getElementById("popup-shop-btn");
const kitPreview = document.getElementById("kit-preview");
const cart = new Map();

function formatPrice(price) {
    if (price === null) {
        return "Ticket";
    }

    return `Rs ${price}`;
}

function renderProducts(filter = "all") {
    const visibleProducts = filter === "all"
        ? products
        : products.filter(product => product.type === filter);

    productGrid.innerHTML = visibleProducts.map(product => `
        <article class="store-product ${product.power === 1 ? "featured-deal" : ""} ${product.supportOnly ? "support-product" : ""}" data-type="${product.type}" data-id="${product.id}" tabindex="0">
            <div class="sale-flag">${product.discount || "SALE"}</div>
            <div class="product-topline">
                <span>${product.badge}</span>
                <div class="price-stack">
                    ${product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del>` : ""}
                    <strong>${formatPrice(product.price)}</strong>
                </div>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <ul>
                ${product.perks.map(perk => `<li>${perk}</li>`).join("")}
            </ul>
            <div class="product-actions">
                <button type="button" data-action="preview" data-id="${product.id}">Preview</button>
                ${
                    product.supportOnly
                        ? `<button type="button" data-action="ticket" data-id="${product.id}">Open Ticket</button>`
                        : `<button type="button" data-action="add" data-id="${product.id}">Add</button>`
                }
            </div>
        </article>
    `).join("");
}

function setPreview(product) {
    document.getElementById("preview-title").textContent = `${product.name} ${product.type === "rank" ? "Rank" : ""}`.trim();
    document.getElementById("preview-description").textContent = product.description;
    document.getElementById("preview-price").textContent = formatPrice(product.price);
    document.getElementById("preview-type").textContent = product.supportOnly
        ? "Ticket"
        : product.type.charAt(0).toUpperCase() + product.type.slice(1);
    document.getElementById("preview-deal").textContent = product.discount || "Live";
    renderPreviewPanel(product);
}

function getItemType(itemId) {
    if (itemId.includes("sword") || itemId.includes("spear") || itemId.includes("mace") || itemId.includes("trident")) {
        return "weapon";
    }

    if (itemId.includes("pickaxe") || itemId.includes("axe") || itemId.includes("shovel")) {
        return "tool";
    }

    if (itemId.includes("helmet") || itemId.includes("chestplate") || itemId.includes("leggings") || itemId.includes("boots") || itemId.includes("shield")) {
        return "armor";
    }

    if (itemId.includes("diamond")) {
        return "gem";
    }

    if (itemId.includes("apple") || itemId.includes("beef") || itemId.includes("carrot")) {
        return "food";
    }

    return "utility";
}

function renderItemTooltip(item) {
    const enchants = item.enchants.length
        ? item.enchants.map(enchant => `<li>${enchant}</li>`).join("")
        : "<li>No enchantments</li>";
    const lore = item.lore ? `<em>${item.lore}</em>` : "";

    return `
        <div class="item-tooltip" role="tooltip">
            <strong>${item.name}</strong>
            <span>${item.id}</span>
            <span>Amount: ${item.count}</span>
            ${lore}
            <ul>${enchants}</ul>
        </div>
    `;
}

function renderKitPreview(title, items, theme = "panda") {
    const slotItems = [...items];

    while (slotItems.length < 27) {
        slotItems.push(null);
    }

    kitPreview.innerHTML = `
        <div class="shulker-ui ${theme}-shulker" aria-label="${title} shulker preview">
            <div class="shulker-title">
                <span>${title}</span>
                <strong>27 Slots</strong>
            </div>
            <div class="inventory-grid">
                ${slotItems.map(item => item ? `
                    <div class="inventory-slot item-${getItemType(item.id)}" role="button" tabindex="0" aria-label="${item.name}, amount ${item.count}">
                        <span class="item-icon ${item.image ? "has-image" : ""} ${item.size ? `is-${item.size}` : ""}">
                            ${item.image ? `<img src="${item.image}" alt="">` : item.icon}
                        </span>
                        ${item.count > 1 ? `<span class="item-count">${item.count}</span>` : ""}
                        ${renderItemTooltip(item)}
                    </div>
                ` : `
                    <div class="inventory-slot empty-slot" aria-hidden="true"></div>
                `).join("")}
            </div>
            <p class="shulker-hint">Hover or focus an item to view its properties.</p>
        </div>
    `;
}

function renderPreviewPanel(product) {
    if (product.kit === "panda") {
        renderKitPreview("Panda Kit", pandaKitItems, "panda");
        return;
    }

    if (product.kit === "shogun") {
        renderKitPreview("Shogun Kit", shogunKitItems, "shogun");
        return;
    }

    if (product.kit === "mythic") {
        renderKitPreview("Mythic Kit", mythicKitItems, "mythic");
        return;
    }

    if (product.kit === "sakura") {
        renderKitPreview("Sakura Kit", sakuraKitItems, "sakura");
        return;
    }

    if (product.kit === "titan") {
        renderKitPreview("Titan Kit", titanKitItems, "titan");
        return;
    }

    kitPreview.innerHTML = `
        <div class="minecraft-card">
            <span id="preview-badge">${product.badge.toUpperCase()}</span>
            <img src="logo.png" alt="">
            <h3 id="preview-name">${product.name}</h3>
        </div>
    `;
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product || product.supportOnly) {
        return;
    }

    const current = cart.get(product.id) || { product, quantity: 0 };
    current.quantity += 1;
    cart.set(product.id, current);
    updateCart();
}

function removeFromCart(productId) {
    cart.delete(productId);
    updateCart();
}

function updateCart() {
    const entries = Array.from(cart.values());
    const count = entries.reduce((sum, item) => sum + item.quantity, 0);
    const total = entries.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);
    checkoutButton.disabled = entries.length === 0;

    if (entries.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">No packages selected yet.</p>';
        return;
    }

    cartItems.innerHTML = entries.map(({ product, quantity }) => `
        <div class="cart-line">
            <div>
                <strong>${product.name}</strong>
                <span>${quantity} x ${formatPrice(product.price)}</span>
            </div>
            <button type="button" aria-label="Remove ${product.name}" data-remove="${product.id}">&times;</button>
        </div>
    `).join("");
}

function copyStoreIp() {
    const originalText = copyIpButton.textContent;

    const markCopied = () => {
        copyIpButton.textContent = "COPIED";

        setTimeout(() => {
            copyIpButton.textContent = originalText;
        }, 1800);
    };

    if (navigator.clipboard) {
        navigator.clipboard.writeText(serverIp).then(markCopied);
        return;
    }

    const field = document.createElement("textarea");
    field.value = serverIp;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    document.body.removeChild(field);
    markCopied();
}

function checkout() {
    const entries = Array.from(cart.values());

    if (entries.length === 0) {
        return;
    }

    const username = ignInput.value.trim() || "IGN not entered";
    const order = entries
        .map(({ product, quantity }) => `${quantity}x ${product.name}`)
        .join(", ");
    const total = cartTotal.textContent;
    const message = encodeURIComponent(`Store order for ${username}: ${order}. Total: ${total}`);

    window.open(`https://discord.gg/f86EzcGVyY?order=${message}`, "_blank");
}

function createStoreParticles() {
    const types = ["spark", "dust", "shard"];

    for (let i = 0; i < 54; i++) {
        const particle = document.createElement("span");
        const type = types[Math.floor(Math.random() * types.length)];
        const size = type === "shard" ? Math.random() * 12 + 10 : Math.random() * 5 + 2;

        particle.className = `particle ${type}`;
        particle.style.width = `${size}px`;
        particle.style.height = type === "shard" ? `${Math.random() * 2 + 8}px` : `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
        particle.style.animationDuration = `${Math.random() * 12 + 8}s`;
        particle.style.animationDelay = `${Math.random() * -14}s`;
        particleWrap.appendChild(particle);
    }
}

function openStorePopup() {
    if (!storePopup) {
        return;
    }

    storePopup.classList.add("is-open");
    storePopup.setAttribute("aria-hidden", "false");
    document.body.classList.add("popup-open");
}

function closeStorePopup() {
    if (!storePopup) {
        return;
    }

    storePopup.classList.remove("is-open");
    storePopup.setAttribute("aria-hidden", "true");
    document.body.classList.remove("popup-open");
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("is-active"));
        button.classList.add("is-active");
        renderProducts(button.dataset.filter);
    });
});

productGrid.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const product = products.find(item => item.id === button.dataset.id);

    if (button.dataset.action === "preview" && product) {
        setPreview(product);
        document.getElementById("rank-preview").scrollIntoView({ behavior: "smooth", block: "center" });
    }

    if (button.dataset.action === "add") {
        addToCart(button.dataset.id);
    }

    if (button.dataset.action === "ticket") {
        window.open(ticketChannelLink, "_blank");
    }
});

cartItems.addEventListener("click", event => {
    const button = event.target.closest("button[data-remove]");

    if (button) {
        removeFromCart(button.dataset.remove);
    }
});

copyIpButton.addEventListener("click", copyStoreIp);
checkoutButton.addEventListener("click", checkout);

document.querySelectorAll("[data-popup-close]").forEach(button => {
    button.addEventListener("click", closeStorePopup);
});

if (popupShopButton) {
    popupShopButton.addEventListener("click", () => {
        closeStorePopup();
        document.getElementById("packages").scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && storePopup && storePopup.classList.contains("is-open")) {
        closeStorePopup();
    }
});

window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 18px 44px rgba(0,0,0,.38)";
        navbar.style.background = "rgba(5,10,15,.86)";
    } else {
        navbar.style.boxShadow = "none";
        navbar.style.background = "rgba(5,10,15,.72)";
    }
});

renderProducts();
setPreview(products[0]);
updateCart();
createStoreParticles();

window.setTimeout(openStorePopup, 650);
