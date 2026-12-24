import { n as e, r as t, t as n } from "./index-Bpqcx_79.js";
var r = t(e(), 1),
  i = [`z`, `x`, `c`, `v`],
  a = [
    {
      id: `fire`,
      name: `FIRE`,
      awakenedName: `LAVA`,
      cost: 10,
      color: `#f07846`,
      baseMoves: [`EMBER SHOT`, `BLAZE RING`, `FIRESTEP`, `INFERNO`],
      awakeMoves: [`MAGMA LANCE`, `ERUPTION`, `LAVA SKIN`, `VOLCANIC HEART`],
      moveCosts: [10, 20, 30, 40],
    },
    {
      id: `ice`,
      name: `ICE`,
      awakenedName: `SNOW`,
      cost: 10,
      color: `#80c9e8`,
      baseMoves: [`FROST NEEDLE`, `SNOW SQUALL`, `ICE WALL`, `GLACIAL PRISON`],
      awakeMoves: [`ABSOLUTE ZERO`, `BLIZZARD`, `PERMAFROST`, `WHITEOUT`],
      moveCosts: [10, 20, 30, 40],
    },
    {
      id: `nature`,
      name: `NATURE`,
      awakenedName: `FOREST`,
      cost: 15,
      color: `#68a76c`,
      baseMoves: [`THORN SEED`, `ROOT SNARE`, `RENEWAL`, `WILDSURGE`],
      awakeMoves: [`ANCIENT SPEAR`, `OVERGROWTH`, `HEARTWOOD`, `WORLD TREE`],
      moveCosts: [15, 25, 35, 45],
    },
    {
      id: `water`,
      name: `WATER`,
      awakenedName: `OCEAN`,
      cost: 15,
      color: `#4b9fe0`,
      baseMoves: [`WATER JET`, `RIPTIDE`, `MIST VEIL`, `TIDAL CRASH`],
      awakeMoves: [`ABYSSAL STREAM`, `MAELSTROM`, `OCEAN VEIL`, `TSUNAMI`],
      moveCosts: [15, 25, 35, 45],
    },
    {
      id: `light`,
      name: `LIGHT`,
      awakenedName: `STAR`,
      cost: 20,
      color: `#f4d777`,
      baseMoves: [`SUNRAY`, `FLASHBANG`, `DAWNSHIELD`, `BLINK`],
      awakeMoves: [`STARPIERCER`, `SUPERNOVA`, `SOLAR AEGIS`, `CONSTELLATION`],
      moveCosts: [20, 30, 40, 50],
    },
    {
      id: `dark`,
      name: `DARK`,
      awakenedName: `VOID`,
      cost: 20,
      color: `#a18bd3`,
      baseMoves: [`NIGHT ORB`, `GRAVITY WELL`, `SOUL SIPHON`, `SHADOW STEP`],
      awakeMoves: [`VOID BOLT`, `SINGULARITY`, `ECLIPSE DRAIN`, `ABYSS WALK`],
      moveCosts: [20, 30, 40, 50],
    },
    {
      id: `poison`,
      name: `POISON`,
      awakenedName: `TOXIN`,
      cost: 30,
      color: `#9ec84e`,
      baseMoves: [`VENOM DART`, `MIRE CLOUD`, `ANTIDOTE`, `PLAGUE BLOOM`],
      awakeMoves: [`TOXIN NEEDLE`, `BLACK FOG`, `PURGE`, `CONTAGION`],
      moveCosts: [30, 40, 50, 60],
    },
    {
      id: `electric`,
      name: `ELECTRIC`,
      awakenedName: `VOLTAGE`,
      cost: 40,
      color: `#f4cf54`,
      baseMoves: [`ARC BOLT`, `CHAIN LIGHTNING`, `STATIC DASH`, `THUNDERCLAP`],
      awakeMoves: [`RAILGUN`, `OVERLOAD`, `LIGHTNING RUSH`, `STORMFRONT`],
      moveCosts: [35, 45, 55, 65],
    },
    {
      id: `crystal`,
      name: `CRYSTAL`,
      awakenedName: `EMERALD`,
      cost: 50,
      color: `#61c9a2`,
      baseMoves: [`SHARD FLICK`, `PRISM BURST`, `GEODE GUARD`, `SHATTERLINE`],
      awakeMoves: [
        `DIAMOND SPEAR`,
        `PRISMATIC RUIN`,
        `FORTRESS CORE`,
        `WORLD SPLITTER`,
      ],
      moveCosts: [40, 50, 60, 70],
    },
    {
      id: `metal`,
      name: `METAL`,
      awakenedName: `STEEL`,
      cost: 55,
      color: `#aeb8c5`,
      baseMoves: [
        `IRON NEEDLE`,
        `ORBITAL BLADES`,
        `FORGE ARMOR`,
        `MAGNETIC CRUSH`,
      ],
      awakeMoves: [
        `CANNON SPIKE`,
        `SHRAPNEL STORM`,
        `TITAN PLATING`,
        `POLARITY COLLAPSE`,
      ],
      moveCosts: [45, 55, 65, 75],
    },
    {
      id: `blood`,
      name: `BLOOD`,
      cost: 75,
      color: `#d84d5d`,
      might: 1.35,
      baseMoves: [
        `CRIMSON NEEDLE`,
        `CRIMSON WAKE`,
        `OPEN VEIN`,
        `EXSANGUINATE`,
      ],
    },
    {
      id: `time`,
      name: `TIME`,
      cost: 100,
      color: `#bda5e8`,
      might: 2.4,
      baseMoves: [`ECHO STRIKE`, `TIME SNARE`, `REWIND`, `HOURGLASS`],
    },
    {
      id: `digital`,
      name: `DIGITAL`,
      cost: 85,
      color: `#55e6df`,
      might: 1.35,
      baseMoves: [`PACKET BURST`, `MEMORY LEAK`, `FIREWALL`, `SYSTEM CRASH`],
    },
    {
      id: `wind`,
      name: `WIND`,
      awakenedName: `TEMPEST`,
      cost: 25,
      color: `#8ed9c4`,
      baseMoves: [`GUST DART`, `WHIRLING FAN`, `UPDRAFT`, `VORTEX`],
      awakeMoves: [`STORM LANCE`, `SQUALL WALL`, `ZEPHYR STEP`, `MAELSTROM`],
      moveCosts: [20, 30, 40, 50],
    },
    {
      id: `soul`,
      name: `SOUL`,
      cost: 60,
      color: `#b3a2f0`,
      baseMoves: [`ECTO BOLT`, `WAIL`, `SPIRIT VEIL`, `SOUL HARVEST`],
      forms: {
        life: {
          name: `LIFE`,
          moves: [
            `MENDING RAY`,
            `BLESSING RING`,
            `SECOND WIND`,
            `RADIANT CHORUS`,
          ],
          costs: [45, 55, 65, 75],
        },
        death: {
          name: `DEATH`,
          moves: [
            `REAPER'S TOLL`,
            `GRAVE CHILL`,
            `PHANTOM SHIFT`,
            `SOUL REAVE`,
          ],
          costs: [45, 55, 65, 75],
        },
      },
    },
    {
      id: `space`,
      name: `SPACE`,
      cost: 90,
      color: `#5d7ce8`,
      baseMoves: [`TETHER LANCE`, `MIRROR FOLD`, `SLIP`, `COLLAPSE`],
    },
    {
      id: `creation`,
      name: `CREATION`,
      cost: 70,
      color: `#e8c98a`,
      baseMoves: [`RUNE TRAP`, `FORTRESS`, `FORGE SITE`, `GENESIS`],
    },
    {
      id: `archangel`,
      name: `ARCHANGEL`,
      awakenedName: `SERAPH`,
      cost: 95,
      color: `#f3e9c6`,
      baseMoves: [`HALO BLADE`, `CHOIR`, `SANCTUARY`, `JUDGEMENT`],
      awakeMoves: [
        `SERAPH'S EDICT`,
        `HALLELUJAH`,
        `ASCENSION`,
        `FINAL VERDICT`,
      ],
      moveCosts: [50, 60, 70, 80],
    },
    {
      id: `telekinesis`,
      name: `TELEKINESIS`,
      cost: 65,
      color: `#cf7fd8`,
      might: 1.35,
      baseMoves: [`MIND GRIP`, `REPULSE`, `SHRAPNEL SHELL`, `APEX CRUSH`],
    },
    {
      id: `rubber`,
      name: `RUBBER`,
      cost: 75,
      color: `#f273b0`,
      might: 1.8,
      baseMoves: [`RUBBER BALL`, `RICOCHET`, `SPRING BACK`, `BOUNCE HOUSE`],
    },
    {
      id: `gas`,
      name: `GAS`,
      cost: 90,
      color: `#b071f0`,
      might: 1.8,
      baseMoves: [`IGNITION`, `DETONATION`, `VENT`, `FUEL AIR BOMB`],
    },
    {
      id: `silk`,
      name: `SILK`,
      awakenedName: `WEAVE`,
      cost: 45,
      color: `#e6c7d4`,
      baseMoves: [`SILK THREAD`, `WEB`, `SILKEN VEIL`, `COCOON`],
      awakeMoves: [`WEAVER'S LANCE`, `WARP`, `TAPESTRY`, `LOOM OF FATE`],
      moveCosts: [45, 55, 65, 75],
    },
    {
      id: `mystic`,
      name: `MYSTIC`,
      awakenedName: `ARCANE`,
      cost: 60,
      color: `#7c5fc4`,
      baseMoves: [`HEX BOLT`, `SIGIL`, `WARD`, `CURSE`],
      awakeMoves: [`ARCANE SPEAR`, `RUNIC PRISON`, `AEGIS RUNE`, `GRIMOIRE`],
      moveCosts: [50, 60, 70, 80],
    },
    {
      id: `duality`,
      name: `DUALITY`,
      awakenedName: `EQUILIBRIUM`,
      cost: 85,
      color: `#d9c9a8`,
      baseMoves: [`TWIN BOLT`, `BALANCE`, `MIRROR`, `ECLIPSE`],
      awakeMoves: [`PERFECT BALANCE`, `CONVERGENCE`, `TWIN AEGIS`, `EQUINOX`],
      moveCosts: [60, 70, 80, 90],
    },
    {
      id: `math`,
      name: `MATH`,
      cost: 100,
      color: `#77e4d0`,
      baseMoves: [
        `SQUARE ROOT OF 2`,
        `PI DOMAIN`,
        `ANGLED NUKE`,
        `MATHEMATICAL CREATION`,
      ],
    },
  ],
  W2 = [
    {
      id: `coral`,
      name: `CORAL`,
      world: 2,
      cost: 10,
      color: `#f27c72`,
      combatId: `crystal`,
      baseMoves: [`CORAL NEEDLE`, `REEF BURST`, `REEFGUARD`, `REEF CROWN`],
    },
    {
      id: `abyss`,
      name: `ABYSS`,
      world: 2,
      cost: 15,
      color: `#4367a8`,
      combatId: `dark`,
      baseMoves: [`DEEP ORB`, `PRESSURE WELL`, `ABYSSAL VEIL`, `HADAL CRUSH`],
      awakenedName: `TRENCH`,
      awakeMoves: [`HADAL SEEKER`, `CRUSHING DEPTHS`, `ABYSSAL FORTRESS`, `TRENCH COLLAPSE`],
      moveCosts: [25, 35, 45, 55],
    },
    {
      id: `kelp`,
      name: `KELP`,
      world: 2,
      cost: 20,
      color: `#568c63`,
      combatId: `nature`,
      baseMoves: [`KELP LASH`, `FOREST OF THE SEA`, `KELP ARMOR`, `GREEN TIDE`],
      awakenedName: `LEVIATHAN`,
      awakeMoves: [`LEVIATHAN'S REACH`, `ENTANGLING TIDE`, `SEAHEART`, `VERDANT MAELSTROM`],
      moveCosts: [30, 40, 50, 60],
    },
    {
      id: `pearl`,
      name: `PEARL`,
      world: 2,
      cost: 25,
      color: `#ead9d5`,
      combatId: `light`,
      baseMoves: [`PEARL FLASH`, `MOONLIT SHELL`, `LUSTER GUARD`, `PEARL NOVA`],
      awakenedName: `RADIANCE`,
      awakeMoves: [`LUSTROUS BEAM`, `BLINDING TIDE`, `ORBITAL SHELL`, `ABALONE NOVA`],
      moveCosts: [35, 45, 55, 65],
    },
    {
      id: `current`,
      name: `CURRENT`,
      world: 2,
      cost: 30,
      color: `#54c7c3`,
      combatId: `wind`,
      baseMoves: [`CURRENT BOLT`, `CROSSCURRENT`, `SLIPSTREAM`, `RIP CURRENT`],
      awakenedName: `TIDAL`,
      awakeMoves: [`UNDERTOW LANCE`, `CROSSWAVE`, `RIPTIDE STEP`, `TIDAL PRISM`],
      moveCosts: [40, 50, 60, 70],
    },
    {
      id: `magma`,
      name: `MAGMA`,
      world: 2,
      cost: 35,
      color: `#ef633f`,
      combatId: `fire`,
      baseMoves: [`MOLTEN SHARD`, `MAGMA RING`, `LAVA ARMOR`, `CALDERA`],
      awakenedName: `INFERNO`,
      awakeMoves: [`ERUPTION BOLT`, `MOLTEN KINGDOM`, `OBSIDIAN BULWARK`, `VOLCANO JUDGMENT`],
      moveCosts: [45, 55, 65, 75],
    },
    {
      id: `thunder`,
      name: `THUNDER`,
      world: 2,
      cost: 40,
      color: `#f2d34f`,
      combatId: `electric`,
      baseMoves: [`THUNDERBOLT`, `CHAIN STORM`, `STATIC FIELD`, `SKYFALL`],
      awakenedName: `TEMPEST`,
      awakeMoves: [`VOLT CHAIN`, `THUNDERCLAP`, `LIGHTNING AEGIS`, `GODSTORM`],
      moveCosts: [50, 60, 70, 80],
    },
    {
      id: `sand`,
      name: `SAND`,
      world: 2,
      cost: 45,
      color: `#c9a45b`,
      combatId: `wind`,
      baseMoves: [`SAND SHOT`, `DUNE SWEEP`, `DUST DEVIL`, `DESERT STORM`],
      awakenedName: `DUNE SEA`,
      awakeMoves: [`SCIMITAR FAN`, `SANDSPIN`, `MIRAGE STEP`, `BURIAL FIELD`],
      moveCosts: [55, 65, 75, 85],
    },
    {
      id: `sound`,
      name: `SOUND`,
      world: 2,
      cost: 50,
      color: `#d58bd0`,
      combatId: `wind`,
      baseMoves: [`RESONANT PULSE`, `ECHO WAVE`, `SOUND BARRIER`, `SONIC BOOM`],
      awakenedName: `RESONANCE`,
      awakeMoves: [`ECHO RING`, `SILENT NIGHTMARE`, `HARMONIC ORBIT`, `CRESCENDO`],
      moveCosts: [60, 70, 80, 90],
    },
    {
      id: `gravity`,
      name: `GRAVITY`,
      world: 2,
      cost: 55,
      color: `#8b7db8`,
      combatId: `space`,
      baseMoves: [`GRAVITY WELL`, `ORBITAL SHIFT`, `HEAVY FIELD`, `SINGULARITY`],
      awakenedName: `SINGULARITY`,
      awakeMoves: [`EVENT HORIZON`, `ORBITAL PULL`, `GRAVITY WELL`, `BLACK SUN`],
      moveCosts: [65, 75, 85, 95],
    },
    {
      id: `dream`,
      name: `DREAM`,
      world: 2,
      cost: 60,
      color: `#bf8de0`,
      combatId: `mystic`,
      baseMoves: [`DREAM DART`, `NIGHTMARE`, `LUCID MEND`, `LUCID STORM`],
      awakenedName: `LUCID`,
      awakeMoves: [`STARFALL`, `SLEEP PARALYSIS`, `DREAMWEAVER`, `SLEEPING WORLD`],
      moveCosts: [65, 75, 85, 95],
    },
    {
      id: `mirror`,
      name: `MIRROR`,
      world: 2,
      cost: 65,
      color: `#b8d5dc`,
      combatId: `duality`,
      baseMoves: [`REFLECTED BOLT`, `SHATTER IMAGE`, `SILVER GUARD`, `MIRROR WORLD`],
      awakenedName: `REFLECTION`,
      awakeMoves: [`SPLINTER LANCE`, `PRISMATIC REBOUND`, `MIRROR AEGIS`, `HALL OF FACES`],
      moveCosts: [75, 85, 95, 105],
    },
    {
      id: `rune`,
      name: `RUNE`,
      world: 2,
      cost: 70,
      color: `#c89754`,
      combatId: `mystic`,
      baseMoves: [`RUNE FLAIR`, `SIGIL STORM`, `RUNE WARD`, `ANCIENT SCRIPT`],
      awakenedName: `RUNEKEEPER`,
      awakeMoves: [`ROOT SIGIL`, `BINDING SCRIPT`, `RUNESTONE WALL`, `THOUSAND GLYPHS`],
      moveCosts: [80, 90, 100, 110],
    },
    {
      id: `meteor`,
      name: `METEOR`,
      world: 2,
      cost: 75,
      color: `#dc7157`,
      combatId: `fire`,
      baseMoves: [`METEOR SHARD`, `IMPACT ZONE`, `STARFALL GUARD`, `EXTINCTION`],
      awakenedName: `SUPERNOVA`,
      awakeMoves: [`COMET STREAK`, `ASTEROID SWEEP`, `ORBITAL IMPACT`, `CATACLYSM`],
      moveCosts: [85, 95, 105, 115],
    },
    {
      id: `dough`,
      name: `DOUGH`,
      world: 2,
      cost: 80,
      color: `#f5e6c8`,
      combatId: `nature`,
      baseMoves: [`DOUGH BARRAGE`, `STICKY SNARE`, `MOCHI ARMOR`, `DOUGH DROP`],
      awakenedName: `MOCHI`,
      awakeMoves: [`MOCHI BLAST`, `STICKY FLOOD`, `GOLDEN DOUGH`, `MOCHI METEOR`],
      moveCosts: [85, 95, 105, 115],
    },
    {
      id: `smoke`,
      name: `SMOKE`,
      world: 2,
      cost: 85,
      color: `#8b8791`,
      combatId: `gas`,
      baseMoves: [`SMOKE BOMB`, `BLINDING CLOUD`, `VANISH`, `DARKENING SKY`],
      awakenedName: `PHANTOM`,
      awakeMoves: [`SHROUDED BLAST`, `CHOKING VEIL`, `GHOST STEP`, `BLACKOUT`],
      moveCosts: [95, 105, 115, 125],
    },
    {
      id: `void`,
      name: `VOID`,
      world: 2,
      cost: 90,
      color: `#69529c`,
      combatId: `dark`,
      baseMoves: [`VOID NEEDLE`, `NULL ZONE`, `VOID SKIN`, `TOTAL ERASURE`],
      awakenedName: `OBLIVION`,
      awakeMoves: [`NULL LANCE`, `EVENT TIDE`, `VOID BASTION`, `ENDLESS NIGHT`],
      moveCosts: [100, 110, 120, 130],
    },
    {
      id: `mirage`,
      name: `MIRAGE`,
      world: 2,
      cost: 95,
      color: `#e1a56d`,
      combatId: `light`,
      baseMoves: [`AFTERIMAGE`, `FALSE HORIZON`, `SHIMMER`, `DESERT ILLUSION`],
      awakenedName: `PHANTASM`,
      awakeMoves: [`HORIZON FAN`, `DOPPELGANGER MINE`, `VANISHING ACT`, `INFINITE REFRACTION`],
      moveCosts: [105, 115, 125, 135],
    },
    {
      id: `ironwood`,
      name: `IRONWOOD`,
      world: 2,
      cost: 100,
      color: `#8e7754`,
      combatId: `metal`,
      baseMoves: [`IRONBARK DART`, `ROOTED SPIKES`, `HEARTWOOD GUARD`, `ANCIENT GROVE`],
      awakenedName: `WORLDROOT`,
      awakeMoves: [`IRONBARK SEEKER`, `WORLDROOT SNARE`, `HEARTWOOD BASTION`, `FOREST OF IRON`],
      moveCosts: [110, 120, 130, 140],
    },
    {
      id: `solar`,
      name: `SOLAR`,
      world: 2,
      cost: 105,
      color: `#f4b844`,
      combatId: `light`,
      baseMoves: [`SOLAR FLARE`, `SUNBURST`, `CORONA`, `ZENITH`],
      awakenedName: `CORONA`,
      awakeMoves: [`PHOTON RAY`, `SOLAR FLARES`, `PROMINENCE GUARD`, `TOTAL ECLIPSE`],
      moveCosts: [115, 125, 135, 145],
    },
    {
      id: `lunar`,
      name: `LUNAR`,
      world: 2,
      cost: 110,
      color: `#9faee8`,
      combatId: `ice`,
      baseMoves: [`MOON SHARD`, `LUNAR ECLIPSE`, `MOONLIGHT VEIL`, `MOONFALL`],
      awakenedName: `ECLIPSE`,
      awakeMoves: [`CRESCENT FAN`, `ECLIPSE SWEEP`, `MOONLIGHT MEND`, `DARK MOONFALL`],
      moveCosts: [120, 130, 140, 150],
    },
    {
      id: `chaos`,
      name: `CHAOS`,
      world: 2,
      cost: 115,
      color: `#dd5d87`,
      combatId: `poison`,
      baseMoves: [`CHAOS BOLT`, `ENTROPY FIELD`, `UNSTABLE FORM`, `DISORDER`],
    },
    {
      id: `order`,
      name: `ORDER`,
      world: 2,
      cost: 120,
      color: `#d9c899`,
      combatId: `archangel`,
      baseMoves: [`EDICT`, `SACRED PATTERN`, `HARMONY AEGIS`, `PERFECT LAW`],
    },
    {
      id: `prism`,
      name: `PRISM`,
      world: 2,
      cost: 125,
      color: `#bd83e3`,
      combatId: `crystal`,
      baseMoves: [`PRISM BEAM`, `SPECTRUM`, `PRISMATIC GUARD`, `RAINBOW RUIN`],
    },
    {
      id: `frost`,
      name: `FROST`,
      world: 2,
      cost: 130,
      color: `#8bd6e5`,
      combatId: `ice`,
      baseMoves: [`FROST SHARD`, `WHITEOUT`, `PERMAFROST`, `ZERO POINT`],
    },
  ],
  W3 = [
    { id: `hellfire`, name: `HELLFIRE`, color: `#ff5738`, combatId: `fire`, baseMoves: [`CINDER BOLT`, `ASHEN GRASP`, `DEMON PLATE`, `HELLFIRE ERUPTION`], awakenedName: `DEMON PAIN`, awakeMoves: [`DEMON FANG`, `PAIN CIRCLE`, `TORMENT SKIN`, `DEMONIC AGONY`], nextAwakening: { name: `AGONY`, moves: [`AGONY SPEAR`, `ENDLESS TORMENT`, `AGONIZING AEGIS`, `WORLD OF PAIN`], costs: [250, 270, 290, 310] } },
    { id: `mathematics`, name: `MATHEMATICS`, color: `#72e6d0`, combatId: `math`, baseMoves: [`IMAGINARY ZONE`, `E^(I*PI) CIRCLES`, `FACTORIAL`, `EPICYCLE BRUSH`], awakenedName: `THEOREM`, awakeMoves: [`PROOF BY FIRE`, `RECURSION`, `GOLDEN RATIO`, `ULTIMATE THEOREM`] },
    { id: `ash`, name: `ASH`, color: `#96918b`, combatId: `gas`, baseMoves: [`ASH SHARD`, `SMOLDER CLOUD`, `CINDER VEIL`, `GREY TIDE`], awakenedName: `CINDER KING`, awakeMoves: [`PYRE NEEDLE`, `FALLING EMBERS`, `PHOENIX MANTLE`, `ASHEN REIGN`] },
    { id: `lava`, name: `LAVA`, color: `#f45c27`, combatId: `fire`, baseMoves: [`MOLTEN JET`, `LAVA POOL`, `CRUST ARMOR`, `VOLCANIC WAKE`], awakenedName: `CALDERA`, awakeMoves: [`MAGMA SPEAR`, `ERUPTION FIELD`, `OBSIDIAN SKIN`, `CALDERA BREAK`] },
    { id: `soulflame`, name: `SOULFLAME`, color: `#b873ff`, combatId: `soul`, baseMoves: [`WISP SHOT`, `SPIRIT PYRE`, `ETHEREAL VEIL`, `SOULFIRE`], awakenedName: `WRAITHFIRE`, awakeMoves: [`WRAITH LANCE`, `HAUNTING FLAME`, `GHOSTLIGHT`, `SPECTRAL INFERNO`] },
    { id: `bone`, name: `BONE`, color: `#e5d7b5`, combatId: `metal`, baseMoves: [`BONE NEEDLE`, `RIB CAGE`, `MARROW GUARD`, `SKELETAL STORM`], awakenedName: `OSSUARY`, awakeMoves: [`GRAVE SPIKE`, `BONE YARD`, `DEATHLESS FRAME`, `OSSUARY RISE`] },
    { id: `demon`, name: `DEMON`, color: `#9e294b`, combatId: `dark`, baseMoves: [`HELLBOLT`, `DEMONIC GRIP`, `HORNED AEGIS`, `PITFALL`], awakenedName: `ARCHFIEND`, awakeMoves: [`ARCHFIEND CLAW`, `SIN EATER`, `INFERNAL ARMOR`, `DREAD SOVEREIGN`] },
    { id: `curse`, name: `CURSE`, color: `#8863a8`, combatId: `mystic`, baseMoves: [`HEX NEEDLE`, `WITCHMARK`, `CURSED WARD`, `DOOM SCRIPT`], awakenedName: `HEX LORD`, awakeMoves: [`RUINED SIGIL`, `MALISON`, `WITCH KING'S VEIL`, `FINAL HEX`] },
    { id: `nightmare`, name: `NIGHTMARE`, color: `#56506f`, combatId: `dream`, baseMoves: [`DREAD DART`, `NIGHT TERROR`, `SLEEPLESS VEIL`, `DARK DREAM`], awakenedName: `TERROR`, awakeMoves: [`FEAR SPIKE`, `PANIC WAVE`, `DREAD ARMOR`, `LUCID HORROR`] },
    { id: `obsidian`, name: `OBSIDIAN`, color: `#59475f`, combatId: `crystal`, baseMoves: [`GLASS SHARD`, `BLACK PRISM`, `VOLCANIC GUARD`, `SHATTER PEAK`], awakenedName: `BLACKGLASS`, awakeMoves: [`RAZOR PRISM`, `SHARDSTORM`, `MIRROR OF NIGHT`, `BLACKGLASS NOVA`] },
    { id: `plasma`, name: `PLASMA`, color: `#ff78c6`, combatId: `electric`, baseMoves: [`ION BOLT`, `PLASMA ARC`, `MAGNETIC SHELL`, `STARFALL`], awakenedName: `STARCORE`, awakeMoves: [`QUASAR LANCE`, `ION CYCLONE`, `STELLAR AEGIS`, `STARCORE COLLAPSE`] },
    { id: `brimstone`, name: `BRIMSTONE`, color: `#d0a63f`, combatId: `poison`, baseMoves: [`SULFUR DART`, `BRIMSTONE MIST`, `YELLOWSTONE SKIN`, `SULFUR BOMB`], awakenedName: `SULFURIC`, awakeMoves: [`TOXIC CRYSTAL`, `ACID RAIN`, `CORROSIVE SHELL`, `SULFURIC SEA`] },
    { id: `infernalwind`, name: `INFERNAL WIND`, color: `#dc754c`, combatId: `wind`, baseMoves: [`SCORCH GUST`, `FIRE WHIRL`, `UPDRAFT`, `ASH TORNADO`], awakenedName: `HELLSTORM`, awakeMoves: [`SCOURGE LANCE`, `BURNING WALL`, `PHOENIX STEP`, `HELLSTORM`] },
    { id: `rot`, name: `ROT`, color: `#7d9145`, combatId: `poison`, baseMoves: [`BLIGHT SEED`, `SPORE CLOUD`, `ROTTEN SHELL`, `DECAY BLOOM`], awakenedName: `DECAY`, awakeMoves: [`BLIGHT SPEAR`, `MOLDEN EARTH`, `PUTRID BASTION`, `TOTAL DECAY`] },
    { id: `phantom`, name: `PHANTOM`, color: `#a6a2c9`, combatId: `gas`, baseMoves: [`PHASE SHOT`, `HAUNTING FOG`, `VANISH`, `PHANTOM HOST`], awakenedName: `SPECTER`, awakeMoves: [`SPECTRAL BOLT`, `WRAITH CLOUD`, `GHOST WALK`, `SPECTER SWARM`] },
    { id: `war`, name: `WAR`, color: `#a8443e`, combatId: `metal`, baseMoves: [`SIEGE BOLT`, `BATTLE CRY`, `IRON FORMATION`, `RED MARCH`], awakenedName: `CONQUEROR`, awakeMoves: [`CONQUEROR'S EDGE`, `BLOOD BANNER`, `WARPLATE`, `FINAL CAMPAIGN`] },
    { id: `venom`, name: `VENOM`, color: `#86c443`, combatId: `poison`, baseMoves: [`FANG SHOT`, `VIPER NEST`, `SCALE GUARD`, `VENOM FLOOD`], awakenedName: `BASILISK`, awakeMoves: [`BASILISK GAZE`, `SERPENT SWARM`, `SCALED AEGIS`, `KING OF FANGS`] },
    { id: `rift`, name: `RIFT`, color: `#6158dd`, combatId: `space`, baseMoves: [`TEAR SHOT`, `RIFT WELL`, `PHASE SKIN`, `SPACE SPLIT`], awakenedName: `FRACTURE`, awakeMoves: [`DIMENSIONAL LANCE`, `REALITY CRACK`, `FRACTAL SHIELD`, `WORLD FRACTURE`] },
    { id: `chains`, name: `CHAINS`, color: `#b78356`, combatId: `metal`, baseMoves: [`CHAIN FLICK`, `IRON SNARE`, `LINKED GUARD`, `CHAINSTORM`], awakenedName: `HELLBOUND`, awakeMoves: [`SOUL SHACKLE`, `DRAG TO HELL`, `UNBREAKABLE LINKS`, `CHAINED ABYSS`] },
    { id: `rage`, name: `RAGE`, color: `#ed3d32`, combatId: `blood`, baseMoves: [`FURY SHOT`, `RAGE WAVE`, `BERSERKER HIDE`, `WRATH`], awakenedName: `FURY`, awakeMoves: [`FRENZY BOLT`, `BLOOD FRENZY`, `FURIOUS HEART`, `PRIMAL RAMPAGE`] },
    { id: `spirit`, name: `SPIRIT`, color: `#79d7ca`, combatId: `soul`, baseMoves: [`SPIRIT DART`, `ANCESTRAL CALL`, `SPIRIT VEIL`, `GREAT BEYOND`], awakenedName: `ANCESTRAL`, awakeMoves: [`ANCESTOR'S REACH`, `GHOST CHOIR`, `ANCESTRAL AEGIS`, `SPIRIT LEGION`] },
    { id: `thorns`, name: `THORNS`, color: `#66a85a`, combatId: `nature`, baseMoves: [`BRAMBLE SHOT`, `THORN PATCH`, `BARKSKIN`, `BRIAR SURGE`], awakenedName: `BRIARHEART`, awakeMoves: [`BRIAR LANCE`, `WILD ENTANGLE`, `THORN CROWN`, `BRIARHEART DOMAIN`] },
    { id: `famine`, name: `FAMINE`, color: `#b89c55`, combatId: `dark`, baseMoves: [`HUNGER ORB`, `WITHER FIELD`, `STARVATION VEIL`, `EMPTY FEAST`], awakenedName: `DEVOURER`, awakeMoves: [`DEVOURING BOLT`, `ENDLESS HUNGER`, `RAVENOUS HIDE`, `WORLD EATER`] },
    { id: `eruption`, name: `ERUPTION`, color: `#ff8b38`, combatId: `fire`, baseMoves: [`MAGMA BURST`, `FAULT LINE`, `VOLCANIC SHELL`, `MOUNTAIN ROAR`], awakenedName: `CATACLYSM`, awakeMoves: [`TECTONIC SPEAR`, `FIRESTORM`, `MANTLE ARMOR`, `CATACLYSM`] },
    { id: `abyssalflame`, name: `ABYSSAL FLAME`, color: `#5c4ba7`, combatId: `dark`, baseMoves: [`DARKFIRE BOLT`, `BLACK FLAME`, `VOID EMBER`, `ABYSS IGNITION`], awakenedName: `BLACKFLAME`, awakeMoves: [`NETHER LANCE`, `DARK SUN`, `VOID AEGIS`, `BLACKFLAME ECLIPSE`] },
    { id: `relic`, name: `RELIC`, color: `#c7a86a`, combatId: `creation`, baseMoves: [`ANCIENT SEAL`, `RELIC FIELD`, `GOLDEN WARD`, `LOST EMPIRE`] },
    { id: `dragon`, name: `DRAGON`, color: `#c9493b`, combatId: `fire`, baseMoves: [`WYRMFIRE`, `DRAGON'S BREATH`, `SCALED GUARD`, `SKYFALL`]},
    { id: `plague`, name: `PLAGUE`, color: `#829645`, combatId: `poison`, baseMoves: [`PESTILENCE`, `PLAGUE CLOUD`, `VIRULENT VEIL`, `BLACK DEATH`] },
    { id: `eclipse`, name: `ECLIPSE`, color: `#695271`, combatId: `light`, baseMoves: [`SHADOW RAY`, `DARKENING`, `UMBRA GUARD`, `TOTALITY`] },
    { id: `titan`, name: `TITAN`, color: `#8e7964`, combatId: `metal`, baseMoves: [`TITAN FIST`, `QUAKE`, `STONE SKIN`, `COLOSSUS FALL`] },
  ].map((element, index) => ({
    ...element,
    world: 3,
    cost: element.id === `mathematics` ? 150 : 130 + index * 5,
    moveCosts: [150 + index * 5, 160 + index * 5, 170 + index * 5, 180 + index * 5],
  })),
  W4 = [
    { id: `aether`, name: `AETHER`, color: `#9edcf5`, combatId: `space`, baseMoves: [`AETHER LANCE`, `ETHER CURRENT`, `CELESTIAL VEIL`, `SKYBREAK`], awakenedName: `ETHERION`, awakeMoves: [`ETHER SPEAR`, `STARWIND`, `ASTRAL AEGIS`, `ETHER STORM`], nextAwakening: { name: `PRIMORDIAL AETHER`, moves: [`PRIME LANCE`, `INFINITE CURRENT`, `ORIGIN VEIL`, `ETHERBIRTH`], costs: [320, 340, 360, 380] } },
    { id: `starlight`, name: `STARLIGHT`, color: `#fff0a8`, combatId: `light`, baseMoves: [`STAR RAY`, `FALLING LIGHT`, `LUMINOUS WARD`, `CONSTELLATION`], awakenedName: `STARBRIGHT`, awakeMoves: [`NOVA BEAM`, `SOLAR FLARE`, `STELLAR AEGIS`, `MILKY WAY`], nextAwakening: { name: `SUPREME STAR`, moves: [`SUPERNOVA RAY`, `GALAXY FIRE`, `ETERNAL LIGHT`, `STARFALL ETERNITY`], costs: [325, 345, 365, 385] } },
    { id: `comet`, name: `COMET`, color: `#83d8ed`, combatId: `wind`, baseMoves: [`COMET SHARD`, `TAILSPIN`, `ICE TRAIL`, `ORBITAL IMPACT`], awakenedName: `COMET KING`, awakeMoves: [`COMET SPEAR`, `METEOR SHOWER`, `COSMIC ARMOR`, `PERIHELION`], nextAwakening: { name: `ETERNAL COMET`, moves: [`HYPERSONIC TAIL`, `STARSTORM`, `INFINITE ORBIT`, `COMET ETERNITY`], costs: [330, 350, 370, 390] } },
    { id: `nova`, name: `NOVA`, color: `#ff9b80`, combatId: `fire`, baseMoves: [`NOVA BOLT`, `SOLAR ERUPTION`, `FLARE GUARD`, `STARBURST`], awakenedName: `SUPERNOVA`, awakeMoves: [`CORE BLAST`, `RADIANT BURST`, `FUSION SHELL`, `SUPERNOVA WAVE`], nextAwakening: { name: `HYPERNOVA`, moves: [`COLLAPSING STAR`, `GALACTIC ERUPTION`, `INFINITE FUSION`, `HYPERNOVA`], costs: [335, 355, 375, 395] } },
    { id: `constellation`, name: `CONSTELLATION`, color: `#b8a8ff`, combatId: `mystic`, baseMoves: [`ORION BOLT`, `STAR MAP`, `CELESTIAL GUARD`, `GREAT BEAR`], awakenedName: `ZODIAC`, awakeMoves: [`ZODIAC SPEAR`, `STARWEAVER`, `COSMIC MANTLE`, `TWELVE SIGNS`], nextAwakening: { name: `ASTRAL ZODIAC`, moves: [`HEAVENLY AXIS`, `NIGHT SKY`, `UNIVERSAL SIGIL`, `ZODIAC CROWN`], costs: [340, 360, 380, 400] } },
    { id: `cosmos`, name: `COSMOS`, color: `#8176d9`, combatId: `space`, baseMoves: [`COSMIC DART`, `NEBULA WELL`, `VOID SHIELD`, `UNIVERSE`], awakenedName: `UNIVERSAL`, awakeMoves: [`GALAXY LANCE`, `DARK MATTER`, `COSMIC BARRIER`, `BIG BANG`], nextAwakening: { name: `OMNIVERSE`, moves: [`REALITY SPEAR`, `ENDLESS GALAXY`, `CREATION AEGIS`, `OMNIVERSE`], costs: [345, 365, 385, 405] } },
    { id: `aurora`, name: `AURORA`, color: `#72e8c1`, combatId: `light`, baseMoves: [`AURORA SHARD`, `POLAR LIGHTS`, `GLACIAL GLOW`, `SKY RIBBON`], awakenedName: `AUSTRALIS`, awakeMoves: [`BOREAL SPEAR`, `DANCING SKY`, `PRISMATIC VEIL`, `AURORA STORM`], nextAwakening: { name: `CELESTIAL AUSTRALIS`, moves: [`NORTH STAR`, `SOLAR WINDS`, `HEAVEN'S CURTAIN`, `WORLD OF LIGHT`], costs: [350, 370, 390, 410] } },
    { id: `seraph`, name: `SERAPH`, color: `#ffd89a`, combatId: `soul`, baseMoves: [`SERAPH BOLT`, `WINGBEAT`, `GOLDEN WARD`, `HEAVENFALL`], awakenedName: `ARCHSERAPH`, awakeMoves: [`DIVINE SPEAR`, `SIXFOLD FLAME`, `ANGELIC AEGIS`, `CHOIR OF STARS`], nextAwakening: { name: `SERAPHIM`, moves: [`JUDGMENT OF LIGHT`, `WINGS OF CREATION`, `ETERNAL SANCTUARY`, `SERAPHIM'S WRATH`], costs: [355, 375, 395, 415] } },
    { id: `zenith`, name: `ZENITH`, color: `#ffcf6d`, combatId: `electric`, baseMoves: [`ZENITH ARC`, `HIGH NOON`, `RADIANT SHELL`, `APEX`], awakenedName: `APOGEE`, awakeMoves: [`APOGEE STRIKE`, `SOLAR CROWN`, `GOLDEN HORIZON`, `MIDDAY STAR`], nextAwakening: { name: `INFINITE ZENITH`, moves: [`PEAK OF HEAVEN`, `ENDLESS DAY`, `UNTOUCHABLE SUN`, `ZENITH ETERNAL`], costs: [360, 380, 400, 420] } },
    { id: `genesis`, name: `GENESIS`, color: `#e5aaff`, combatId: `creation`, baseMoves: [`FIRST SPARK`, `ORIGIN FIELD`, `GENESIS GUARD`, `NEW WORLD`], awakenedName: `CREATION`, awakeMoves: [`ORIGIN SPEAR`, `FIRST DAWN`, `PRIMORDIAL SHELL`, `WORLDMAKER`], nextAwakening: { name: `ETERNAL GENESIS`, moves: [`BEGINNING AND END`, `UNMAKE`, `REMAKE`, `INFINITE CREATION`], costs: [365, 385, 405, 425] } },
    { id: `dawn`, name: `DAWN`, color: `#ffb88a`, combatId: `light`, baseMoves: [`DAWN RAY`, `MORNING STAR`, `SUNRISE VEIL`, `FIRST LIGHT`], awakenedName: `SUNRISE`, awakeMoves: [`DAYBREAK LANCE`, `GOLDEN HOUR`, `RADIANT GUARD`, `BREAK OF DAY`] },
    { id: `dusk`, name: `DUSK`, color: `#8877c9`, combatId: `dark`, baseMoves: [`DUSK BOLT`, `TWILIGHT FOG`, `EVENING VEIL`, `LAST LIGHT`], awakenedName: `TWILIGHT`, awakeMoves: [`GLOAMING SPEAR`, `VIOLET HOUR`, `SHADOW AEGIS`, `NIGHTFALL`] },
    { id: `moonstone`, name: `MOONSTONE`, color: `#c6d9ee`, combatId: `crystal`, baseMoves: [`LUNAR SHARD`, `MOONSTONE RING`, `SILVER SHELL`, `LUNAR CASCADE`], awakenedName: `SELENITE`, awakeMoves: [`SELENE SPEAR`, `MOON PHASE`, `PEARL AEGIS`, `LUNAR ECLIPSE`] },
    { id: `uni`, name: `UNI`, color: `#d8a6e8`, combatId: `mystic`, baseMoves: [`UNICORN BOLT`, `RAINBOW RUSH`, `PRISM GUARD`, `UNICORN CHARGE`], awakenedName: `UNICORN`, awakeMoves: [`RAINBOW LANCE`, `MYTHIC GALLOP`, `PRISMATIC AEGIS`, `CELESTIAL STAMPEDE`] },
    { id: `orbit`, name: `ORBIT`, color: `#6cb9db`, combatId: `space`, baseMoves: [`ORBITAL SHOT`, `RING FIELD`, `SATELLITE GUARD`, `ELLIPSE`], awakenedName: `KEPLER`, awakeMoves: [`KEPLER LANCE`, `GRAVITY SLING`, `PLANETARY AEGIS`, `ORBITAL DECAY`] },
    { id: `quasar`, name: `QUASAR`, color: `#f07ad3`, combatId: `electric`, baseMoves: [`QUASAR PULSE`, `JET STREAM`, `ACCRETION DISK`, `RADIO BURST`], awakenedName: `MAGNETAR`, awakeMoves: [`MAGNETAR BEAM`, `PULSAR JET`, `SINGULARITY SHELL`, `QUASAR FLARE`] },
    { id: `pulsar`, name: `PULSAR`, color: `#8ce9fb`, combatId: `electric`, baseMoves: [`PULSE BOLT`, `BEACON WAVE`, `NEUTRON SHELL`, `RAPID ROTATION`], awakenedName: `NEUTRON STAR`, awakeMoves: [`NEUTRON LANCE`, `BEACON STORM`, `DENSE CORE`, `PULSAR NOVA`] },
    { id: `celestial`, name: `CELESTIAL`, color: `#eee2ff`, combatId: `light`, baseMoves: [`HEAVENLY BOLT`, `CELESTIAL RING`, `SKYWARD WARD`, `FIRMAMENT`], awakenedName: `EMPYREAN`, awakeMoves: [`EMPYREAN SPEAR`, `HEAVEN'S GATE`, `ETERNAL SKY`, `CELESTIAL ASCENT`] },
    { id: `lunarflare`, name: `LUNAR FLARE`, color: `#dbb8ff`, combatId: `dark`, baseMoves: [`MOONFIRE BOLT`, `LUNAR FLAME`, `ECLIPSE VEIL`, `NIGHT SUN`], awakenedName: `MOONFIRE`, awakeMoves: [`MOONFIRE SPEAR`, `SILVER INFERNO`, `LUNAR AEGIS`, `DARK MOON`] },
    { id: `starforge`, name: `STARFORGE`, color: `#eeb777`, combatId: `metal`, baseMoves: [`STARFORGE HAMMER`, `COSMIC ANVIL`, `FORGED SHELL`, `MOLTEN STAR`], awakenedName: `ASTRAL FORGE`, awakeMoves: [`STELLAR HAMMER`, `SUPERNOVA ANVIL`, `ORBITAL ARMOR`, `FORGE OF WORLDS`] },
    { id: `lightyear`, name: `LIGHTYEAR`, color: `#f6ef84`, combatId: `wind`, baseMoves: [`LIGHTSPEED DART`, `PHOTON WAKE`, `RADIANT SHIELD`, `DISTANT STAR`], awakenedName: `PHOTON`, awakeMoves: [`PHOTON LANCE`, `LIGHTSPEED`, `WAVEFORM AEGIS`, `ENDLESS DISTANCE`] },
    { id: `astrolabe`, name: `ASTROLABE`, color: `#b2d8d1`, combatId: `mystic`, baseMoves: [`BRASS STAR`, `ORRERY`, `NAVIGATOR'S VEIL`, `CELESTIAL FIX`], awakenedName: `NAVIGATOR`, awakeMoves: [`POLAR LANCE`, `STAR PATH`, `ARMILLARY GUARD`, `TRUE NORTH`] },
    { id: `firmament`, name: `FIRMAMENT`, color: `#8ba8d5`, combatId: `crystal`, baseMoves: [`SKY SHARD`, `DOME OF STARS`, `HEAVENLY SHELL`, `BLUE VAULT`], awakenedName: `SKYFATHER`, awakeMoves: [`VAULTBREAKER`, `STAR CEILING`, `HEAVEN'S ARMOR`, `ENDLESS FIRMAMENT`] },
    { id: `horizon`, name: `HORIZON`, color: `#f59d8f`, combatId: `fire`, baseMoves: [`HORIZON BOLT`, `SUNSET WAVE`, `GLOWING EDGE`, `FAR SHORE`], awakenedName: `EVENTIDE`, awakeMoves: [`EVENTIDE SPEAR`, `RED SKY`, `LAST LIGHT AEGIS`, `BEYOND THE HORIZON`] },
    { id: `spectrality`, name: `SPECTRALITY`, color: `#7366a8`, combatId: `soul`, baseMoves: [`SPECTRAL BOLT`, `PHANTOM ORBIT`, `PHASE VEIL`, `SPIRIT HORIZON`], awakenedName: `SPECTRAL FORM`, awakeMoves: [`WRAITH LANCE`, `ETHEREAL STORM`, `PHANTOM AEGIS`, `SPECTRALITY SURGE`] },
    { id: `meteorite`, name: `METEORITE`, color: `#b8755e`, combatId: `metal`, baseMoves: [`IRON METEOR`, `IMPACT CRATER`, `STONE SHIELD`, `BURNING TRAIL`] },
    { id: `chemistry`, name: `CHEMISTRY`, color: `#8dbf72`, combatId: `poison`, baseMoves: [`REAGENT SHOT`, `ACID RAIN`, `MOLECULAR SHIELD`, `REACTION CHAIN`] },
    { id: `satellite`, name: `SATELLITE`, color: `#8ca9b9`, combatId: `electric`, baseMoves: [`SIGNAL SHOT`, `ORBITAL SCAN`, `TELEMETRY SHIELD`, `REENTRY`] },
    { id: `stardust`, name: `STARDUST`, color: `#d2b8a2`, combatId: `gas`, baseMoves: [`DUST CLOUD`, `STAR TRAIL`, `NEBULA SHELL`, `COSMIC DRIFT`] },
    { id: `voidstar`, name: `VOID STAR`, color: `#615279`, combatId: `dark`, baseMoves: [`VOID SPARK`, `BLACK SUN`, `DARK MATTER VEIL`, `STARLESS NIGHT`] },
  ].map((element, index) => ({
    ...element,
    world: 4,
    cost: 180 + index * 10,
    moveCosts: [210 + index * 5, 220 + index * 5, 230 + index * 5, 240 + index * 5],
  })),
  W5_MOVESETS = {
    sanguine: {
      base: [`VEINLANCE`, `BLOOD LEVY`, `CLOT ARMOR`, `HEARTSTOP`],
      awake: [`HEMOGENESIS`, `RED THRONE`, `COAGULANT SHELL`, `LIFEBREAK`],
      final: [`PRIMORDIAL VEIN`, `FIRST TRANSFUSION`, `CRIMSON AEGIS`, `WORLD PULSE`],
    },
    bloodmoon: {
      base: [`UMBRAL MOON`, `SILVER TIDE`, `NIGHT VEIL`, `ECLIPSE BITE`],
      awake: [`LUNAR SHADOW`, `MOONLESS SKY`, `SILVERED LIGHT`, `TOTAL ECLIPSE`],
      final: [`DARK SUPERMOON`, `PERIGEE SHIFT`, `DARKSIDE CROWN`, `MOON-EATER`],
    },
    heartfire: {
      base: [`IGNITE THE CORE`, `FURNACE FLARE`, `EMBERGUARD`, `FURNACE BEAT`],
      awake: [`CORONA COMET`, `PYRE SURGE`, `CINDER CORE`, `SUNCORE DETONATION`],
      final: [`INFERNAL ENGINE`, `SOLAR ERUPTION`, `ETERNAL COAL`, `SUNCORE NOVA`],
    },
    veinweaver: {
      base: [`THREAD NEEDLE`, `ROOT SNARE`, `WOVEN WARD`, `THREAD TAPESTRY`],
      awake: [`SOVEREIGN STITCH`, `RUNIC LATTICE`, `MYSTIC LOOM`, `FATEBIND`],
      final: [`WORLDROOT WEAVE`, `INFINITE THREAD`, `FATE DESTINY`, `REALITY TAPESTRY`],
    },
    lifeblood: {
      base: [`VITAL SPROUT`, `ROOT SURGE`, `NOURISHING BARK`, `GROVE AWAKENING`],
      awake: [`VERDANT BLOOM`, `ANCESTRAL ROOTS`, `HEARTWOOD SANCTUARY`, `GARDEN OF LIFE`],
      final: [`WORLD TREE BLOOM`, `EVERGREEN SURGE`, `PRIMAL RESTORATION`, `THE LIVING WORLD`],
    },
    hemomancer: {
      base: [`RITUAL SPARK`, `ARCANE SIGIL`, `WITCHLIGHT WARD`, `VESSEL HEX`],
      awake: [`MYSTIC HEX`, `WITCH COVEN`, `RUNE OF RUIN`, `ARCHMAGE'S RITE`],
      final: [`EMPEROR'S DECREE`, `RUNEBIND CURSE`, `ARCANE GRIMOIRE`, `THOUSAND-GLYPH SPELL`],
    },
    redshift: {
      base: [`QUASAR RAIL`, `CHROMATIC DASH`, `LIGHTSPEED CHARGE`, `PHOTON FLASH`],
      awake: [`PULSAR SLINGSHOT`, `LIGHT-CURVE`, `NEUTRON ARMOR`, `QUASAR BREAK`],
      final: [`EVENT-HORIZON RUN`, `INFINITE ACCELERATION`, `STARCORE DEFLECTOR`, `QUASAR COLLAPSE`],
    },
    bloodstorm: {
      base: [`GALE GUST`, `RAZOR SQUALL`, `CYCLONE SHEAR`, `TEMPEST VEIL`],
      awake: [`THUNDER MONSOON`, `TORNADO OF TEETH`, `STORMWALL`, `HURRICANE'S EYE`],
      final: [`SKY APOCALYPSE`, `ENDLESS VORTEX`, `EYE OF THE TEMPEST`, `SKY-SPLITTING GALE`],
    },
    crimson: {
      base: [`SOVEREIGN EDGE`, `ROYAL DECREE`, `GOLDEN BASTION`, `KING'S FALL`],
      awake: [`SOVEREIGN STRIKE`, `GRAND CORONATION`, `CROWN OF THORNS`, `EMPIRE'S END`],
      final: [`ETERNAL SOVEREIGN`, `DYNASTY ASCENDANT`, `THRONE ETERNAL`, `LAST DYNASTY`],
    },
    scarlet: {
      base: [`SOLAR NEEDLE`, `FLARE FAN`, `SUNFIRE`, `SUNSET LASH`],
      awake: [`SOLAR SPEAR`, `DAZZLING AFTERGLOW`, `BURNING PETALS`, `GOLDEN HORIZON`],
      final: [`SOLAR SUPERNOVA`, `INFINITE SUNSET`, `PHOENIX BLOOM`, `DAWN WITHOUT END`],
    },
    bloodsteel: {
      base: [`FORGE HAMMER`, `RIVET STORM`, `PLATE OF VITALITY`, `ANVIL DROP`],
      awake: [`MASTERFORGED BLADE`, `TEMPERED IMPACT`, `TITAN GUARD`, `MOLTEN ARMORY`],
      final: [`TITANIC FOUNDRY`, `WORLD-SMITH'S BLOW`, `UNBREAKABLE REDOUBT`, `AGE OF IRON`],
    },
    hemorrhage: {
      base: [`TIDAL PIERCER`, `WAVE BREAK`, `PRESSURE RELEASE`, `RUPTURE WAVE`],
      awake: [`OCEAN DELUGE`, `SEVERED CURRENT`, `TIDAL CASCADE`, `STORMING SKY`],
      final: [`ENDLESS TIDE`, `TORRENT OF WAVES`, `OCEANIC STORM`, `ABYSSAL OCEAN`],
    },
    soulblood: {
      base: [`ANCESTRAL SIPHON`, `SPIRIT VESSEL`, `SOUL-STITCH`, `GHOST WAVE`],
      awake: [`SOULREAVER`, `KINBOUND ECHO`, `ANCESTOR'S SHELL`, `AFTERLIFE DRAIN`],
      final: [`ANCESTRAL SPIRIT`, `SOULS OF THE FIRST`, `ETERNAL POSSESSION`, `SPIRIT BEYOND DEATH`],
    },
    bloodrose: {
      base: [`THORNED PETAL`, `BRIAR CIRCLE`, `ROSEHIP ARMOR`, `BUD BURST`],
      awake: [`BRIARHEART LANCE`, `WILTING GARDEN`, `BLOOMGUARD`, `THORN CROWN`],
      final: [`ROSE OF RUIN`, `GARDEN OF SPIKES`, `EVERBLOOM AEGIS`, `PETAL APOCALYPSE`],
    },
    sanguivore: {
      base: [`HUNGER FANG`, `FEEDING FRENZY`, `PREDATOR'S HIDE`, `DEVOURING LUNGE`],
      awake: [`VOID DEVOURER`, `RAVENOUS PACK`, `MAW OF NIGHT`, `FEAST OF SHADOWS`],
      final: [`WORLD EATER`, `BOTTOMLESS APPETITE`, `ABYSSAL FEAST`, `NOTHING LEFT ALIVE`],
    },
    artery: {
      base: [`RIVER SHOT`, `BRANCHING STREAM`, `CURRENT GUARD`, `WATER SURGE`],
      awake: [`GREAT RIVER`, `DELTA BURST`, `REDIRECTED FLOW`, `CURRENT BREAK`],
    },
    marrow: {
      base: [`BONE SPIKE`, `BONE CHOIR`, `SKELETAL RAMPART`, `OSSUARY CRASH`],
      awake: [`OSSUARY RISE`, `FEMUR STORM`, `BONE AEGIS`, `SKELETON KEY`],
    },
    vampire: {
      base: [`NIGHTFALL BOLT`, `BAT SWARM`, `CAPE OF DUSK`, `MIDNIGHT FEAST`],
      awake: [`NOCTURNAL LUNGE`, `CASTLE OF BATS`, `IMMORTAL MANTLE`, `MOON RISING`],
    },
    redtide: {
      base: [`UNDERTOW BOLT`, `RIPTIDE RUSH`, `TIDAL SHELL`, `HIGH-TIDE CRASH`],
      awake: [`ABYSSAL CURRENT`, `ABYSSAL SURGE`, `OPEN OCEAN`, `LEVIATHAN'S WAKE`],
    },
    hemoglobin: {
      base: [`OXYGEN BIND`, `OXYGEN HALO`, `FOUR-CHAIN GUARD`, `OXYGEN STORM`],
      awake: [`OXYGEN KING`, `AIRFLOW RUSH`, `GAS EXCHANGE`, `JETSTREAM`],
    },
    hematite: {
      base: [`IRONSTONE SHARD`, `CRYSTAL GROWTH`, `HEMATITE SHELL`, `GEODE BREAKER`],
      awake: [`GEMSTONE CRYSTAL`, `GEMSTONE SPEAR`, `PRISMATIC IRON`, `CAVERN OF GEMS`],
    },
    leech: {
      base: [`PARASITE STRIKE`, `PARASITE CLOUD`, `MUTUAL LATCH`, `SPORE MEAL`],
      awake: [`FUNGAL LASH`, `SWARMING SPORES`, `LIVING MYCELIUM`, `DRAINING TOUCH`],
    },
    pulse: {
      base: [`SONIC BEAT`, `RHYTHM BREAK`, `SOUND SHIELD`, `RESONANCE BURST`],
      awake: [`SOUNDWAVE LANCE`, `RESONANCE FIELD`, `ECHO GUARD`, `SILENCE`],
    },
    bloodglass: {
      base: [`MIRROR SHARD`, `GLASS THREAD`, `REFRACTED LIGHT`, `SHATTERED REFLECTION`],
      awake: [`PRISM MIRROR`, `PRISMATIC BEAM`, `MIRROR ARMOR`, `HALL OF GLASS`],
    },
    flesh: {
      base: [`EARTHEN FIBER`, `CLAY MOLD`, `STONE BARRIER`, `LIVING STATUE`],
      awake: [`SANDSTONE LASH`, `EARTHEN REPAIR`, `TERRACOTTA SHIFT`, `STONE COLOSSUS`],
    },
    phlebotomy: {
      base: [`ALCHEMY SPARK`, `REAGENT SAMPLE`, `VIAL SHIELD`, `ELEMENTAL MIX`],
      awake: [`ALCHEMIST'S SPEAR`, `CATALYST NEEDLE`, `PRESSURE FLASK`, `FINAL REACTION`],
    },
    bloodmist: {
      base: [`MIST WRAITH`, `MISTBORNE CUT`, `CLOUD VEIL`, `FOG OF FANGS`],
      awake: [`PHANTOM APPARITION`, `SHROUDED MIST`, `VAPOR SHROUD`, `WRAITHFALL`],
    },
    clot: {
      base: [`GRANITE CANNON`, `STONE SNARE`, `PLATE WALL`, `BOULDER CRUSH`],
      awake: [`LIVING ARMOR`, `OBSIDIAN SPIKE`, `SEALED FORTRESS`, `STONE STORM`],
    },
    drain: {
      base: [`LIFEDRAIN`, `ESSENCE SIPHON`, `DRAINING WAVE`, `EMPTY VESSEL`],
      awake: [`SOUL CURRENT`, `SPIRIT TAP`, `AFTERLIFE RESERVOIR`, `VITALITY NULL`],
    },
    rubicite: {
      base: [`QUARTZ CORE`, `CRYSTAL RESONANCE`, `QUARTZ PRISM`, `GEMFALL`],
      awake: [`GEMSTONE APEX`, `CORE FRACTURE`, `PRISM REFRACTION`, `CRYSTALLIZE`],
    },
    bloodshard: {
      base: [`FROST FLAKE`, `SHARDSPRAY`, `ICESTONE SHELL`, `RAZOR ICE`],
    },
    carmine: {
      base: [`SPECTRUM COMET`, `PRISMATIC WAVE`, `PAINTER'S GUARD`, `COLOR OF RUIN`],
    },
    coagulate: {
      base: [`AMBER BIND`, `CRYSTALLIZING FIELD`, `CORKSCREW BOLT`, `SEALED SHUT`],
    },
    plasmaheart: {
      base: [`PLASMA CORE`, `IONIZED SURGE`, `MAGNETIC FIELD`, `ARC DISCHARGE`],
    },
    redfog: {
      base: [`VENOM VEIL`, `TOXIC HAZE`, `POISON MIRAGE`, `MIST BURST`],
    },
  },
  W5 = [
    { id: `sanguine`, name: `SANGUINE`, color: `#a51d45`, combatId: `blood`, stats: [4, 5, 3, 3, 1], trait: [`damage`, `defense`], awakenedName: `HEMOBORN`, nextAwakening: { name: `PRIMORDIAL HEMOBORN` } },
    { id: `bloodmoon`, name: `ECLIPSE`, color: `#6559a8`, combatId: `dark`, stats: [3, 5, 2, 4, 2], trait: [`damage`, `defense`], awakenedName: `SHADOW ECLIPSE`, nextAwakening: { name: `ECLIPSE ASCENDANT` } },
    { id: `heartfire`, name: `INFERNO`, color: `#ef622f`, combatId: `fire`, stats: [3, 5, 2, 4, 2], trait: [`damage`, `moveSpeed`], awakenedName: `CINDERLORD`, nextAwakening: { name: `INFERNAL SOVEREIGN` } },
    { id: `veinweaver`, name: `RUNES`, color: `#8873bd`, combatId: `mystic`, stats: [3, 4, 3, 4, 2], trait: [`attackSpeed`, `moveSpeed`], awakenedName: `RUNIC SOVEREIGN`, nextAwakening: { name: `GRAND ARCHIVIST` } },
    { id: `lifeblood`, name: `VERDANT`, color: `#6eaa58`, combatId: `nature`, stats: [5, 3, 5, 2, 1], trait: [`defense`, `moveSpeed`], awakenedName: `VITAL ROOT`, nextAwakening: { name: `WORLD TREE` } },
    { id: `hemomancer`, name: `ARCANUM`, color: `#7c56ae`, combatId: `dark`, stats: [3, 5, 2, 4, 2], trait: [`damage`, `moveSpeed`], awakenedName: `HEX SOVEREIGN`, nextAwakening: { name: `ARCHMAGE` } },
    { id: `redshift`, name: `QUASAR`, color: `#f07ad3`, combatId: `electric`, stats: [2, 4, 2, 5, 3], trait: [`attackSpeed`, `defense`], awakenedName: `PULSAR`, nextAwakening: { name: `SUPERNOVA` } },
    { id: `bloodstorm`, name: `TEMPEST`, color: `#5a93ce`, combatId: `wind`, stats: [3, 4, 2, 4, 3], trait: [`moveSpeed`, `damage`], awakenedName: `GALEFORCE`, nextAwakening: { name: `SKYBREAKER` } },
    { id: `crimson`, name: `SOVEREIGN`, color: `#c2a55c`, combatId: `metal`, stats: [4, 5, 2, 3, 2], trait: [`damage`, `defense`], awakenedName: `GOLDEN LORD`, nextAwakening: { name: `ETERNAL DYNASTY` } },
    { id: `scarlet`, name: `SUNFLARE`, color: `#ffb548`, combatId: `fire`, stats: [3, 4, 2, 4, 3], trait: [`damage`, `moveSpeed`], awakenedName: `SOLAR FLARE`, nextAwakening: { name: `ETERNAL SUN` } },
    { id: `bloodsteel`, name: `IRONFORGE`, color: `#7b8794`, combatId: `metal`, stats: [5, 3, 5, 1, 2], trait: [`defense`, `moveSpeed`], awakenedName: `MASTERFORGED`, nextAwakening: { name: `TITAN FOUNDRY` } },
    { id: `hemorrhage`, name: `TIDEBREAK`, color: `#3498b8`, combatId: `poison`, stats: [3, 5, 2, 3, 3], trait: [`damage`, `defense`], awakenedName: `OCEAN DELUGE`, nextAwakening: { name: `ENDLESS TIDE` } },
    { id: `soulblood`, name: `SOUL`, color: `#9d85c7`, combatId: `soul`, stats: [4, 4, 3, 3, 2], trait: [`defense`, `attackSpeed`], awakenedName: `SOULREAVER`, nextAwakening: { name: `ANCESTRAL SPIRIT` } },
    { id: `bloodrose`, name: `THORN`, color: `#58a665`, combatId: `nature`, stats: [4, 3, 5, 2, 2], trait: [`defense`, `attackSpeed`], awakenedName: `BRIARHEART`, nextAwakening: { name: `ROSE OF RUIN` } },
    { id: `sanguivore`, name: `VOIDHUNGER`, color: `#41445e`, combatId: `dark`, stats: [2, 5, 2, 4, 3], trait: [`damage`, `moveSpeed`], awakenedName: `VOID DEVOURER`, nextAwakening: { name: `WORLD EATER` } },
    { id: `artery`, name: `RIVER`, color: `#3d9cac`, combatId: `water`, stats: [4, 4, 3, 3, 2], trait: [`damage`, `defense`], awakenedName: `GREAT RIVER` },
    { id: `marrow`, name: `OSSUARY`, color: `#d1c3a6`, combatId: `metal`, stats: [5, 2, 5, 1, 2], trait: [`defense`, `moveSpeed`], awakenedName: `SKELETON KING` },
    { id: `vampire`, name: `NIGHTFALL`, color: `#493b66`, combatId: `dark`, stats: [3, 5, 2, 4, 2], trait: [`damage`, `moveSpeed`], awakenedName: `NIGHTSTALKER` },
    { id: `redtide`, name: `OCEAN`, color: `#3a9cbd`, combatId: `water`, stats: [3, 4, 3, 3, 3], trait: [`moveSpeed`, `damage`], awakenedName: `ABYSSAL CURRENT` },
    { id: `hemoglobin`, name: `ATMOSPHERE`, color: `#6ec3c9`, combatId: `wind`, stats: [4, 4, 3, 3, 2], trait: [`damage`, `defense`], awakenedName: `OXYGEN KING` },
    { id: `hematite`, name: `GEODE`, color: `#967454`, combatId: `crystal`, stats: [4, 3, 5, 1, 3], trait: [`defense`, `moveSpeed`], awakenedName: `GEMSTONE KING` },
    { id: `leech`, name: `PARASITE`, color: `#8ba85b`, combatId: `poison`, stats: [3, 4, 3, 3, 3], trait: [`damage`, `defense`], awakenedName: `MYCELIUM SWARM` },
    { id: `pulse`, name: `RESONANCE`, color: `#5eb5c9`, combatId: `electric`, stats: [3, 4, 2, 5, 2], trait: [`attackSpeed`, `defense`], awakenedName: `SONIC BOOM` },
    { id: `bloodglass`, name: `PRISM`, color: `#6ca7d9`, combatId: `crystal`, stats: [4, 3, 5, 2, 2], trait: [`defense`, `moveSpeed`], awakenedName: `PRISMATIC MIRROR` },
    { id: `flesh`, name: `CLAY`, color: `#c28d63`, combatId: `nature`, stats: [5, 3, 4, 2, 2], trait: [`defense`, `attackSpeed`], awakenedName: `TERRACOTTA` },
    { id: `phlebotomy`, name: `ALCHEMY`, color: `#82ad68`, combatId: `poison`, stats: [2, 5, 2, 4, 3], trait: [`damage`, `moveSpeed`], awakenedName: `GRAND ALCHEMIST` },
    { id: `bloodmist`, name: `FOG`, color: `#9aafc4`, combatId: `gas`, stats: [3, 4, 3, 3, 3], trait: [`damage`, `defense`], awakenedName: `MIST WRAITH` },
    { id: `clot`, name: `GRANITE`, color: `#817e78`, combatId: `metal`, stats: [5, 2, 5, 1, 2], trait: [`defense`, `moveSpeed`], awakenedName: `LIVING ARMOR` },
    { id: `drain`, name: `VOID`, color: `#524778`, combatId: `soul`, stats: [3, 5, 3, 3, 2], trait: [`damage`, `defense`], awakenedName: `NULLSPACE` },
    { id: `rubicite`, name: `QUARTZ`, color: `#b6c9d8`, combatId: `crystal`, stats: [4, 4, 4, 2, 2], trait: [`defense`, `attackSpeed`], awakenedName: `PRISM CORE` },
    { id: `bloodshard`, name: `ICE`, color: `#9dd8ee`, combatId: `crystal`, stats: [4, 4, 4, 2, 2], trait: [`defense`, `attackSpeed`] },
    { id: `carmine`, name: `SPECTRUM`, color: `#8a70d6`, combatId: `fire`, stats: [3, 5, 2, 4, 2], trait: [`damage`, `defense`] },
    { id: `coagulate`, name: `AMBER`, color: `#d69d42`, combatId: `metal`, stats: [5, 2, 5, 1, 2], trait: [`defense`, `moveSpeed`] },
    { id: `plasmaheart`, name: `PLASMA`, color: `#bb78dc`, combatId: `electric`, stats: [3, 4, 2, 5, 2], trait: [`attackSpeed`, `defense`] },
    { id: `redfog`, name: `VENOM MIST`, color: `#8dbf72`, combatId: `gas`, stats: [3, 4, 3, 3, 3], trait: [`damage`, `defense`] },
  ].map((element, index) => {
    let { stats, trait, ...definition } = element,
      moves = W5_MOVESETS[element.id];
    return {
      ...definition,
      world: 5,
      cost: 240 + index * 10,
      baseMoves: moves.base,
      ...(definition.awakenedName
        ? { awakeMoves: moves.awake }
        : {}),
      ...(definition.nextAwakening
        ? {
            nextAwakening: {
              name: definition.nextAwakening.name,
              moves: moves.final,
              costs: [
                360 + index * 5,
                380 + index * 5,
                400 + index * 5,
                420 + index * 5,
              ],
            },
          }
        : {}),
      moveCosts: [
        260 + index * 5,
        270 + index * 5,
        280 + index * 5,
        290 + index * 5,
      ],
      stats,
      trait,
    };
  }),
  W6 = [
    { id: `hydrogen`, name: `HYDROGEN`, color: `#d8f0ff`, combatId: `wind`, stats: [2, 4, 2, 5, 4], trait: [`attackSpeed`, `moveSpeed`] },
    { id: `helium`, name: `HELIUM`, color: `#b8e8ff`, combatId: `gas`, stats: [2, 3, 2, 5, 5], trait: [`moveSpeed`, `attackSpeed`] },
    { id: `lithium`, name: `LITHIUM`, color: `#ff8f7a`, combatId: `electric`, stats: [3, 5, 2, 4, 3], trait: [`damage`, `defense`] },
    { id: `neon`, name: `NEON`, color: `#ff6c9a`, combatId: `light`, stats: [2, 3, 2, 5, 5], trait: [`attackSpeed`, `moveSpeed`] },
    { id: `sodium`, name: `SODIUM`, color: `#ffc247`, combatId: `electric`, stats: [3, 5, 2, 4, 3], trait: [`damage`, `attackSpeed`] },
    { id: `sulfur`, name: `SULFUR`, color: `#e6d44e`, combatId: `poison`, stats: [3, 4, 3, 3, 3], trait: [`damage`, `defense`] },
    { id: `copper`, name: `COPPER`, color: `#d77b45`, combatId: `electric`, stats: [3, 4, 3, 4, 2], trait: [`attackSpeed`, `damage`] },
    { id: `arsenic`, name: `ARSENIC`, color: `#9b6cbb`, combatId: `poison`, stats: [2, 5, 2, 4, 3], trait: [`damage`, `defense`] },
    { id: `yttrium`, name: `YTTRIUM`, color: `#82b8d8`, combatId: `metal`, stats: [4, 3, 4, 3, 2], trait: [`defense`, `attackSpeed`] },
    { id: `niobium`, name: `NIOBIUM`, color: `#7286a8`, combatId: `crystal`, stats: [4, 4, 4, 2, 2], trait: [`defense`, `damage`] },
    { id: `cadmium`, name: `CADMIUM`, color: `#d5a44b`, combatId: `metal`, stats: [3, 4, 3, 4, 2], trait: [`attackSpeed`, `damage`] },
    { id: `lanthanum`, name: `LANTHANUM`, color: `#75c5ad`, combatId: `light`, stats: [4, 3, 3, 3, 3], trait: [`moveSpeed`, `defense`] },
    { id: `neodymium`, name: `NEODYMIUM`, color: `#af69d1`, combatId: `electric`, stats: [3, 5, 3, 3, 2], trait: [`damage`, `attackSpeed`] },
    { id: `erbium`, name: `ERBIUM`, color: `#e27ea1`, combatId: `light`, stats: [3, 4, 3, 4, 2], trait: [`attackSpeed`, `moveSpeed`] },
    { id: `tungsten`, name: `TUNGSTEN`, color: `#84909c`, combatId: `metal`, stats: [5, 4, 5, 1, 1], trait: [`defense`, `damage`] },
    { id: `iridium`, name: `IRIDIUM`, color: `#90a9b7`, combatId: `crystal`, stats: [5, 3, 5, 2, 1], trait: [`defense`, `damage`] },
    { id: `thallium`, name: `THALLIUM`, color: `#91bd76`, combatId: `poison`, stats: [3, 5, 2, 3, 3], trait: [`damage`, `moveSpeed`] },
    { id: `bismuth`, name: `BISMUTH`, color: `#e2779b`, combatId: `crystal`, stats: [4, 4, 4, 2, 2], trait: [`defense`, `attackSpeed`] },
    { id: `radon`, name: `RADON`, color: `#a68be0`, combatId: `gas`, stats: [3, 4, 2, 4, 3], trait: [`moveSpeed`, `damage`] },
    { id: `actinium`, name: `ACTINIUM`, color: `#80c9d6`, combatId: `light`, stats: [4, 4, 3, 3, 2], trait: [`damage`, `defense`] },
    { id: `plutonium`, name: `PLUTONIUM`, color: `#e86d53`, combatId: `fire`, stats: [4, 5, 3, 2, 2], trait: [`damage`, `defense`] },
    { id: `carbon`, name: `CARBON`, color: `#59636f`, combatId: `dark`, stats: [4, 4, 4, 2, 2], trait: [`damage`, `defense`] },
    { id: `oxygen`, name: `OXYGEN`, color: `#49b5ff`, combatId: `wind`, stats: [3, 4, 3, 4, 3], trait: [`moveSpeed`, `damage`] },
    { id: `calcium`, name: `CALCIUM`, color: `#f5f0d7`, combatId: `metal`, stats: [4, 3, 5, 2, 2], trait: [`defense`, `moveSpeed`] },
    { id: `titanium`, name: `TITANIUM`, color: `#909eac`, combatId: `metal`, stats: [5, 4, 5, 1, 1], trait: [`defense`, `damage`] },
    { id: `iron`, name: `IRON`, color: `#8c6a5b`, combatId: `metal`, stats: [5, 4, 5, 1, 1], trait: [`defense`, `damage`] },
    { id: `cobalt`, name: `COBALT`, color: `#3155d9`, combatId: `electric`, stats: [3, 5, 3, 4, 2], trait: [`damage`, `attackSpeed`] },
    { id: `silver`, name: `SILVER`, color: `#c9d4dc`, combatId: `light`, stats: [3, 4, 3, 4, 3], trait: [`attackSpeed`, `moveSpeed`] },
    { id: `gold`, name: `GOLD`, color: `#f1c84b`, combatId: `light`, stats: [3, 5, 4, 2, 2], trait: [`damage`, `defense`] },
    { id: `mercury`, name: `MERCURY`, color: `#a8c3c9`, combatId: `water`, stats: [3, 4, 2, 4, 3], trait: [`moveSpeed`, `attackSpeed`] },
    { id: `platinum`, name: `PLATINUM`, color: `#d9e3e7`, combatId: `metal`, stats: [4, 4, 5, 2, 1], trait: [`defense`, `damage`] },
    { id: `uranium`, name: `URANIUM`, color: `#83cf61`, combatId: `poison`, stats: [4, 5, 3, 2, 2], trait: [`damage`, `defense`] },
    { id: `xenon`, name: `XENON`, color: `#9d8dff`, combatId: `gas`, stats: [3, 3, 3, 4, 3], trait: [`attackSpeed`, `moveSpeed`] },
    { id: `chlorine`, name: `CHLORINE`, color: `#a9d64d`, combatId: `poison`, stats: [2, 5, 2, 4, 3], trait: [`damage`, `defense`] },
    { id: `lead`, name: `LEAD`, color: `#66717d`, combatId: `metal`, stats: [5, 3, 5, 1, 1], trait: [`defense`, `damage`] },
  ].map((element, index) => {
    let { stats, trait, ...definition } = element,
      moves = (prefix, names) => names.map((name) => `${prefix} ${name}`);
    return {
      ...definition,
      world: 6,
      cost: 300 + index * 10,
      baseMoves: moves(definition.name, [`ATOM SHARD`, `ION BURST`, `ELEMENTAL GUARD`, `REACTION NOVA`]),
      moveCosts: [
        320 + index * 5,
        330 + index * 5,
        340 + index * 5,
        350 + index * 5,
      ],
      stats,
      trait,
    };
  }),
  o = [
    `THE SUNKEN VESTIBULE`,
    `MOSS LANTERN HALL`,
    `THE CLOCKWORK CRYPT`,
    `THE RED GALLERY`,
    `THE LAST THRESHOLD`,
  ],
  s = [
    { id: `ember`, name: `EMBER`, glow: `#e08a5a` },
    { id: `tide`, name: `TIDE`, glow: `#5fa8d8` },
    { id: `verdant`, name: `VERDANT`, glow: `#79b47c` },
    { id: `violet`, name: `VIOLET`, glow: `#a98be0` },
    { id: `gilt`, name: `GILT`, glow: `#c9a86a` },
  ],
  c = [
    { id: `vitality`, name: `VITALITY`, text: `+15 max vitality, restored.` },
    { id: `power`, name: `SHARP EDGE`, text: `+12% damage.` },
    { id: `haste`, name: `QUICKEN`, text: `5% faster attacks and casts.` },
    { id: `fleet`, name: `FLEET FOOT`, text: `+10% move speed.` },
    { id: `reach`, name: `LONG REACH`, text: `+15% melee reach.` },
    { id: `quickstep`, name: `QUICKSTEP`, text: `12% shorter dash cooldown.` },
    { id: `scavenger`, name: `SCAVENGER`, text: `+1 fragment per kill.` },
    {
      id: `bloodthirst`,
      name: `BLOODTHIRST`,
      text: `Heal 5% of damage dealt.`,
    },
    { id: `marksman`, name: `MARKSMAN`, text: `+15% ranged damage.` },
    { id: `resonance`, name: `RESONANCE`, text: `8% shorter move cooldowns.` },
    { id: `magnet`, name: `MAGNET`, text: `Fragments pull from farther.` },
    { id: `guardian`, name: `GUARDIAN`, text: `Shield at every room start.` },
    { id: `phase`, name: `PHASE`, text: `Gain i-frames when dashing.` },
    { id: `ironhide`, name: `IRONHIDE`, text: `6% less damage taken.` },
    { id: `renewal`, name: `RENEWAL`, text: `Regenerate 0.45 vitality per second.` },
    { id: `critical`, name: `CRITICAL EDGE`, text: `5% chance to deal 1.75x damage.` },
    { id: `executioner`, name: `EXECUTIONER`, text: `10% more damage to foes below 30% health.` },
    { id: `warhammer`, name: `WARHAMMER`, text: `+15% melee damage.` },
    { id: `spellweaver`, name: `SPELLWEAVER`, text: `+12% ability damage.` },
    { id: `blastcraft`, name: `BLASTCRAFT`, text: `+10 blast radius.` },
    { id: `trickshot`, name: `TRICKSHOT`, text: `10% chance to fire an extra shot.` },
    { id: `longstride`, name: `LONGSTRIDE`, text: `+10 dash distance.` },
    { id: `evasion`, name: `EVASION`, text: `5% chance to evade a hit.` },
    { id: `thorns`, name: `THORNS`, text: `Retaliate for 8 damage when hit.` },
    { id: `secondwind`, name: `SECOND WIND`, text: `Restore 5 vitality on room entry.` },
    { id: `adrenaline`, name: `ADRENALINE`, text: `+10% damage while below 35% vitality.` },
    { id: `fortune`, name: `FORTUNE`, text: `+15% score from enemy kills.` },
    { id: `sharpshooter`, name: `SHARPSHOOTER`, text: `+12% projectile speed and range.` },
    { id: `aftershock`, name: `AFTERSHOCK`, text: `8% shorter melee cooldown.` },
    { id: `guardianangel`, name: `GUARDIAN ANGEL`, text: `+1.5 seconds of shield at room start.` },
    {
      id: `momentum`,
      name: `MOMENTUM`,
      text: `+2% damage per hit in your streak, capped at +3% per level. Taking damage resets it.`,
    },
    { id: `spiritSnagger`, name: `SPIRIT SNAGGER`, text: `+1 spirit capacity.` },
    { id: `hyperspirit`, name: `HYPERSPIRIT`, text: `Each level grants +6% damage per spirit.` },
  ];
a.push(...W2, ...W3, ...W4, ...W5, ...W6);
function elementAwakeningMaximum(e) {
  return e?.nextAwakening
    ? 2
    : e?.awakeMoves || e?.forms
      ? 1
      : 0;
}
var ELEMENT_B_MOVES = {
  blood: `HEMORRHAGE NOVA`,
  time: `TIMELINE FRACTURE`,
  digital: `OVERFLOW`,
  space: `BLACK HOLE`,
  creation: `PRIMAL FORGE`,
  telekinesis: `PSYCHIC CRUSH`,
  rubber: `BOUNCE HOUSE`,
  gas: `TOXIC CATASTROPHE`,
  math: `INFINITE SERIES`,
  coral: `REEF NOVA`,
  chaos: `ENTROPY BLAST`,
  order: `PERFECT FORMATION`,
  prism: `PRISMATIC RAIN`,
  frost: `ZERO STORM`,
  relic: `RELIC AWAKENING`,
  dragon: `DRAGONFIRE WAVE`,
  plague: `PLAGUEFALL`,
  eclipse: `TOTAL ECLIPSE`,
  titan: `TITANIC IMPACT`,
  meteorite: `METEOR HAMMER`,
  chemistry: `REACTION OVERLOAD`,
  satellite: `ORBITAL STRIKE`,
  stardust: `STARDUST STORM`,
  voidstar: `VOID SUPERNOVA`,
  bloodshard: `HEMAL BURST`,
  carmine: `CARMINE SUPERNOVA`,
  coagulate: `COAGULATION WAVE`,
  plasmaheart: `HEART OF PLASMA`,
  redfog: `CRIMSON VEIL`,
  gallium: `LIQUID METAL BURST`,
  germanium: `SEMICONDUCTOR SURGE`,
  arsenic: `ARSENIC CLOUD`,
  selenium: `SELENIUM FLARE`,
  bromine: `BROMINE MIST`,
};
for (let element of W6)
  ELEMENT_B_MOVES[element.id] = `${element.name} ATOMIC BURST`;
var ELEMENT_STAT_POINTS = {
  fire: [2, 5, 1, 4, 3],
  ice: [4, 2, 4, 2, 3],
  nature: [5, 3, 5, 1, 1],
  water: [3, 3, 2, 3, 4],
  light: [2, 4, 2, 5, 2],
  dark: [3, 5, 2, 3, 2],
  poison: [2, 4, 3, 4, 2],
  electric: [1, 3, 2, 5, 4],
  crystal: [4, 3, 5, 1, 2],
  metal: [4, 4, 5, 1, 1],
  blood: [4, 5, 2, 2, 2],
  time: [3, 3, 2, 5, 2],
  digital: [1, 4, 1, 5, 4],
  wind: [2, 2, 2, 4, 5],
  soul: [4, 2, 4, 3, 2],
  space: [2, 5, 1, 3, 4],
  creation: [4, 3, 4, 1, 3],
  archangel: [4, 4, 4, 2, 1],
  telekinesis: [2, 4, 2, 4, 3],
  rubber: [2, 3, 2, 3, 5],
  gas: [2, 5, 3, 3, 2],
  silk: [2, 2, 2, 5, 4],
  mystic: [3, 4, 2, 4, 2],
  duality: [3, 4, 3, 3, 2],
  math: [1, 5, 1, 5, 3],
  coral: [4, 3, 4, 2, 2],
  abyss: [5, 4, 4, 1, 1],
  kelp: [5, 2, 4, 1, 3],
  pearl: [3, 4, 4, 3, 1],
  current: [2, 3, 2, 4, 4],
  magma: [3, 5, 4, 1, 2],
  thunder: [2, 4, 1, 5, 3],
  sand: [4, 3, 2, 2, 4],
  sound: [2, 3, 1, 5, 4],
  gravity: [4, 5, 4, 1, 1],
  dream: [5, 1, 3, 1, 5],
  mirror: [3, 2, 5, 3, 2],
  rune: [3, 4, 4, 1, 3],
  meteor: [3, 5, 3, 2, 2],
  dough: [4, 4, 3, 2, 2],
  smoke: [2, 5, 2, 3, 3],
  void: [4, 5, 3, 1, 2],
  mirage: [2, 3, 1, 4, 5],
  ironwood: [5, 2, 5, 1, 2],
  solar: [2, 5, 2, 4, 2],
  lunar: [3, 2, 4, 2, 4],
  chaos: [1, 5, 2, 4, 3],
  order: [4, 3, 5, 1, 2],
  prism: [2, 4, 3, 4, 2],
  frost: [5, 2, 4, 2, 2],
  hellfire: [3, 5, 2, 3, 2],
  mathematics: [1, 5, 1, 5, 3],
  ash: [3, 3, 4, 2, 3],
  lava: [4, 5, 3, 1, 2],
  soulflame: [3, 4, 3, 3, 2],
  bone: [5, 2, 5, 1, 2],
  demon: [3, 5, 2, 4, 1],
  curse: [2, 4, 3, 4, 2],
  nightmare: [3, 5, 2, 2, 3],
  obsidian: [4, 3, 5, 1, 2],
  plasma: [2, 4, 2, 5, 2],
  brimstone: [3, 4, 4, 2, 2],
  infernalwind: [2, 3, 2, 4, 4],
  rot: [4, 3, 4, 2, 2],
  phantom: [2, 3, 2, 4, 4],
  war: [4, 4, 4, 2, 1],
  venom: [2, 4, 2, 4, 3],
  rift: [2, 5, 1, 3, 4],
  chains: [4, 3, 5, 1, 2],
  rage: [3, 5, 2, 4, 1],
  spirit: [4, 2, 3, 3, 3],
  thorns: [4, 3, 4, 2, 2],
  famine: [3, 5, 2, 3, 2],
  eruption: [3, 5, 3, 2, 2],
  abyssalflame: [3, 5, 2, 3, 2],
  relic: [4, 3, 4, 2, 2],
  dragon: [4, 5, 3, 1, 2],
  plague: [3, 4, 4, 2, 2],
  eclipse: [2, 4, 2, 4, 3],
  titan: [5, 3, 5, 1, 1],
  aether: [3, 4, 3, 4, 3],
  starlight: [3, 4, 3, 4, 3],
  comet: [3, 4, 3, 3, 4],
  nova: [3, 5, 2, 4, 2],
  constellation: [3, 4, 3, 4, 3],
  cosmos: [3, 5, 3, 3, 3],
  aurora: [3, 4, 3, 4, 3],
  seraph: [4, 4, 4, 3, 2],
  zenith: [3, 5, 2, 4, 3],
  genesis: [4, 4, 4, 3, 2],
  dawn: [3, 4, 3, 4, 3],
  dusk: [3, 4, 3, 3, 4],
  moonstone: [4, 3, 4, 3, 3],
  uni: [3, 4, 3, 4, 3],
  orbit: [3, 4, 4, 3, 3],
  quasar: [3, 5, 2, 4, 3],
  pulsar: [3, 4, 3, 5, 2],
  celestial: [4, 4, 3, 3, 3],
  lunarflare: [3, 4, 3, 4, 3],
  starforge: [4, 4, 5, 2, 2],
  lightyear: [3, 4, 3, 4, 3],
  astrolabe: [3, 3, 3, 4, 4],
  firmament: [4, 3, 5, 2, 3],
  horizon: [3, 4, 3, 3, 4],
  spectrality: [3, 4, 4, 3, 3],
  meteorite: [4, 4, 4, 2, 3],
  chemistry: [4, 3, 4, 3, 3],
  satellite: [3, 3, 3, 4, 4],
  stardust: [3, 3, 3, 4, 4],
  voidstar: [3, 5, 3, 3, 3],
};
for (let element of W5)
  ELEMENT_STAT_POINTS[element.id] = element.stats;
for (let element of W6)
  ELEMENT_STAT_POINTS[element.id] = element.stats;
function getElementStatPoints(e, bonus = {}) {
  let values = e && ELEMENT_STAT_POINTS[e.id];
  if (!values)
    return { hp: 3, attack: 3, defense: 3, attackSpeed: 3, moveSpeed: 3 };
  return {
    hp: values[0] + (bonus.hp || 0),
    attack: values[1] + (bonus.attack || 0),
    defense: values[2] + (bonus.defense || 0),
    attackSpeed: values[3] + (bonus.attackSpeed || 0),
    moveSpeed: values[4] + (bonus.moveSpeed || 0),
  };
}
function getElementStatMultiplier(e, stat, bonus) {
  let points = getElementStatPoints(e, bonus)[stat];
  return 1 + (points - 3) * 0.05;
}
var ELEMENT_TRAITS = {
    fire: [`damage`, `defense`],
    ice: [`defense`, `moveSpeed`],
    nature: [`defense`, `attackSpeed`],
    water: [`moveSpeed`, `damage`],
    light: [`attackSpeed`, `defense`],
    dark: [`damage`, `moveSpeed`],
    poison: [`damage`, `defense`],
    electric: [`attackSpeed`, `defense`],
    crystal: [`defense`, `moveSpeed`],
    metal: [`defense`, `attackSpeed`],
    blood: [`damage`, `defense`],
    time: [`attackSpeed`, `moveSpeed`],
    digital: [`attackSpeed`, `defense`],
    wind: [`moveSpeed`, `damage`],
    soul: [`defense`, `attackSpeed`],
    space: [`damage`, `moveSpeed`],
    creation: [`defense`, `attackSpeed`],
    archangel: [`defense`, `damage`],
    telekinesis: [`damage`, `moveSpeed`],
    rubber: [`moveSpeed`, `attackSpeed`],
    gas: [`damage`, `defense`],
    silk: [`attackSpeed`, `defense`],
    mystic: [`attackSpeed`, `moveSpeed`],
    duality: [`defense`, `attackSpeed`],
    math: [`attackSpeed`, `defense`],
    coral: [`defense`, `moveSpeed`],
    abyss: [`damage`, `moveSpeed`],
    kelp: [`defense`, `attackSpeed`],
    pearl: [`defense`, `damage`],
    current: [`moveSpeed`, `damage`],
    magma: [`damage`, `moveSpeed`],
    thunder: [`attackSpeed`, `defense`],
    sand: [`defense`, `attackSpeed`],
    sound: [`attackSpeed`, `defense`],
    gravity: [`damage`, `moveSpeed`],
    dream: [`attackSpeed`, `defense`],
    mirror: [`defense`, `damage`],
    rune: [`defense`, `moveSpeed`],
    meteor: [`damage`, `defense`],
    dough: [`damage`, `attackSpeed`],
    smoke: [`moveSpeed`, `damage`],
    void: [`damage`, `defense`],
    mirage: [`moveSpeed`, `attackSpeed`],
    ironwood: [`defense`, `moveSpeed`],
    solar: [`damage`, `defense`],
    lunar: [`defense`, `attackSpeed`],
    chaos: [`damage`, `defense`],
    order: [`defense`, `moveSpeed`],
    prism: [`attackSpeed`, `defense`],
    frost: [`attackSpeed`, `moveSpeed`],
    hellfire: [`damage`, `defense`],
    mathematics: [`attackSpeed`, `moveSpeed`],
    ash: [`defense`, `attackSpeed`],
    lava: [`damage`, `moveSpeed`],
    soulflame: [`damage`, `defense`],
    bone: [`defense`, `moveSpeed`],
    demon: [`damage`, `defense`],
    curse: [`attackSpeed`, `defense`],
    nightmare: [`damage`, `moveSpeed`],
    obsidian: [`defense`, `attackSpeed`],
    plasma: [`attackSpeed`, `defense`],
    brimstone: [`damage`, `moveSpeed`],
    infernalwind: [`moveSpeed`, `defense`],
    rot: [`damage`, `attackSpeed`],
    phantom: [`moveSpeed`, `defense`],
    war: [`damage`, `moveSpeed`],
    venom: [`attackSpeed`, `defense`],
    rift: [`moveSpeed`, `defense`],
    chains: [`defense`, `attackSpeed`],
    rage: [`damage`, `defense`],
    spirit: [`defense`, `damage`],
    thorns: [`defense`, `attackSpeed`],
    famine: [`damage`, `moveSpeed`],
    eruption: [`damage`, `defense`],
    abyssalflame: [`damage`, `moveSpeed`],
    relic: [`defense`, `attackSpeed`],
    dragon: [`damage`, `defense`],
    plague: [`damage`, `moveSpeed`],
    eclipse: [`attackSpeed`, `defense`],
    titan: [`defense`, `moveSpeed`],
    aether: [`moveSpeed`, `defense`],
    starlight: [`damage`, `moveSpeed`],
    comet: [`attackSpeed`, `defense`],
    nova: [`damage`, `moveSpeed`],
    constellation: [`attackSpeed`, `defense`],
    cosmos: [`damage`, `moveSpeed`],
    aurora: [`moveSpeed`, `damage`],
    seraph: [`defense`, `damage`],
    zenith: [`damage`, `defense`],
    genesis: [`defense`, `attackSpeed`],
    dawn: [`attackSpeed`, `defense`],
    dusk: [`damage`, `moveSpeed`],
    moonstone: [`defense`, `attackSpeed`],
    uni: [`attackSpeed`, `moveSpeed`],
    orbit: [`moveSpeed`, `damage`],
    quasar: [`damage`, `defense`],
    pulsar: [`attackSpeed`, `moveSpeed`],
    celestial: [`defense`, `damage`],
    lunarflare: [`damage`, `defense`],
    starforge: [`defense`, `moveSpeed`],
    lightyear: [`moveSpeed`, `attackSpeed`],
    astrolabe: [`attackSpeed`, `defense`],
    firmament: [`defense`, `moveSpeed`],
    horizon: [`damage`, `attackSpeed`],
    spectrality: [`damage`, `moveSpeed`],
    meteorite: [`defense`, `attackSpeed`],
    chemistry: [`defense`, `moveSpeed`],
    satellite: [`attackSpeed`, `defense`],
    stardust: [`moveSpeed`, `damage`],
    voidstar: [`damage`, `defense`],
  },
  ELEMENT_TRAIT_LABELS = {
    damage: `DAMAGE`,
    moveSpeed: `MOVE SPEED`,
    attackSpeed: `ATTACK SPEED`,
    defense: `DEFENSE`,
  };
for (let element of W5)
  ELEMENT_TRAITS[element.id] = element.trait;
for (let element of W6)
  ELEMENT_TRAITS[element.id] = element.trait;
function getElementTraitDetails(e, awakeningLevel = 0) {
  if (!e) return null;
  let t = ELEMENT_TRAITS[e.id];
  if (!t) return null;
  let noDebuff = e.world >= 4 && e.nextAwakening && awakeningLevel > 0;
  let n = noDebuff
    ? 30
    : awakeningLevel > 0 || !(e.awakeMoves || e.forms || e.nextAwakening)
      ? 20
      : 10;
  return {
    buffStat: t[0],
    buffLabel: `+${n}% ${ELEMENT_TRAIT_LABELS[t[0]]}`,
    debuffStat: noDebuff ? null : t[1],
    debuffLabel: noDebuff ? `NO DEBUFF` : `-10% ${ELEMENT_TRAIT_LABELS[t[1]]}`,
  };
}
function worldFragmentColor(world) {
  return world === 2
    ? `#3b82f6`
    : world === 3
      ? `#f97316`
      : world === 4
        ? `#06b6d4`
        : world === 5
          ? `#dc2626`
            : world === 6
              ? `#7dd3fc`
              : `#b78aff`;
}
function worldFragmentLabel(world) {
  return world === 2
    ? `AQUATIC`
    : world === 3
      ? `VOLCANIC`
      : world === 4
        ? `ASTRAL`
        : world === 5
          ? `BLOOD`
          : world === 6
            ? `ATOMIC`
            : `FRAG`;
}
var ROOM_ENEMY_ARCHETYPES = {
  stalker: { health: 1, speed: 1, size: 1, color: `#d9774d`, title: `STALKER` },
  skirmisher: { health: 0.65, speed: 1.6, size: 0.82, color: `#e5b85c`, title: `SKIRMISHER` },
  brute: { health: 1.8, speed: 0.72, size: 1.28, color: `#b95757`, title: `BRUTE` },
  ravager: { health: 0.82, speed: 1.45, size: 1.08, fireRate: 0.75, color: `#df7656`, title: `RAVAGER` },
  warden: { health: 1.4, speed: 0.72, size: 1.2, fireRate: 1.45, color: `#7592c9`, title: `WARDEN` },
  tempest: { health: 1, speed: 1, size: 1, fireRate: 0.9, color: `#a67cc8`, title: `TEMPEST` },
  joltbolt: { health: 0.85, speed: 2.3, size: 0.9, fireRate: 0.65, damageMultiplier: 1.1, contactDamage: 12, stats: { hp: 15, attack: 10, defense: 10, attackSpeed: 35, moveSpeed: 20 }, color: `#f3df56`, title: `JOLTBOLT` },
  unmovableObject: { health: 3, speed: 0.28, size: 1.5, fireRate: 1.7, damageMultiplier: 1.4, contactDamage: 18, stats: { hp: 50, attack: 10, defense: 25, attackSpeed: 10, moveSpeed: 5 }, color: `#8e7668`, title: `UNMOVABLE OBJECT` },
  strongestBlade: { health: 1.4, speed: 1.1, size: 1.08, fireRate: 0.9, damageMultiplier: 1.75, contactDamage: 25, stats: { hp: 15, attack: 20, defense: 20, attackSpeed: 15, moveSpeed: 10 }, color: `#d84f6d`, title: `THE STRONGEST BLADE` },
  splitter: { health: 1.15, speed: 0.9, size: 1.1, color: `#3b82f6`, title: `SPLITTER` },
  summoner: { health: 0.9, speed: 0.78, size: 0.95, color: `#22c55e`, title: `SUMMONER` },
  longReach: { health: 0.8, speed: 0.8, size: 0.9, fireRate: 1.8, color: `#a855f7`, title: `LONG REACH` },
};
function roomEnemyStatMultiplier(enemy, stat) {
  let value = enemy.stats?.[stat];
  return value == null ? 1 : 1 + (value - 3) * 0.05;
}
var ROOM_MODIFIER_CHANCE = 0.32;
var ROOM_MODIFIERS = [
  { id: `corruptedStar`, title: `CORRUPTED STAR`, description: `A corrupted star weakens your attacks by 10%.`, status: `-10% DAMAGE`, damage: 0.9 },
  { id: `astralWard`, title: `ASTRAL WARD`, description: `An astral ward weakens your defense by 10%.`, status: `-10% DEFENSE`, defense: 0.9 },
  { id: `fleetfoot`, title: `FLEETFOOT`, description: `Fleetfoot slows your movement by 10%.`, status: `-10% MOVE SPEED`, moveSpeed: 0.9 },
  { id: `rapidOrbit`, title: `RAPID ORBIT`, description: `Rapid Orbit slows your attacks by 10%.`, status: `-10% ATTACK SPEED`, attackSpeed: 0.9 },
  { id: `glassResolve`, title: `GLASS RESOLVE`, description: `You take 20% more damage.`, status: `+20% DAMAGE TAKEN`, incomingDamage: 1.2 },
  { id: `ironhide`, title: `IRONHIDE`, description: `Enemies have 25% more health.`, status: `+25% ENEMY HEALTH`, enemyHealth: 1.25 },
  { id: `frenziedFoes`, title: `FRENZIED FOES`, description: `Enemies move 20% faster.`, status: `+20% ENEMY SPEED`, enemySpeed: 1.2 },
  { id: `bloodthirst`, title: `BLOODTHIRST`, description: `Enemy contact attacks deal 20% more damage.`, status: `+20% CONTACT DAMAGE`, enemyDamage: 1.2 },
  { id: `shatteredTime`, title: `SHATTERED TIME`, description: `Your damage-invulnerability window is 20% shorter.`, status: `-20% INVULN TIME`, invulnerability: 0.8 },
  { id: `fragmentTax`, title: `FRAGMENT TAX`, description: `Enemies drop 30% fewer fragments.`, status: `-30% FRAGMENTS`, fragmentYield: 0.7 },
  { id: `witheringVeil`, title: `WITHERING VEIL`, description: `All healing is reduced by 50%.`, status: `-50% HEALING`, healing: 0.5 },
  { id: `nullRegeneration`, title: `NULL REGENERATION`, description: `Health regeneration is suppressed.`, status: `NO REGENERATION`, regeneration: 0 },
  { id: `venomHaze`, title: `VENOM HAZE`, description: `Toxic air drains 3 health per second.`, status: `3 DAMAGE / SEC`, damagePerSecond: 3 },
  { id: `crowdedDepth`, title: `CROWDED DEPTH`, description: `Two extra enemies join the room.`, status: `+2 ENEMIES`, extraEnemies: 2 },
  { id: `distantShards`, title: `DISTANT SHARDS`, description: `Your fragment pickup range is halved.`, status: `-50% PICKUP RANGE`, magnet: 0.5 },
  { id: `colossusCurse`, title: `COLOSSUS CURSE`, description: `Enemies are 20% larger and harder to evade.`, status: `+20% ENEMY SIZE`, enemySize: 1.2 },
  { id: `crushingGravity`, title: `CRUSHING GRAVITY`, description: `Your movement speed is reduced by 20%.`, status: `-20% MOVE SPEED`, moveSpeed: 0.8 },
  { id: `dullEdge`, title: `DULL EDGE`, description: `Your damage is reduced by 15%.`, status: `-15% DAMAGE`, damage: 0.85 },
  { id: `crackedGuard`, title: `CRACKED GUARD`, description: `Your defense is reduced by 15%.`, status: `-15% DEFENSE`, defense: 0.85 },
];
function l(e, t) {
  let {
    engine: n,
    st: r,
    awakened: i,
    hero: a,
    color: o,
    aimAngle: s,
    dmg: c,
    mark: l,
    shoot: u,
    pool: d,
  } = t;
  if (e === 0) {
    let e = i ? 3 : 1;
    for (let t = 0; t < e; t++) {
      let e = i ? (t - 1) * 0.5 : 0;
      n.after(t * 0.09, () =>
        u(s + e, {
          speed: i ? 560 : 500,
          radius: i ? 10 : 12,
          damage: c(i ? 38 : 42),
          style: `ring`,
          pierce: i ? 99 : 3,
          returnToPlayer: !0,
        }),
      );
    }
    return !0;
  }
  if (e === 1) {
    let e = i ? 250 : 200,
      t = 0;
    for (let r of n.enemies())
      Math.hypot(r.x - a.x, r.y - a.y) > e + r.r ||
        (n.hitEnemy(r, c(i ? 62 : 46), `archangel`, 1, i),
        (r.stun = Math.max(r.stun || 0, i ? 1.7 : 1.1)),
        (r.mark = Math.max(r.mark, i ? 9 : 6)),
        (t += 1));
    return (
      i && t && n.heal(t * 7),
      (r.enemyShots = r.enemyShots.filter(
        (t) => Math.hypot(t.x - a.x, t.y - a.y) > e,
      )),
      l(a.x, a.y, e),
      !0
    );
  }
  if (e === 2) {
    let e = i ? 150 : 120;
    ((r.shield = Math.max(r.shield, i ? 14 : 9)),
      (r.invuln = Math.max(r.invuln, i ? 1.6 : 1)),
      n.cleanse());
    for (let e = 1; e <= (i ? 4 : 3); e++)
      n.after(e * 0.4, () => n.heal(i ? 16 : 11));
    for (let t of n.enemies()) {
      let n = Math.hypot(t.x - a.x, t.y - a.y) || 1;
      if (n > e + t.r) continue;
      let r = i ? 68 : 46;
      ((t.x += ((t.x - a.x) / n) * r),
        (t.y += ((t.y - a.y) / n) * r),
        (t.slow = Math.max(t.slow, 1.8)),
        (t.mark = Math.max(t.mark, 5)));
    }
    return (
      d(a.x, a.y, i ? 115 : 92, i ? 4 : 3, c(9), { slow: 1.8 }),
      l(a.x, a.y, i ? 115 : 92),
      !0
    );
  }
  return (
    e === 3 &&
    (n.enemies().forEach((e, t) => {
      let r = { x: e.x, y: e.y };
      n.after(t * 0.06, () => {
        (n.effect({
          kind: `line`,
          fromX: r.x,
          fromY: 0,
          x: r.x,
          y: r.y,
          color: o,
          duration: 0.4,
        }),
          n.hitEnemy(e, c(i ? 96 : 72), `archangel`, 3, i),
          (e.mark = Math.max(e.mark, i ? 10 : 7)),
          i &&
            !e.dead &&
            e.hp < e.maxHp * 0.3 &&
            n.hitEnemy(e, c(90), `archangel`, 3, !0));
      });
    }),
    n.heal(i ? 26 : 16),
    (r.invuln = Math.max(r.invuln, i ? 1.2 : 0.6)),
    l(a.x, a.y, 90),
    !0)
  );
}
function u(e, t) {
  let {
    engine: n,
    st: r,
    hero: i,
    color: a,
    aimAngle: o,
    target: s,
    dmg: c,
    mark: l,
    shoot: u,
    ring: d,
    orbit: f,
  } = t;
  if (e === 0) {
    if (!s)
      return (
        u(o, {
          speed: 520,
          radius: 10,
          damage: c(40),
          splash: 52,
          knockback: 30,
        }),
        !0
      );
    let e = s;
    ((e.root = Math.max(e.root, 2.2)),
      n.effect({
        kind: `line`,
        fromX: i.x,
        fromY: i.y,
        x: e.x,
        y: e.y,
        color: a,
        duration: 0.6,
      }));
    for (let t = 0; t < 3; t++)
      n.after(t * 0.22, () => {
        if (e.dead) return;
        let t = Math.hypot(i.x - e.x, i.y - e.y) || 1,
          r = Math.min(Math.max(0, t - 44), 74);
        ((e.x += ((i.x - e.x) / t) * r),
          (e.y += ((i.y - e.y) / t) * r),
          (e.stun = Math.max(e.stun || 0, 0.35)),
          n.hitEnemy(e, c(22), `telekinesis`, 0, !1),
          n.burst(e.x, e.y, a, 5));
      });
    return !0;
  }
  if (e === 1) {
    for (let e of n.enemies()) {
      let t = Math.hypot(e.x - i.x, e.y - i.y) || 1;
      if (t > 210 + e.r) continue;
      n.hitEnemy(e, c(38), `telekinesis`, 1, !1);
      let r = Math.min(260, 96 + (210 - t) * 1.1);
      ((e.x = Math.max(20, Math.min(n.w - 20, e.x + ((e.x - i.x) / t) * r))),
        (e.y = Math.max(20, Math.min(n.h - 20, e.y + ((e.y - i.y) / t) * r))),
        (e.stun = Math.max(e.stun || 0, 0.9)));
    }
    return (
      (r.enemyShots = r.enemyShots.filter(
        (e) => Math.hypot(e.x - i.x, e.y - i.y) > 210,
      )),
      l(i.x, i.y, 210),
      !0
    );
  }
  if (e === 2) {
    ((r.shield = Math.max(r.shield, 8)),
      (r.invuln = Math.max(r.invuln, 0.6)),
      f(4, { radius: 54, damage: c(26), life: 5 }));
    for (let e of n.enemies())
      Math.hypot(e.x - i.x, e.y - i.y) > 120 + e.r ||
        (e.slow = Math.max(e.slow, 1.2));
    return (l(i.x, i.y, 90), !0);
  }
  if (e === 3) {
    let e = s
      ? { x: s.x, y: s.y }
      : { x: i.x + Math.cos(o) * 160, y: i.y + Math.sin(o) * 160 };
    for (let t of n.enemies()) {
      let n = Math.hypot(t.x - e.x, t.y - e.y) || 1;
      if (n > 320) continue;
      let r = Math.min(Math.max(0, n - 34), n * 0.85);
      ((t.x += ((e.x - t.x) / n) * r),
        (t.y += ((e.y - t.y) / n) * r),
        (t.pause = Math.max(t.pause || 0, 0.45)),
        (t.stun = Math.max(t.stun || 0, 0.5)));
    }
    return (
      l(e.x, e.y, 320),
      n.after(0.42, () => {
        d(e, 132, c(96));
        for (let t of n.enemies())
          Math.hypot(t.x - e.x, t.y - e.y) > 150 ||
            ((t.stun = Math.max(t.stun || 0, 1.2)), n.burst(t.x, t.y, a, 8));
      }),
      !0
    );
  }
  return !1;
}
function d(e, t) {
  let {
    engine: n,
    st: r,
    hero: i,
    color: a,
    aimAngle: o,
    dmg: s,
    shoot: c,
    mark: l,
  } = t;
  if (e === 0)
    return (
      c(o, {
        speed: 620,
        radius: 12,
        damage: s(58),
        style: `ring`,
        bounce: 6,
        split: 3,
      }),
      !0
    );
  if (e === 1) {
    for (let e = 0; e < 12; e++)
      c((e / 12) * Math.PI * 2, {
        speed: 470,
        radius: 9,
        damage: s(36),
        style: `ring`,
        bounce: 4,
      });
    return !0;
  }
  if (e === 2) {
    ((r.shield = Math.max(r.shield, 16)),
      (r.reflect = Math.max(r.reflect, 9)),
      (r.invuln = Math.max(r.invuln, 0.9)));
    for (let e of n.enemies()) {
      let t = Math.hypot(e.x - i.x, e.y - i.y) || 1;
      t > 190 + e.r ||
        ((e.stun = Math.max(e.stun || 0, 1)),
        (e.x += ((e.x - i.x) / t) * 150),
        (e.y += ((e.y - i.y) / t) * 150),
        n.hitEnemy(e, s(52), `rubber`, 2, !1));
    }
    return ((r.shake = Math.max(r.shake, 0.14)), l(i.x, i.y, 190), !0);
  }
  for (let e = 0; e < 18; e++)
    n.after(e * 0.035, () =>
      c((e / 18) * Math.PI * 2, {
        speed: 500,
        radius: 10,
        damage: s(48),
        style: `ring`,
        bounce: 7,
      }),
    );
  return (
    (r.reflect = Math.max(r.reflect, 4)),
    (r.shield = Math.max(r.shield, 8)),
    (r.shake = Math.max(r.shake, 0.3)),
    l(i.x, i.y, 140),
    !0
  );
}
function f(e, t) {
  let {
    engine: n,
    st: r,
    hero: i,
    color: a,
    aimAngle: o,
    target: s,
    dmg: c,
    shoot: l,
    pool: u,
    ring: d,
    mark: f,
    mine: p,
  } = t;
  if (e === 0) {
    l(o, { speed: 660, radius: 10, damage: c(44), style: `star`, splash: 72 });
    let e = s || { x: i.x + Math.cos(o) * 150, y: i.y + Math.sin(o) * 150 };
    for (let t = 0; t < 3; t++) {
      let r = o + (t - 1) * 0.7;
      n.after(0.2 + t * 0.09, () =>
        p(e.x + Math.cos(r) * 54, e.y + Math.sin(r) * 54, {
          blast: 96,
          fuse: 0.18,
          damage: c(74),
          stun: 0.4,
        }),
      );
    }
    return !0;
  }
  if (e === 1) {
    let e = s || { x: i.x + Math.cos(o) * 170, y: i.y + Math.sin(o) * 170 };
    for (let t = 0; t < 5; t++) {
      let r = (t / 5) * Math.PI * 2;
      n.after(t * 0.05, () =>
        p(e.x + Math.cos(r) * 62, e.y + Math.sin(r) * 62, {
          blast: 104,
          fuse: 0.34,
          damage: c(86),
          stun: 0.5,
        }),
      );
    }
    return (
      u(e.x, e.y, 150, 3.2, c(16), { burn: !0 }),
      n.after(0.4, () => d(e, 165, c(64))),
      f(e.x, e.y, 150),
      !0
    );
  }
  if (e === 2) {
    ((r.shield = Math.max(r.shield, 10)), (r.invuln = Math.max(r.invuln, 0.6)));
    for (let e of n.enemies()) {
      let t = Math.hypot(e.x - i.x, e.y - i.y) || 1;
      t > 190 + e.r ||
        ((e.x += ((e.x - i.x) / t) * 130),
        (e.y += ((e.y - i.y) / t) * 130),
        (e.stun = Math.max(e.stun || 0, 0.7)),
        n.hitEnemy(e, c(60), `gas`, 2, !1));
    }
    return (
      d(i, 190, c(52)),
      u(i.x, i.y, 132, 3.4, c(14), { burn: !0 }),
      (r.shake = Math.max(r.shake, 0.16)),
      f(i.x, i.y, 190),
      !0
    );
  }
  let m = n.enemies();
  if (!m.length)
    return (
      d(i, 240, c(120)),
      u(i.x, i.y, 180, 4, c(20), { burn: !0 }),
      f(i.x, i.y, 240),
      !0
    );
  for (let e of m)
    (n.after(0.12, () =>
      p(e.x, e.y, { blast: 110, fuse: 0.3, damage: c(96), stun: 0.6 }),
    ),
      u(e.x, e.y, 96, 3.6, c(18), { burn: !0 }));
  return (
    n.after(0.16, () => d(i, 230, c(92))),
    u(i.x, i.y, 150, 3.8, c(18), { burn: !0 }),
    (r.shake = Math.max(r.shake, 0.3)),
    f(i.x, i.y, 230),
    !0
  );
}
function p(e, t) {
  let {
    engine: n,
    st: r,
    awakened: i,
    hero: a,
    color: o,
    aimAngle: s,
    target: c,
    dmg: l,
    shoot: u,
    pool: d,
    mark: f,
    orbit: p,
  } = t;
  if (e === 0) {
    if (!i)
      return (
        u(s, {
          speed: 520,
          radius: 5,
          damage: l(38),
          style: `bolt`,
          homing: !0,
          pierce: 2,
        }),
        !0
      );
    for (let e = 0; e < 5; e++)
      n.after(e * 0.05, () =>
        u(s + (e - 2) * 0.09, {
          speed: 640,
          radius: 5,
          damage: l(26),
          style: `bolt`,
          pierce: 3,
        }),
      );
    return !0;
  }
  if (e === 1) {
    let e = c || a,
      t = i ? 220 : 170;
    if (!i) {
      for (let r of n.enemies())
        Math.hypot(r.x - e.x, r.y - e.y) > t + r.r ||
          ((r.root = Math.max(r.root, 2.4)),
          (r.slow = Math.max(r.slow, 2.4)),
          n.hitEnemy(r, l(26), `silk`, 1, !1));
      return (d(e.x, e.y, t * 0.7, 3, l(7), { slow: 2.2 }), f(e.x, e.y, t), !0);
    }
    for (let r of n.enemies()) {
      let i = Math.hypot(r.x - e.x, r.y - e.y) || 1;
      if (i > t) continue;
      let a = Math.min(Math.max(0, i - 30), i * 0.75);
      ((r.x += ((e.x - r.x) / i) * a),
        (r.y += ((e.y - r.y) / i) * a),
        (r.root = Math.max(r.root, 2.6)),
        n.hitEnemy(r, l(34), `silk`, 1, !0));
    }
    return (f(e.x, e.y, t), !0);
  }
  if (e === 2)
    return i
      ? ((r.shield = Math.max(r.shield, 11)),
        (r.invuln = Math.max(r.invuln, 0.8)),
        p(5, { radius: 60, damage: l(24), life: 5.5 }),
        f(a.x, a.y, 86),
        !0)
      : ((r.shield = Math.max(r.shield, 8)),
        (r.invuln = Math.max(r.invuln, 1)),
        f(a.x, a.y, 70),
        !0);
  if (!i) {
    for (let e of n.enemies())
      Math.hypot(e.x - a.x, e.y - a.y) > 240 + e.r ||
        ((e.root = Math.max(e.root, 3.2)),
        (e.stun = Math.max(e.stun || 0, 1.2)),
        n.hitEnemy(e, l(60), `silk`, 3, !1),
        d(e.x, e.y, 60, 3, l(10), { slow: 2 }));
    return (f(a.x, a.y, 240), !0);
  }
  for (let e = 0; e < 6; e++) {
    let t = (e / 6) * Math.PI * 2 + s;
    n.after(e * 0.05, () => n.beam(a, t, 360, 26, l(44), `silk`, 3, !0));
  }
  for (let e of n.enemies())
    ((e.root = Math.max(e.root, 2)), n.hitEnemy(e, l(26), `silk`, 3, !0));
  return (f(a.x, a.y, 200), !0);
}
function m(e, t) {
  let {
    engine: n,
    st: r,
    awakened: i,
    hero: a,
    color: o,
    aimAngle: s,
    target: c,
    dmg: l,
    shoot: u,
    mine: d,
    mark: f,
  } = t;
  if (e === 0)
    return i
      ? (n.beam(a, s, 420, 30, l(76), `mystic`, 0, !0), !0)
      : (u(s, {
          speed: 400,
          radius: 8,
          damage: l(32),
          homing: !0,
          splash: 40,
          style: `star`,
        }),
        !0);
  if (e === 1) {
    if (!i) {
      for (let e = 1; e <= 3; e++) {
        let t = {
          x: a.x + Math.cos(s) * e * 64,
          y: a.y + Math.sin(s) * e * 64,
        };
        n.after(e * 0.05, () =>
          d(t.x, t.y, { blast: 56, fuse: 0.6, damage: l(40), stun: 0.4 }),
        );
      }
      return !0;
    }
    let e = c || a;
    for (let t of n.enemies())
      Math.hypot(t.x - e.x, t.y - e.y) > 190 + t.r ||
        ((t.root = Math.max(t.root, 2.6)),
        (t.stun = Math.max(t.stun || 0, 1.1)),
        (t.glitch = Math.max(t.glitch, 2.2)),
        n.hitEnemy(t, l(46), `mystic`, 1, !0));
    return (f(e.x, e.y, 190), !0);
  }
  if (e === 2) {
    if (!i)
      return (
        (r.shield = Math.max(r.shield, 9)),
        (r.invuln = Math.max(r.invuln, 0.8)),
        (r.reflect = Math.max(r.reflect, 1.6)),
        f(a.x, a.y, 76),
        !0
      );
    ((r.shield = Math.max(r.shield, 12)),
      (r.invuln = Math.max(r.invuln, 1)),
      (r.reflect = Math.max(r.reflect, 2.6)));
    for (let e = 1; e <= 3; e++) n.after(e * 0.45, () => n.heal(12));
    return (f(a.x, a.y, 84), !0);
  }
  if (!i) {
    for (let e of n.enemies())
      ((e.mark = Math.max(e.mark, 6)),
        (e.glitch = Math.max(e.glitch, 2)),
        n.hitEnemy(e, l(48), `mystic`, 3, !1));
    return (f(a.x, a.y, n.w), !0);
  }
  for (let e = 0; e < 6; e++) {
    let t = (e / 6) * Math.PI * 2 + s;
    n.after(e * 0.06, () => n.beam(a, t, 340, 22, l(42), `mystic`, 3, !0));
  }
  for (let e of n.enemies())
    ((e.mark = Math.max(e.mark, 8)), n.hitEnemy(e, l(30), `mystic`, 3, !0));
  return ((r.shake = Math.max(r.shake, 0.2)), f(a.x, a.y, 200), !0);
}
function h(e, t) {
  let {
    engine: n,
    st: r,
    awakened: i,
    hero: a,
    color: o,
    aimAngle: s,
    dmg: c,
    shoot: l,
    mine: u,
    ring: d,
    pool: f,
    mark: p,
  } = t;
  n.dualityFlip = !n.dualityFlip;
  let m = n.dualityFlip;
  if (e === 0)
    return i
      ? (n.beam(a, s, 400, 34, c(64), `duality`, 0, !0),
        n.after(0.16, () => {
          d(a, 150, c(46));
          for (let e of n.enemies())
            e.mark > 0 && n.hitEnemy(e, c(22), `duality`, 0, !0);
        }),
        p(a.x, a.y, 120),
        !0)
      : (l(s - 0.06, {
          speed: 560,
          radius: 6,
          damage: c(26),
          style: `bolt`,
          pierce: 2,
        }),
        l(s + 0.06, { speed: 460, radius: 9, damage: c(26), pull: 80 }),
        !0);
  if (e === 1) {
    if (!i) {
      for (let e of n.enemies()) {
        let t = Math.hypot(e.x - a.x, e.y - a.y) || 1;
        if (t > 230) continue;
        let n = Math.min(Math.max(0, t - 36), t * 0.7);
        ((e.x += ((a.x - e.x) / t) * n), (e.y += ((a.y - e.y) / t) * n));
      }
      return (
        p(a.x, a.y, 230),
        n.after(0.32, () => {
          d(a, 130, c(64));
          for (let e of n.enemies()) {
            let t = Math.hypot(e.x - a.x, e.y - a.y) || 1;
            t > 200 ||
              ((e.x = Math.max(
                20,
                Math.min(n.w - 20, e.x + ((e.x - a.x) / t) * 90),
              )),
              (e.y = Math.max(
                20,
                Math.min(n.h - 20, e.y + ((e.y - a.y) / t) * 90),
              )),
              (e.stun = Math.max(e.stun || 0, 0.7)));
          }
        }),
        !0
      );
    }
    for (let e of n.enemies()) {
      let t = Math.hypot(e.x - a.x, e.y - a.y) || 1;
      if (t > 300) continue;
      let n = Math.min(Math.max(0, t - 34), t * 0.85);
      ((e.x += ((a.x - e.x) / t) * n), (e.y += ((a.y - e.y) / t) * n));
    }
    return (
      p(a.x, a.y, 300),
      n.after(0.3, () => {
        d(a, 160, c(104));
        for (let e of n.enemies())
          Math.hypot(e.x - a.x, e.y - a.y) < 160 &&
            (e.stun = Math.max(e.stun || 0, 1.2));
      }),
      !0
    );
  }
  if (e === 2)
    return i
      ? ((r.shield = Math.max(r.shield, 13)),
        (r.invuln = Math.max(r.invuln, 1)),
        (r.reflect = Math.max(r.reflect, 4.4)),
        n.heal(24),
        p(a.x, a.y, 90),
        !0)
      : ((r.shield = Math.max(r.shield, 8)),
        (r.invuln = Math.max(r.invuln, 0.7)),
        (r.reflect = Math.max(r.reflect, 3.4)),
        p(a.x, a.y, 74),
        !0);
  if (!i) {
    if (m) {
      let e = 0;
      for (let t of n.enemies()) {
        if (Math.hypot(t.x - a.x, t.y - a.y) > 250 + t.r) continue;
        let r = t.hp;
        (n.hitEnemy(t, c(84), `duality`, 3, !1),
          (e += Math.max(0, r - t.hp)),
          (t.slow = Math.max(t.slow, 1.6)));
      }
      (n.heal(e * 0.25),
        f(a.x, a.y, 110, 3, c(9), { slow: 1.8 }),
        p(a.x, a.y, 250));
    } else {
      for (let e of n.enemies())
        ((e.mark = Math.max(e.mark, 6)),
          n.hitEnemy(e, c(66), `duality`, 3, !1),
          (e.stun = Math.max(e.stun || 0, 0.8)));
      (n.cleanse(),
        n.heal(28),
        (r.invuln = Math.max(r.invuln, 0.8)),
        p(a.x, a.y, n.w));
    }
    return ((r.shake = Math.max(r.shake, 0.24)), !0);
  }
  let h = 0;
  for (let e of n.enemies()) {
    let t = e.hp;
    ((e.mark = Math.max(e.mark, 8)),
      n.hitEnemy(e, c(96), `duality`, 3, !0),
      (h += Math.max(0, t - e.hp)),
      (e.stun = Math.max(e.stun || 0, 0.9)),
      n.burst(e.x, e.y, o, 10),
      u(e.x, e.y, { blast: 48, fuse: 0.55, damage: c(28) }));
  }
  return (
    n.heal(h * 0.2 + 20),
    n.cleanse(),
    (r.shield = Math.max(r.shield, 8)),
    (r.shake = Math.max(r.shake, 0.3)),
    p(a.x, a.y, 200),
    !0
  );
}
var g = {
    archangel: l,
    telekinesis: u,
    rubber: d,
    gas: f,
    silk: p,
    mystic: m,
    duality: h,
  },
  _ = Math.PI * 2;
var W2_MOVESETS = {
  coral: [`fan`, `roots`, `shield`, `nova`],
  abyss: [`homing`, `pull`, `bastion`, `singularity`],
  kelp: [`lance`, `roots`, `mend`, `storm`],
  pearl: [`beam`, `stun`, `shield`, `domain`],
  current: [`lance`, `sweep`, `dash`, `prism`],
  magma: [`blast`, `field`, `phase`, `nova`],
  thunder: [`chain`, `stun`, `reflect`, `judgment`],
  sand: [`fan`, `sweep`, `dash`, `minefield`],
  sound: [`ring`, `stun`, `orbit`, `prism`],
  gravity: [`homing`, `pull`, `shield`, `singularity`],
  dream: [`homing`, `nightmare`, `mend`, `domain`],
  mirror: [`lance`, `repulse`, `reflect`, `prism`],
  rune: [`mine`, `mines`, `wall`, `barrage`],
  meteor: [`blast`, `field`, `dash`, `judgment`],
  dough: [`fan`, `roots`, `shield`, `minefield`],
  smoke: [`blast`, `stun`, `phase`, `storm`],
  void: [`lance`, `pull`, `bastion`, `minefield`],
  mirage: [`fan`, `mines`, `phase`, `prism`],
  ironwood: [`homing`, `roots`, `shield`, `minefield`],
  solar: [`beam`, `stun`, `bastion`, `nova`],
  lunar: [`fan`, `sweep`, `mend`, `domain`],
  chaos: [`chain`, `mines`, `wall`, `judgment`],
  order: [`beam`, `field`, `reflect`, `judgment`],
  prism: [`beam`, `sweep`, `orbit`, `prism`],
  frost: [`fan`, `roots`, `mend`, `storm`],
};
var W2_AWAKENED_MOVESETS = {
  abyss: [`homing`, `pull`, `reflect`, `singularity`],
  kelp: [`lance`, `roots`, `mend`, `domain`],
  pearl: [`beam`, `stun`, `orbit`, `nova`],
  current: [`lance`, `sweep`, `phase`, `prism`],
  magma: [`blast`, `field`, `bastion`, `judgment`],
  sand: [`fan`, `sweep`, `phase`, `minefield`],
  sound: [`ring`, `nightmare`, `orbit`, `prism`],
  gravity: [`homing`, `pull`, `shield`, `domain`],
  mirror: [`lance`, `repulse`, `shield`, `prism`],
  rune: [`mine`, `roots`, `wall`, `barrage`],
  meteor: [`blast`, `sweep`, `dash`, `judgment`],
  dough: [`blast`, `field`, `bastion`, `nova`],
  dream: [`beam`, `nightmare`, `mend`, `domain`],
  smoke: [`blast`, `field`, `phase`, `minefield`],
  void: [`lance`, `pull`, `bastion`, `domain`],
  mirage: [`fan`, `mines`, `dash`, `prism`],
  ironwood: [`homing`, `roots`, `bastion`, `minefield`],
  solar: [`beam`, `stun`, `reflect`, `nova`],
  lunar: [`fan`, `roots`, `mend`, `judgment`],
  thunder: [`chain`, `sweep`, `orbit`, `prism`],
};
var W456_MOVE_VARIANTS = [
  [`fan`, `lance`, `homing`, `beam`, `ring`, `blast`, `chain`],
  [`nightmare`, `roots`, `pull`, `repulse`, `field`, `mines`, `stun`, `sweep`],
  [`shield`, `dash`, `mend`, `orbit`, `bastion`, `phase`, `wall`, `reflect`],
  [`nova`, `judgment`, `storm`, `singularity`, `minefield`, `prism`, `barrage`],
];
function world456MoveProfile(id, world, awakened) {
  let elements = world === 4 ? W4 : world === 5 ? W5 : world === 6 ? W6 : null,
    elementIndex = elements?.findIndex((element) => element.id === id) ?? -1;
  if (elementIndex < 0) return null;
  let profileIndex =
      (world === 4
        ? elementIndex
        : world === 5
          ? W4.length + elementIndex
          : W4.length + W5.length + elementIndex) +
      (awakened ? W4.length + W5.length + W6.length : 0),
    ordinal = (profileIndex * 29 + 17) % 3136;
  return W456_MOVE_VARIANTS.map((variants) => {
    let variant = variants[ordinal % variants.length];
    ordinal = Math.floor(ordinal / variants.length);
    return variant;
  });
}
function castWorld2Move(id, slot, ctx) {
  let profile =
    ctx.world === 4 || ctx.world === 5 || ctx.world === 6
      ? world456MoveProfile(id, ctx.world, ctx.awakened)
      : ctx.awakened
        ? W2_AWAKENED_MOVESETS[id]
        : W2_MOVESETS[id];
  if (!profile || slot < 0 || slot > 3) return !1;
  let {
      engine,
      st,
      hero,
      color,
      aimAngle,
      target,
      dmg,
      awakened,
      shoot,
      spawn,
      pool,
      mine,
      visual,
      move,
    } = ctx,
    variant = profile[slot],
    world2Index = W2.findIndex((element) => element.id === id),
    bonus = Math.max(0, world2Index % 4),
    power = (amount) => dmg(amount * (1 + bonus * 0.035)),
    prime = (enemy) => (enemy.mark = Math.max(enemy.mark || 0, 4)),
    hit = (enemy, amount, moveSlot = slot) =>
      engine.hitEnemy(enemy, power(amount), id, moveSlot, awakened),
    hitCircle = (center, radius, amount) => {
      for (let enemy of engine.enemies())
        Math.hypot(enemy.x - center.x, enemy.y - center.y) <=
          radius + enemy.r && hit(enemy, amount);
      visual(center.x, center.y, radius);
    },
    aimed = target || {
      x: hero.x + Math.cos(aimAngle) * 170,
      y: hero.y + Math.sin(aimAngle) * 170,
    };

  if (slot === 0) {
    if (variant === `fan`) {
      let count = 3 + (bonus % 2);
      for (let index = 0; index < count; index++)
        shoot(aimAngle + (index - (count - 1) / 2) * 0.16, {
          speed: 500,
          radius: 6,
          damage: power(22),
          style: `shard`,
          pierce: 1,
        });
    } else if (variant === `lance`)
      shoot(aimAngle, {
        speed: 760,
        radius: 8,
        damage: power(48),
        style: `bolt`,
        pierce: 5,
        knockback: 20,
      });
    else if (variant === `homing`)
      for (let index = 0; index < 2; index++)
        shoot(aimAngle + (index ? 0.11 : -0.11), {
          speed: 320,
          radius: 10,
          damage: power(30),
          homing: !0,
          pull: 26,
          style: `star`,
        });
    else if (variant === `beam`)
      engine.beam(hero, aimAngle, 480, 38, power(46), id, slot, !1);
    else if (variant === `ring`)
      for (let index = 0; index < 8; index++)
        spawn((index / 8) * _, {
          speed: 400,
          radius: 6,
          damage: power(17),
          style: `ring`,
          pierce: 1,
        });
    else if (variant === `blast`)
      shoot(aimAngle, {
        speed: 410,
        radius: 11,
        damage: power(38),
        splash: 62,
        knockback: 30,
        accel: 100,
      });
    else if (variant === `chain` && target) {
      hit(target, 34);
      engine.chain(target, power(22), 4 + bonus);
      engine.burst(target.x, target.y, color, 9);
    } else {
      mine(aimed.x, aimed.y, {
        blast: 76,
        fuse: 0.35,
        damage: power(58),
        stun: 0.55,
      });
      visual(aimed.x, aimed.y, 30);
    }
    return !0;
  }

  if (slot === 1) {
    if (variant === `nightmare`) {
      let radius = 150 + bonus * 6;
      for (let enemy of engine.enemies()) {
        if (Math.hypot(enemy.x - aimed.x, enemy.y - aimed.y) > radius + enemy.r)
          continue;
        enemy.stun = Math.max(enemy.stun || 0, 1.1);
        enemy.slow = Math.max(enemy.slow || 0, 2.2);
        hit(enemy, 30);
      }
      visual(aimed.x, aimed.y, radius);
    } else if (variant === `roots`) {
      pool(hero.x, hero.y, 100 + bonus * 8, 3.8, power(10), {
        root: 1.8,
        slow: 1.2,
      });
      for (let enemy of engine.enemies())
        Math.hypot(enemy.x - hero.x, enemy.y - hero.y) < 108 &&
          ((enemy.root = Math.max(enemy.root || 0, 1.8)), prime(enemy));
    } else if (variant === `pull`) {
      for (let enemy of engine.enemies()) {
        let distance = Math.hypot(enemy.x - aimed.x, enemy.y - aimed.y) || 1;
        if (distance > 190 + enemy.r) continue;
        let pull = Math.min(42, Math.max(0, distance - 28));
        ((enemy.x += ((aimed.x - enemy.x) / distance) * pull),
          (enemy.y += ((aimed.y - enemy.y) / distance) * pull),
          (enemy.slow = Math.max(enemy.slow || 0, 1.6)),
          prime(enemy));
      }
      visual(aimed.x, aimed.y, 190);
      engine.after(0.35, () => hitCircle(aimed, 108, 48));
    } else if (variant === `repulse`) {
      for (let enemy of engine.enemies()) {
        let distance = Math.hypot(enemy.x - hero.x, enemy.y - hero.y) || 1;
        if (distance > 160 + enemy.r) continue;
        ((enemy.x += ((enemy.x - hero.x) / distance) * 54),
          (enemy.y += ((enemy.y - hero.y) / distance) * 54),
          hit(enemy, 28),
          (enemy.stun = Math.max(enemy.stun || 0, 0.35)),
          prime(enemy));
      }
      visual(hero.x, hero.y, 160);
    } else if (variant === `field`) {
      let radius = 116 + bonus * 7;
      pool(aimed.x, aimed.y, radius, 4.5, power(12), {
        burn: id === `magma` || id === `meteor` || id === `solar`,
        poison: id === `smoke` || id === `chaos` ? 4 : 0,
        slow: 1.5,
      });
      for (let enemy of engine.enemies()) {
        if (Math.hypot(enemy.x - aimed.x, enemy.y - aimed.y) < radius + enemy.r)
          prime(enemy);
      }
    } else if (variant === `mines`) {
      for (let index = 0; index < 6; index++) {
        let angle = (index / 6) * _;
        mine(hero.x + Math.cos(angle) * 64, hero.y + Math.sin(angle) * 64, {
          blast: 54,
          fuse: 0.55,
          damage: power(32),
        });
        for (let enemy of engine.enemies()) {
          if (
            Math.hypot(
              enemy.x - (hero.x + Math.cos(angle) * 64),
              enemy.y - (hero.y + Math.sin(angle) * 64),
            ) < 54 + enemy.r
          )
            prime(enemy);
        }
      }
      visual(hero.x, hero.y, 88);
    } else if (variant === `stun`) {
      for (let enemy of engine.enemies())
        Math.hypot(enemy.x - hero.x, enemy.y - hero.y) < 210 + enemy.r &&
          ((enemy.stun = Math.max(enemy.stun || 0, 0.8)),
          prime(enemy),
          hit(enemy, 24));
      visual(hero.x, hero.y, 210);
    } else if (variant === `sweep`) {
      engine.beam(hero, aimAngle, 350, 118, power(44), id, slot, !1);
      for (let enemy of engine.enemies()) {
        let distance = Math.hypot(enemy.x - hero.x, enemy.y - hero.y),
          direction = Math.atan2(enemy.y - hero.y, enemy.x - hero.x),
          difference = Math.atan2(
            Math.sin(direction - aimAngle),
            Math.cos(direction - aimAngle),
          );
        distance < 350 + enemy.r &&
          Math.abs(difference) < 0.35 &&
          ((enemy.x += Math.cos(aimAngle) * 38), prime(enemy));
      }
    } else {
      if (target) {
        hit(target, 30);
        prime(target);
        engine.chain(target, power(30), 6 + bonus);
      }
      visual(aimed.x, aimed.y, 132);
    }
    return !0;
  }

  if (slot === 2) {
    if (variant === `shield`) {
      ((st.shield = Math.max(st.shield, 10 + bonus * 2)),
        (st.reflect = Math.max(st.reflect, 3.2)),
        (st.invuln = Math.max(st.invuln, 0.55)));
      visual(hero.x, hero.y, 74);
    } else if (variant === `dash`) {
      move(aimAngle, 142 + bonus * 8);
      ((st.invuln = Math.max(st.invuln, 0.5)),
        hitCircle(hero, 74, 26),
        pool(hero.x, hero.y, 62, 1.8, power(8), { slow: 1.4 }));
    } else if (variant === `mend`) {
      (engine.cleanse(),
        engine.heal(24 + bonus * 3),
        (st.shield = Math.max(st.shield, 5 + bonus)));
      engine.after(0.7, () => engine.heal(12 + bonus * 2));
      visual(hero.x, hero.y, 66);
    } else if (variant === `orbit`) {
      for (let index = 0; index < 4; index++) {
        let angle = (index / 4) * _;
        st.blades.push({
          angle,
          color,
          damage: power(25),
          elementId: id,
          awakened: !1,
          life: 5,
          orbit: 58,
          cool: 0,
          x: hero.x + Math.cos(angle) * 58,
          y: hero.y + Math.sin(angle) * 58,
        });
      }
      (st.shield = Math.max(st.shield, 5 + bonus),
        visual(hero.x, hero.y, 82));
    } else if (variant === `bastion`) {
      ((st.shield = Math.max(st.shield, 8 + bonus)),
        hitCircle(hero, 122, 34));
      for (let enemy of engine.enemies()) {
        let distance = Math.hypot(enemy.x - hero.x, enemy.y - hero.y) || 1;
        distance < 126 &&
          ((enemy.x += ((enemy.x - hero.x) / distance) * 62),
          (enemy.y += ((enemy.y - hero.y) / distance) * 62));
      }
    } else if (variant === `phase`) {
      move(aimAngle + Math.PI, 96);
      (engine.cleanse(),
        engine.heal(18 + bonus * 2),
        (st.invuln = Math.max(st.invuln, 1.1)),
        (st.moveSpeed *= 1.2));
      engine.after(2, () => (st.moveSpeed /= 1.2));
      visual(hero.x, hero.y, 54);
    } else if (variant === `wall`) {
      (engine.placeWall(aimAngle),
        engine.placeWall(aimAngle + Math.PI / 2),
        (st.shield = Math.max(st.shield, 9 + bonus * 2)));
    } else {
      ((st.reflect = Math.max(st.reflect, 6)),
        (st.invuln = Math.max(st.invuln, 0.8)),
        (st.shield = Math.max(st.shield, 6 + bonus)));
      for (let enemy of engine.enemies())
        Math.hypot(enemy.x - hero.x, enemy.y - hero.y) < 112 &&
          (enemy.mark = Math.max(enemy.mark || 0, 4));
      visual(hero.x, hero.y, 112);
    }
    return !0;
  }

  if (variant === `nova`) {
    let novaCenter =
      id === `dough` && awakened
        ? target
          ? { x: target.x, y: target.y }
          : null
        : hero;
    if (!novaCenter) return !0;
    for (let pulse = 0; pulse < 3; pulse++)
      engine.after(pulse * 0.22, () =>
        hitCircle(novaCenter, 146 + pulse * 34, 52 - pulse * 8),
      );
  } else if (variant === `judgment`) {
    let enemies = [...engine.enemies()];
    enemies.forEach((enemy, index) => {
      let x = enemy.x,
        y = enemy.y;
      engine.after(index * 0.07, () => {
        if (enemy.dead) return;
        engine.effect({ kind: `line`, fromX: x, fromY: 0, x, y, color, duration: 0.35 });
        hit(enemy, 82);
        enemy.stun = Math.max(enemy.stun || 0, 0.65);
      });
    });
  } else if (variant === `storm`) {
    let radius = 178 + bonus * 8;
    pool(aimed.x, aimed.y, radius, 5, power(16), {
      slow: 2.4,
    });
    for (let enemy of engine.enemies())
      Math.hypot(enemy.x - aimed.x, enemy.y - aimed.y) < radius + enemy.r &&
        (enemy.root = Math.max(enemy.root || 0, 1));
    engine.after(0.45, () => hitCircle(aimed, radius, 58));
  } else if (variant === `singularity`) {
    for (let enemy of engine.enemies()) {
      let distance = Math.hypot(enemy.x - aimed.x, enemy.y - aimed.y) || 1;
      if (distance > 300 + enemy.r) continue;
      let pull = Math.min(110, Math.max(0, distance - 32));
      ((enemy.x += ((aimed.x - enemy.x) / distance) * pull),
        (enemy.y += ((aimed.y - enemy.y) / distance) * pull));
    }
    visual(aimed.x, aimed.y, 300);
    engine.after(0.38, () => hitCircle(aimed, 164, 92));
  } else if (variant === `minefield`) {
    for (let index = 0; index < 10; index++) {
      let angle = (index / 10) * _;
      mine(hero.x + Math.cos(angle) * 92, hero.y + Math.sin(angle) * 92, {
        blast: 70,
        fuse: 0.45 + (index % 3) * 0.12,
        damage: power(46),
        stun: 0.35,
      });
    }
    visual(hero.x, hero.y, 118);
  } else if (variant === `prism`) {
    for (let beam = -1; beam <= 1; beam++)
      engine.beam(hero, aimAngle + beam * 0.28, 520, 66, power(64), id, slot, !1);
    for (let enemy of engine.enemies())
      Math.hypot(enemy.x - hero.x, enemy.y - hero.y) < 170 &&
        (enemy.stun = Math.max(enemy.stun || 0, 1));
  } else if (variant === `barrage`) {
    for (let wave = 0; wave < 2; wave++)
      for (let index = 0; index < 12; index++)
        engine.after(wave * 0.18, () =>
          spawn((index / 12) * _ + wave * 0.12, {
            speed: 390 + wave * 60,
            radius: 7,
            damage: power(26),
            style: `shard`,
            pierce: 2,
            knockback: 22,
          }),
        );
  } else {
    for (let enemy of engine.enemies())
      (hit(enemy, 68),
        (enemy.mark = Math.max(enemy.mark || 0, 7)),
        (enemy.stun = Math.max(enemy.stun || 0, 0.55)));
    (engine.heal(18 + bonus * 3),
      (st.shield = Math.max(st.shield, 9 + bonus * 2)));
    visual(hero.x, hero.y, Math.max(engine.w, engine.h));
  }
  return !0;
}
function v(e, t) {
  let n = e.st,
    r = e.element();
  if (!r) return;
  let nId = r.id,
    world2Style = r.combatId,
    awakening = e.awakening(r);
  if (world2Style) r = { ...r, id: world2Style };
  let a = n.player,
    o = r.color,
    s = awakening,
    c = e.moveAwakened(nId, t),
    l = s?.form || null,
    u = e.nearestEnemy(),
    d = e.moveDir(),
    f = u ? Math.atan2(u.y - a.y, u.x - a.x) : Math.atan2(d.y, d.x),
    p = i[t].toUpperCase(),
    m = c ? s.moves[t] : r.baseMoves[t],
    h = (c ? 1.65 : 1) * (n.rage > 0 ? 1.6 : 1) * (r.might || 1),
    v = (e) => e * h * n.damageBoost * n.abilityBoost,
    y = (e, t, n) => Math.max(t, Math.min(n, e));
  n.abilityTimers[t] =
    (nId === `math` && t === 0
      ? 0.5
      : nId === `mathematics` && t === 0
        ? 18
        : [5, 8, 12, 16][t] *
          (c ? 1.25 : 1) *
          n.attackSpeed *
          n.abilitySpeed) /
    e.elementTraitMultiplier(`attackSpeed`);
  let moveVfx = {
    fruitId: nId,
    variantName: c ? s?.name || r.name : r.name,
    form: l,
    awakened: c,
    slot: t,
    world: r.world || 1,
  };
  let focus =
      t === 2
    ? a
    : u || {
        x: a.x + Math.cos(f) * 120,
        y: a.y + Math.sin(f) * 120,
      };
  if (!(nId === `dough` && c && t === 3 && !u))
    e.effect({
      kind: `sigil`,
      x: focus.x,
      y: focus.y,
      radius: t === 3 ? 68 : 54,
      color: o,
      ...moveVfx,
      duration: c ? 0.9 : 0.72,
    });
  let b = (t, n, r, i = `area`) =>
      e.effect({
        kind: i,
        x: t,
        y: n,
        radius: r,
        color: o,
        key: p,
        label: m,
        ...moveVfx,
        duration: 0.6,
      }),
    x = (n, i, a) => {
      for (let o of e.enemies())
        Math.hypot(o.x - n.x, o.y - n.y) <= i + o.r &&
          e.hitEnemy(o, a, r.id, t, c);
      b(n.x, n.y, i);
    },
    S = (n, i, a, s = {}) =>
      e.addShot({
        x: n,
        y: i,
        vx: Math.cos(a) * (s.speed || 400),
        vy: Math.sin(a) * (s.speed || 400),
        r: s.radius || 6,
        damage: s.damage ?? v(30),
        color: o,
        ...moveVfx,
        elementId: s.elementId || r.id,
        index: s.index ?? t,
        awakened: s.awakened ?? c,
        style: s.style,
        pierce: s.pierce || 0,
        bounce: s.bounce || 0,
        homing: s.homing || !1,
        returnToPlayer: s.returnToPlayer || !1,
        pull: s.pull || 0,
        knockback: s.knockback || 0,
        splash: s.splash || 0,
        split: s.split || 0,
        curve: s.curve || 0,
        accel: s.accel || 0,
        freeze: s.freeze || 0,
        stun: s.stun || 0,
        life: s.life || 3,
      }),
    C = (e, t) => S(a.x, a.y, e, t),
    w = (t, n, r, i, a, s = {}) =>
      e.addPool({
        x: t,
        y: n,
        r,
        life: i,
        dps: a,
        color: o,
        key: p,
        label: m,
        ...s,
      }),
    T = (n, i, a = {}) =>
      e.addMine({
        x: n,
        y: i,
        color: o,
        elementId: r.id,
        index: t,
        awakened: c,
        ...a,
      }),
    E = (e, t = {}) => {
      let i = t.radius || 46;
      for (let s = 0; s < e; s++) {
        let l = (s / e) * _;
        n.blades.push({
          angle: l,
          color: o,
          damage: t.damage ?? v(24),
          elementId: r.id,
          awakened: c,
          life: t.life || 4.5,
          orbit: i,
          cool: 0,
          x: a.x + Math.cos(l) * i,
          y: a.y + Math.sin(l) * i,
        });
      }
      b(a.x, a.y, i + 20);
    },
    D = (t, n) => {
      (e.burst(a.x, a.y, o, 10),
        (a.x = y(a.x + Math.cos(t) * n, 25, e.w - 25)),
        (a.y = y(a.y + Math.sin(t) * n, 25, e.h - 25)),
        e.burst(a.x, a.y, o, 10));
    },
    O = (n, i, o) => {
      let s = 0;
      for (let o of e.enemies()) {
        if (Math.hypot(o.x - a.x, o.y - a.y) > n + o.r) continue;
        let l = o.hp;
        (e.hitEnemy(o, i, r.id, t, c), (s += Math.max(0, l - o.hp)));
      }
      return (e.heal(s * o), b(a.x, a.y, n), s);
    },
    k = g[r.id];
  if (
    world2Style &&
    castWorld2Move(nId, t, {
      engine: e,
      st: n,
      hero: a,
      color: o,
      aimAngle: f,
      target: u,
      dmg: v,
      awakened: c,
      shoot: (angle, options = {}) =>
        C(angle, { ...options, elementId: nId, awakened: c }),
      spawn: (angle, options = {}) =>
        S(a.x, a.y, angle, {
          elementId: nId,
          index: t,
          awakened: c,
          ...options,
        }),
      pool: w,
      mine: (x, y, options = {}) =>
        T(x, y, {
          elementId: nId,
          index: t,
          awakened: c,
          ...options,
        }),
      visual: b,
      move: D,
      world: e.element()?.world || 1,
    })
  )
    return;
  if (nId === `mathematics`) {
    if (t === 0) {
      n.mathImaginaryTime = 10;
      e.effect({
        kind: `area`,
        x: a.x,
        y: a.y,
        radius: 54,
        color: o,
        key: p,
        label: m,
        duration: 1,
      });
      e.addLog(`IMAGINARY ZONE`, `You are immune to all damage for 10 seconds.`);
      e.emit();
      return;
    }
    if (t === 1) {
      let enemies = e.enemies(),
        damage = Math.max(180, ...enemies.map((enemy) => enemy.hp + 1));
      for (let index = -1; index <= 1; index++)
        C(f + index * 0.16, {
          speed: 340,
          radius: 19,
          damage: v(damage),
          style: `ring`,
          homing: !0,
          bounce: Math.max(1, enemies.length),
          splash: 105,
          life: 7,
        });
      e.addLog(`E^(I*PI) CIRCLES`, `Three giant circles ricochet through the room.`);
      return;
    }
    if (t === 2) {
      n.mathFactorialTime = 10;
      for (let shot of n.shots) e.enchantMathProjectile(shot);
      e.effect({
        kind: `area`,
        x: a.x,
        y: a.y,
        radius: 76,
        color: o,
        key: p,
        label: m,
        duration: 0.8,
      });
      e.addLog(`FACTORIAL`, `Projectiles ricochet, accelerate, and grow stronger for 10 seconds.`);
      e.emit();
      return;
    }
    if (t === 3) {
      e.mathCreationReady = !0;
      e.addLog(
        `EPICYCLE BRUSH`,
        `1 Orbital · 2 Rose · 3 Spiral · 4 Grand Epicycle.`,
      );
      e.emit();
      return;
    }
  }
  if (nId === `math`) {
    if (t === 0) {
      let target =
          e.mathPrisonTargetId == null
            ? u
            : e.enemies().find((enemy) => enemy.id === e.mathPrisonTargetId) ||
              u,
        center = target || a,
        targetAngle = target ? Math.atan2(center.y - a.y, center.x - a.x) : f,
        scale = e.mathPrisonScale ?? 1,
        width = Math.max(100, Math.min(e.w, e.h) * 0.42) * scale,
        height = width * Math.sqrt(2),
        turn = e.mathPrisonTurn || 0,
        angle = targetAngle + Math.PI / 2 + turn,
        cosine = Math.cos(targetAngle + turn),
        sine = Math.sin(targetAngle + turn);
      ((e.mathPrisonTargetId = target?.id ?? null),
        (e.mathPrisonScale = scale * 0.5),
        (e.mathPrisonTurn = (turn + Math.PI / 4) % (Math.PI * 2)));
      e.effect({
        kind: `mathPrison`,
        x: center.x,
        y: center.y,
        width,
        height,
        angle,
        color: o,
        duration: 1.6,
      });
      for (let enemy of e.enemies()) {
        let dx = enemy.x - center.x,
          dy = enemy.y - center.y,
          forward = dx * cosine + dy * sine,
          side = -dx * sine + dy * cosine;
        if (
          Math.abs(forward) > height / 2 + enemy.r ||
          Math.abs(side) > width / 2 + enemy.r
        )
          continue;
        enemy.stun = Math.max(enemy.stun || 0, 0.48);
      }
      return;
    }
    if (t === 1) {
      let enemies = [...e.enemies()];
      for (let enemy of enemies) {
        enemy.pause = Math.max(enemy.pause || 0, 0.55);
        for (let index = 0; index < 3; index++)
          e.effect({
            kind: `mathSpin`,
            x: enemy.x,
            y: enemy.y,
            radius: enemy.r + 18,
            angle: (index * Math.PI * 2) / 3,
            color: o,
            key: p,
            label: m,
            duration: 0.55,
          });
      }
      e.after(0.55, () => {
        for (let enemy of enemies)
          !enemy.dead && e.hitEnemy(enemy, enemy.hp + 1, r.id, t, c);
      });
      return;
    }
    if (t === 2) {
      for (let enemy of e.enemies()) {
        let dx = enemy.x - a.x,
          dy = enemy.y - a.y,
          distance = Math.hypot(dx, dy),
          direction = Math.atan2(dy, dx),
          difference = Math.atan2(
            Math.sin(direction - f),
            Math.cos(direction - f),
          );
        if (distance > 360 + enemy.r || Math.abs(difference) > Math.PI / 2)
          continue;
        enemy.x = Math.max(
          20,
          Math.min(e.w - 20, a.x + Math.cos(f) * distance),
        );
        enemy.y = Math.max(
          20,
          Math.min(e.h - 20, a.y + Math.sin(f) * distance),
        );
        enemy.stun = Math.max(enemy.stun || 0, 0.55);
        e.hitEnemy(enemy, v(140), r.id, t, c);
      }
      e.effect({
        kind: `mathNuke`,
        x: a.x,
        y: a.y,
        radius: 360,
        angle: f,
        color: o,
        key: p,
        label: m,
        duration: 0.7,
      });
      return;
    }
    if (t === 3) {
      e.mathCreationReady = !0;
      e.addLog(`MATHEMATICAL CREATION`, `Press 1, 2, or 3 to choose a result.`);
      e.emit();
      return;
    }
  }
  if (
    !(
      k &&
      k(t, {
        engine: e,
        st: n,
        awakened: c,
        hero: a,
        color: o,
        aimAngle: f,
        target: u,
        dmg: v,
        mark: b,
        shoot: C,
        spawn: S,
        pool: w,
        mine: T,
        ring: x,
        orbit: E,
      })
    )
  ) {
    if (t === 0) {
      if (r.id === `fire`) {
        let t = c ? 5 : 3;
        for (let n = 0; n < t; n++)
          e.after(n * (c ? 0.07 : 0.11), () =>
            C(f + (n - (t - 1) / 2) * 0.05, {
              speed: 470,
              radius: 5,
              damage: v(24),
              splash: 34,
              knockback: 8,
            }),
          );
        return;
      }
      if (r.id === `ice`) {
        C(f, {
          speed: 640,
          radius: 5,
          damage: v(c ? 76 : 56),
          style: `bolt`,
          freeze: c ? 3.4 : 2.2,
          split: c ? 6 : 0,
          pierce: +!!c,
        });
        return;
      }
      if (r.id === `nature`) {
        let t = c ? 3 : 2;
        for (let n = 0; n < t; n++)
          e.after(n * 0.1, () =>
            C(f + (n - (t - 1) / 2) * 0.14, {
              speed: 330,
              radius: 7,
              damage: v(36),
              homing: !0,
              style: `star`,
              pierce: 1,
            }),
          );
        return;
      }
      if (r.id === `water`) {
        let t = c ? 4 : 3;
        for (let n = 0; n < t; n++)
          e.after(n * 0.08, () =>
            C(f + (n - (t - 1) / 2) * 0.035, {
              speed: 620,
              radius: 4,
              damage: v(20),
              style: `bolt`,
              knockback: 16,
              pierce: 1,
            }),
          );
        return;
      }
      if (r.id === `light`) {
        let n = c ? 24 : 13,
          i = c ? 520 : 380;
        (e.beam(a, f, i, n, v(c ? 68 : 46), r.id, t, c),
          c &&
            e.after(0.16, () => {
              for (let n of e.enemies())
                n.mark > 0 && e.hitEnemy(n, v(32), r.id, t, !0);
            }));
        return;
      }
      if (r.id === `dark`) {
        (C(f, {
          speed: c ? 340 : 195,
          radius: c ? 10 : 15,
          damage: v(c ? 44 : 34),
          pierce: 99,
          pull: c ? 150 : 200,
          accel: c ? 260 : 0,
        }),
          c &&
            (e.after(0.12, () =>
              C(f + 0.42, {
                speed: 280,
                radius: 9,
                damage: v(26),
                pierce: 99,
                pull: 110,
              }),
            ),
            e.after(0.12, () =>
              C(f - 0.42, {
                speed: 280,
                radius: 9,
                damage: v(26),
                pierce: 99,
                pull: 110,
              }),
            )));
        return;
      }
      if (r.id === `poison`) {
        let t = c ? 4 : 3;
        for (let n = 0; n < t; n++)
          e.after(n * 0.06, () =>
            C(f + (n - (t - 1) / 2) * 0.12, {
              speed: 430,
              radius: 4,
              damage: v(16),
              style: `shard`,
              curve: (n % 2 ? -1 : 1) * (c ? 5.2 : 3.6),
              pierce: 1,
            }),
          );
        return;
      }
      if (r.id === `electric`) {
        c
          ? e.beam(a, f, 520, 16, v(94), r.id, t, !0)
          : u && (e.zap(u, v(44), 0.35, o, p, m), e.chain(u, v(24), 2));
        return;
      }
      if (r.id === `crystal`) {
        C(f, {
          speed: c ? 580 : 500,
          radius: 6,
          damage: v(c ? 52 : 34),
          style: `shard`,
          bounce: c ? 0 : 3,
          split: c ? 6 : 0,
          pierce: +!!c,
        });
        return;
      }
      if (r.id === `metal`) {
        c
          ? C(f, {
              speed: 400,
              radius: 13,
              damage: v(92),
              splash: 62,
              knockback: 64,
              accel: 220,
            })
          : C(f, {
              speed: 720,
              radius: 4,
              damage: v(46),
              style: `bolt`,
              pierce: 3,
              knockback: 18,
            });
        return;
      }
      if (r.id === `blood`) {
        e.hurtPlayer(c ? 4 : 3, !0);
        let t = c ? 4 : 3;
        for (let n = 0; n < t; n++)
          e.after(n * 0.06, () =>
            C(f + (n - (t - 1) / 2) * 0.06, {
              speed: 640,
              radius: 4,
              damage: v(c ? 32 : 24),
              style: `bolt`,
              pierce: 1,
            }),
          );
        return;
      }
      if (r.id === `time`) {
        let n = u
          ? { x: u.x, y: u.y }
          : { x: a.x + Math.cos(f) * 150, y: a.y + Math.sin(f) * 150 };
        (C(f, {
          speed: 780,
          radius: 7,
          damage: v(c ? 130 : 100),
          style: `ring`,
          pierce: 3,
        }),
          e.after(0.4, () => {
            for (let i of e.enemies())
              Math.hypot(i.x - n.x, i.y - n.y) > 120 + i.r ||
                (e.hitEnemy(i, v(c ? 90 : 70), r.id, t, c),
                (i.slow = Math.max(i.slow, 4)),
                (i.pause = Math.max(i.pause || 0, 0.6)));
            b(n.x, n.y, 120);
          }));
        return;
      }
      if (r.id === `wind`) {
        if (!c) {
          C(f, {
            speed: 700,
            radius: 5,
            damage: v(40),
            style: `bolt`,
            pierce: 2,
            knockback: 26,
          });
          return;
        }
        for (let t = 0; t < 3; t++)
          e.after(t * 0.08, () =>
            C(f, {
              speed: 760,
              radius: 6,
              damage: v(46),
              style: `bolt`,
              pierce: 99,
              knockback: 40,
            }),
          );
        n.shake = Math.max(n.shake, 0.06);
        return;
      }
      if (r.id === `soul`) {
        if (!c) {
          C(f, { speed: 300, radius: 9, damage: v(34), homing: !0, pierce: 1 });
          return;
        }
        if (l === `life`) {
          (e.beam(a, f, 380, 16, v(50), r.id, t, !0), e.heal(22));
          return;
        }
        e.beam(a, f, 260, 70, v(44), r.id, t, !0);
        for (let n of e.enemies()) {
          let i = Math.hypot(n.x - a.x, n.y - a.y),
            o = Math.atan2(n.y - a.y, n.x - a.x),
            s = Math.atan2(Math.sin(o - f), Math.cos(o - f));
          i > 300 ||
            Math.abs(s) > 0.6 ||
            (n.hp < n.maxHp * 0.4 && e.hitEnemy(n, v(90), r.id, t, !0));
        }
        return;
      }
      if (r.id === `space`) {
        C(f, {
          speed: c ? 580 : 480,
          radius: 7,
          damage: v(c ? 58 : 42),
          style: `ring`,
          homing: !0,
          pierce: c ? 3 : 2,
          pull: c ? 170 : 120,
        });
        return;
      }
      if (r.id === `creation`) {
        for (let t = 1; t <= 3; t++) {
          let n = {
            x: a.x + Math.cos(f) * t * 62,
            y: a.y + Math.sin(f) * t * 62,
          };
          e.after(t * 0.05, () =>
            T(n.x, n.y, { blast: 54, fuse: 0.7, damage: v(46), stun: 0.4 }),
          );
        }
        return;
      }
      let i = c ? 5 : 3;
      for (let t = 0; t < i; t++)
        e.after(t * 0.07, () =>
          C(f + (t - (i - 1) / 2) * 0.1, {
            speed: 530,
            radius: 5,
            damage: v(c ? 26 : 19),
            style: `shard`,
            bounce: c ? 2 : 1,
          }),
        );
      return;
    }
    if (t === 1) {
      if (r.id === `fire`) {
        let e = c ? 16 : 12;
        for (let t = 0; t < e; t++)
          C((t / e) * _, { speed: 330, radius: 6, damage: v(22), splash: 30 });
        w(a.x, a.y, c ? 98 : 76, 2.4, v(9), { burn: !0 });
        return;
      }
      if (r.id === `ice`) {
        let e = c ? 9 : 5;
        for (let t = 0; t < e; t++)
          C(f + (t - (e - 1) / 2) * 0.16, {
            speed: 400,
            radius: 4,
            damage: v(20),
            style: `shard`,
            split: 3,
            freeze: 1.1,
          });
        return;
      }
      if (r.id === `nature`) {
        let n = c ? 255 : 205;
        for (let i of e.enemies()) {
          let o = Math.hypot(i.x - a.x, i.y - a.y);
          if (o > n + i.r) continue;
          let s = Math.atan2(i.y - a.y, i.x - a.x),
            l = Math.atan2(Math.sin(s - f), Math.cos(s - f));
          Math.abs(l) > 0.66 ||
            ((i.root = Math.max(i.root, c ? 3.4 : 2.2)),
            c &&
              o > 1 &&
              ((i.x += ((a.x - i.x) / o) * 46),
              (i.y += ((a.y - i.y) / o) * 46)),
            e.hitEnemy(i, v(42), r.id, t, c));
        }
        b(a.x + Math.cos(f) * n * 0.4, a.y + Math.sin(f) * n * 0.4, n * 0.7);
        return;
      }
      if (r.id === `water`) {
        let t = (e) =>
          C(f + e, {
            speed: 250,
            radius: 16,
            damage: v(44),
            pierce: 99,
            knockback: c ? 115 : 78,
            style: `ring`,
          });
        (t(0),
          c && (e.after(0.12, () => t(-0.24)), e.after(0.24, () => t(0.24))));
        return;
      }
      if (r.id === `light`) {
        let n = c ? 245 : 185;
        for (let i of e.enemies())
          Math.hypot(i.x - a.x, i.y - a.y) > n + i.r ||
            ((i.stun = Math.max(i.stun || 0, c ? 1.7 : 1.1)),
            (i.mark = Math.max(i.mark, c ? 8 : 5)),
            c && e.hitEnemy(i, v(40), r.id, t, !0));
        b(a.x, a.y, n);
        return;
      }
      if (r.id === `dark`) {
        let t = u || a,
          n = c ? 265 : 210;
        for (let r of e.enemies()) {
          let e = Math.hypot(r.x - t.x, r.y - t.y) || 1;
          if (e > n) continue;
          let i = (e - 26) * (c ? 0.85 : 0.6);
          ((r.x += ((t.x - r.x) / e) * i), (r.y += ((t.y - r.y) / e) * i));
        }
        (b(t.x, t.y, n),
          e.after(0.32, () => x(t, c ? 136 : 104, v(c ? 80 : 56))));
        return;
      }
      if (r.id === `poison`) {
        let e = u || a;
        w(e.x, e.y, c ? 134 : 100, c ? 6 : 4.5, v(10), {
          poison: c ? 9 : 7,
          slow: 1.7,
          glitch: c ? 2.4 : 0,
        });
        return;
      }
      if (r.id === `electric`) {
        if (!u) return;
        (e.hitEnemy(u, v(c ? 42 : 28), r.id, t, c),
          e.chain(u, v(c ? 54 : 38), c ? 7 : 4),
          e.after(0.28, () => {
            for (let t of e.enemies())
              Math.hypot(t.x - a.x, t.y - a.y) < (c ? 190 : 140) &&
                (t.stun = Math.max(t.stun, c ? 1.2 : 0.7));
          }));
        return;
      }
      if (r.id === `crystal`) {
        let t = c ? 12 : 4;
        for (let n = 0; n < t; n++) {
          let r = c ? (n / t) * _ : f + (n - (t - 1) / 2) * 0.22;
          e.after(n * 0.03, () =>
            C(r, {
              speed: 470,
              radius: 5,
              damage: v(20),
              style: `shard`,
              split: 3,
            }),
          );
        }
        return;
      }
      if (r.id === `metal`) {
        if (
          (E(c ? 6 : 3, {
            radius: c ? 56 : 44,
            damage: v(c ? 30 : 24),
            life: c ? 6 : 4.6,
          }),
          c)
        )
          for (let t = 0; t < 10; t++)
            e.after(t * 0.02, () =>
              C((t / 10) * _, {
                speed: 390,
                radius: 4,
                damage: v(18),
                style: `shard`,
                pierce: 1,
              }),
            );
        return;
      }
      if (r.id === `blood`) {
        let t = c ? 3 : 2;
        for (let n = 0; n < t; n++)
          e.after(n * 0.14, () =>
            C(f, {
              speed: 280,
              radius: 15,
              damage: v(c ? 38 : 30),
              pierce: 99,
              knockback: 46,
              style: `ring`,
            }),
          );
        let n = { x: a.x + Math.cos(f) * 118, y: a.y + Math.sin(f) * 118 };
        (w(n.x, n.y, c ? 108 : 88, 3.4, v(9), { slow: 1.4 }),
          O(70, v(14), 0.3));
        return;
      }
      if (r.id === `time`) {
        let i = u || a,
          o = c ? 300 : 250;
        for (let n of e.enemies())
          Math.hypot(n.x - i.x, n.y - i.y) > o + n.r ||
            ((n.pause = Math.max(n.pause || 0, c ? 9 : 7)),
            (n.slow = Math.max(n.slow, 6)),
            e.hitEnemy(n, v(c ? 120 : 90), r.id, t, c));
        ((n.enemyShots = n.enemyShots.filter(
          (e) => Math.hypot(e.x - i.x, e.y - i.y) > o,
        )),
          b(i.x, i.y, o));
        return;
      }
      if (r.id === `wind`) {
        if (!c) {
          for (let e = 0; e < 9; e++)
            C((e / 9) * _, {
              speed: 380,
              radius: 5,
              damage: v(20),
              style: `shard`,
              curve: 3.2,
              knockback: 14,
            });
          return;
        }
        let t = (e) =>
          C(f + e, {
            speed: 250,
            radius: 17,
            damage: v(42),
            pierce: 99,
            style: `ring`,
            knockback: 110,
          });
        (t(0), e.after(0.14, () => t(-0.22)), e.after(0.28, () => t(0.22)));
        return;
      }
      if (r.id === `soul`) {
        if (!c) {
          for (let n of e.enemies()) {
            if (Math.hypot(n.x - a.x, n.y - a.y) > 210 + n.r) continue;
            let i = Math.atan2(n.y - a.y, n.x - a.x),
              o = Math.atan2(Math.sin(i - f), Math.cos(i - f));
            Math.abs(o) > 0.8 ||
              ((n.slow = Math.max(n.slow, 2.2)),
              (n.stun = Math.max(n.stun || 0, 0.4)),
              e.hitEnemy(n, v(34), r.id, t, !1));
          }
          b(a.x + Math.cos(f) * 90, a.y + Math.sin(f) * 90, 120);
          return;
        }
        if (l === `life`) {
          for (let t = 0; t < 3; t++)
            e.after(t * 0.3, () => {
              (e.heal(12), x(a, 150 + t * 20, v(26)));
            });
          return;
        }
        let n = u || a;
        w(n.x, n.y, 130, 5, v(11), { slow: 2.6, poison: 5 });
        for (let t = 0; t < 6; t++)
          e.after(t * 0.04, () =>
            S(n.x, n.y, (t / 6) * _, {
              speed: 170,
              radius: 6,
              damage: v(16),
              style: `shard`,
            }),
          );
        return;
      }
      if (r.id === `space`) {
        let n = c ? 235 : 195;
        for (let i of e.enemies()) {
          if (Math.hypot(i.x - a.x, i.y - a.y) > n + i.r) continue;
          let o = i.x,
            s = i.y;
          (e.hitEnemy(i, v(c ? 56 : 42), r.id, t, c),
            !i.dead &&
              (T(o, s, {
                blast: 48,
                fuse: 0.45,
                damage: v(c ? 34 : 24),
                stun: 0.4,
              }),
              (i.x = y(a.x - (o - a.x), 25, e.w - 25)),
              (i.y = y(a.y - (s - a.y), 25, e.h - 25)),
              (i.stun = Math.max(i.stun || 0, c ? 0.8 : 0.5))));
        }
        b(a.x, a.y, n);
        return;
      }
      if (r.id === `creation`) {
        let t = c ? 6 : 4;
        for (let n = 0; n < t; n++) e.placeWall((n / t) * _ + f);
        ((n.shield = Math.max(n.shield, c ? 10 : 7)),
          (n.invuln = Math.max(n.invuln, 0.4)));
        for (let t of e.enemies()) {
          let e = Math.hypot(t.x - a.x, t.y - a.y) || 1;
          if (e > 110) continue;
          let n = c ? 52 : 36;
          ((t.x += ((t.x - a.x) / e) * n), (t.y += ((t.y - a.y) / e) * n));
        }
        b(a.x, a.y, 115);
        return;
      }
      let i = u || { x: a.x + Math.cos(f) * 170, y: a.y + Math.sin(f) * 170 };
      w(i.x, i.y, c ? 148 : 116, c ? 6 : 4.5, v(11), {
        glitch: c ? 2.6 : 2,
        slow: 1.8,
      });
      let o = c ? 6 : 4;
      for (let t = 0; t < o; t++)
        e.after(t * 0.08, () =>
          S(i.x, i.y, (t / o) * _, {
            speed: 210,
            radius: 5,
            damage: v(16),
            style: `shard`,
          }),
        );
      return;
    }
    if (t === 2) {
      if (r.id === `fire`) {
        let t = [];
        for (let e = 0; e < (c ? 4 : 3); e++)
          t.push({
            x: a.x - d.x * (26 - e * 16),
            y: a.y - d.y * (26 - e * 16),
          });
        e.shiftPlayer(d, c ? 155 : 110);
        for (let e of t) w(e.x, e.y, c ? 58 : 42, 1.8, v(9), { burn: !0 });
        x(a, c ? 66 : 50, v(30));
        return;
      }
      if (r.id === `ice`) {
        (e.placeWall(f),
          c &&
            (e.placeWall(f + 0.42),
            e.placeWall(f - 0.42),
            w(a.x + Math.cos(f) * 66, a.y + Math.sin(f) * 66, 90, 3, v(8), {
              slow: 3,
            })));
        return;
      }
      if (r.id === `nature`) {
        let t = c ? 4 : 3;
        for (let n = 1; n <= t; n++)
          e.after(n * 0.35, () => e.heal(c ? 22 : 15));
        ((n.abilityTimers = n.abilityTimers.map((e, t) =>
          t === 2 ? e : Math.max(0, e - (c ? 3 : 2)),
        )),
          b(a.x, a.y, 70));
        return;
      }
      if (r.id === `water`) {
        ((n.shield = Math.max(n.shield, c ? 9 : 6)),
          (n.invuln = Math.max(n.invuln, c ? 1.1 : 0.7)),
          w(a.x, a.y, c ? 165 : 125, 2.6, v(5), { slow: 2.4 }));
        return;
      }
      if (r.id === `light`) {
        ((n.shield = Math.max(n.shield, c ? 12 : 8)),
          (n.invuln = Math.max(n.invuln, c ? 1.6 : 1)),
          e.heal(c ? 18 : 10),
          c && (n.reflect = Math.max(n.reflect, 2.5)),
          b(a.x, a.y, 74));
        return;
      }
      if (r.id === `dark`) {
        O(c ? 185 : 145, v(40), c ? 0.8 : 0.55);
        for (let t of e.enemies())
          Math.hypot(t.x - a.x, t.y - a.y) < (c ? 185 : 145) &&
            (t.slow = Math.max(t.slow, 1.6));
        return;
      }
      if (r.id === `poison`) {
        (e.cleanse(), e.heal(c ? 34 : 22));
        let t = c ? 6 : 4;
        for (let e = 0; e < t; e++) {
          let n = (e / t) * _;
          T(a.x + Math.cos(n) * 48, a.y + Math.sin(n) * 48, {
            blast: 48,
            fuse: 0.5,
            damage: v(24),
            poison: c ? 6 : 4,
          });
        }
        b(a.x, a.y, 62);
        return;
      }
      if (r.id === `electric`) {
        (D(f, c ? 190 : 152), (n.invuln = Math.max(n.invuln, 0.45)));
        for (let n of e.enemies())
          Math.hypot(n.x - a.x, n.y - a.y) > 120 ||
            (e.hitEnemy(n, v(c ? 46 : 28), r.id, t, c),
            (n.stun = Math.max(n.stun || 0, c ? 1.4 : 0.8)));
        b(a.x, a.y, 110);
        return;
      }
      if (r.id === `crystal`) {
        if (
          ((n.shield = Math.max(n.shield, c ? 12 : 8)),
          (n.reflect = Math.max(n.reflect, c ? 6 : 4)),
          c)
        )
          for (let e = 0; e < 8; e++) {
            let t = (e / 8) * _;
            T(a.x + Math.cos(t) * 56, a.y + Math.sin(t) * 56, {
              blast: 44,
              fuse: 0.42,
              damage: v(30),
            });
          }
        b(a.x, a.y, 84);
        return;
      }
      if (r.id === `metal`) {
        if (
          ((n.shield = Math.max(n.shield, c ? 20 : 12)),
          (n.invuln = Math.max(n.invuln, c ? 0.8 : 0.4)),
          c)
        ) {
          n.reflect = Math.max(n.reflect, 4);
          for (let e = 0; e < 6; e++) {
            let t = (e / 6) * _;
            T(a.x + Math.cos(t) * 52, a.y + Math.sin(t) * 52, {
              blast: 50,
              fuse: 0.45,
              damage: v(34),
              stun: 0.6,
            });
          }
        }
        b(a.x, a.y, c ? 96 : 70);
        return;
      }
      if (r.id === `blood`) {
        let t = c ? 12 : 9,
          r = c ? 0.22 : 0.15;
        (e.hurtPlayer(t, !0),
          (n.rage = Math.max(n.rage, c ? 8 : 6)),
          (n.lifesteal += r),
          e.after(c ? 8 : 6, () => {
            n.lifesteal = Math.max(0, n.lifesteal - r);
          }),
          e.addLog(
            `OPEN VEIN`,
            `Blood spent: fury and stolen life for a few seconds.`,
          ),
          b(a.x, a.y, 70));
        return;
      }
      if (r.id === `time`) {
        let t = { x: a.x, y: a.y };
        (e.rewind(c ? 5 : 4),
          e.cleanse(),
          e.heal(c ? 100 : 80),
          (n.invuln = Math.max(n.invuln, c ? 3 : 2.4)),
          (n.shield = Math.max(n.shield, c ? 12 : 9)),
          w(t.x, t.y, c ? 170 : 140, c ? 4 : 3.2, v(16), { slow: 4 }),
          x(t, c ? 170 : 140, v(70)),
          b(t.x, t.y, c ? 170 : 140));
        return;
      }
      if (r.id === `wind`) {
        if (!c) {
          for (let n of e.enemies()) {
            let i = Math.hypot(n.x - a.x, n.y - a.y) || 1;
            i > 150 ||
              ((n.x += ((n.x - a.x) / i) * 66),
              (n.y += ((n.y - a.y) / i) * 66),
              e.hitEnemy(n, v(24), r.id, t, !1));
          }
          (D(f + Math.PI, 125),
            (n.invuln = Math.max(n.invuln, 0.4)),
            b(a.x, a.y, 150));
          return;
        }
        (D(f, 120),
          (n.invuln = Math.max(n.invuln, 0.5)),
          e.after(0.14, () => {
            (D(f, 120), (n.invuln = Math.max(n.invuln, 0.5)), x(a, 110, v(44)));
          }));
        return;
      }
      if (r.id === `soul`) {
        if (!c) {
          ((n.invuln = Math.max(n.invuln, 1.4)),
            e.heal(14),
            e.shiftPlayer(d, 60),
            b(a.x, a.y, 70));
          return;
        }
        if (l === `life`) {
          (e.cleanse(),
            e.heal(48),
            (n.shield = Math.max(n.shield, 7)),
            (n.invuln = Math.max(n.invuln, 0.8)),
            b(a.x, a.y, 84));
          return;
        }
        if (u) {
          let e = Math.hypot(u.x - a.x, u.y - a.y) || 1;
          D(Math.atan2(u.y - a.y, u.x - a.x), Math.max(0, e - 40));
        } else D(f, 170);
        ((n.invuln = Math.max(n.invuln, 0.9)), O(140, v(46), 0.7));
        return;
      }
      if (r.id === `space`) {
        let t = { x: a.x, y: a.y };
        (D(f, c ? 265 : 220),
          (n.invuln = Math.max(n.invuln, c ? 1.3 : 1)),
          w(t.x, t.y, c ? 112 : 94, c ? 3.4 : 2.6, v(9), { slow: 2.2 }),
          e.after(0.18, () => {
            for (let n of e.enemies()) {
              let e = Math.hypot(n.x - t.x, n.y - t.y) || 1;
              if (e > (c ? 150 : 120)) continue;
              let r = Math.min(e - 14, e * 0.55);
              ((n.x += ((t.x - n.x) / e) * r), (n.y += ((t.y - n.y) / e) * r));
            }
          }),
          e.after(0.52, () => x(t, c ? 128 : 104, v(c ? 52 : 36))),
          b(t.x, t.y, c ? 112 : 94));
        return;
      }
      if (r.id === `creation`) {
        let t = { x: a.x + Math.cos(f) * 72, y: a.y + Math.sin(f) * 72 };
        (w(t.x, t.y, c ? 110 : 88, c ? 5 : 3.8, v(10), { burn: !0 }),
          (n.shield = Math.max(n.shield, c ? 6 : 4)));
        let r = c ? 4 : 3;
        for (let n = 1; n <= r; n++)
          e.after(n * 0.5, () => {
            Math.hypot(a.x - t.x, a.y - t.y) > 150 ||
              (e.heal(c ? 14 : 10), e.burst(a.x, a.y, o, 6));
          });
        b(t.x, t.y, c ? 110 : 88);
        return;
      }
      ((n.shield = Math.max(n.shield, c ? 10 : 7)),
        (n.invuln = Math.max(n.invuln, c ? 1 : 0.7)),
        (n.reflect = Math.max(n.reflect, c ? 3.2 : 2.2)));
      for (let n of e.enemies())
        Math.hypot(n.x - a.x, n.y - a.y) > 130 ||
          (e.hitEnemy(n, v(22), r.id, t, c),
          (n.glitch = Math.max(n.glitch, 2.4)),
          (n.stun = Math.max(n.stun || 0, 0.35)));
      b(a.x, a.y, 120);
      return;
    }
    if (r.id === `fire`) {
      let n = c ? 400 : 300;
      e.beam(a, f, n, c ? 56 : 40, v(c ? 88 : 62), r.id, t, c);
      for (let t = 1; t <= 4; t++) {
        let r = {
          x: a.x + Math.cos(f) * ((n * t) / 5),
          y: a.y + Math.sin(f) * ((n * t) / 5),
        };
        e.after(t * 0.09, () => x(r, c ? 78 : 58, v(28)));
      }
      return;
    }
    if (r.id === `ice`) {
      let n = c ? 280 : 200;
      for (let i of e.enemies())
        if (
          !(Math.hypot(i.x - a.x, i.y - a.y) > n + i.r) &&
          (e.hitEnemy(i, v(c ? 60 : 42), r.id, t, c),
          (i.root = Math.max(i.root, c ? 4.5 : 3)),
          (i.slow = Math.max(i.slow, 5)),
          c)
        )
          for (let e = 0; e < 4; e++)
            S(i.x, i.y, (e / 4) * _, {
              speed: 300,
              radius: 4,
              damage: v(22),
              style: `shard`,
              life: 0.5,
            });
      b(a.x, a.y, n);
      return;
    }
    if (r.id === `nature`) {
      let t = c ? 7 : 5;
      for (let n = 1; n <= t; n++) {
        let t = {
          x: a.x + Math.cos(f) * n * 52,
          y: a.y + Math.sin(f) * n * 52,
        };
        e.after(n * 0.06, () =>
          T(t.x, t.y, {
            blast: 46,
            fuse: 0.26,
            damage: v(48),
            root: c ? 2.6 : 1.5,
          }),
        );
      }
      return;
    }
    if (r.id === `water`) {
      let t = c ? 26 : 18;
      for (let n = 0; n < t; n++)
        e.after(n * 0.012, () =>
          C((n / t) * _, {
            speed: 380,
            radius: 7,
            damage: v(26),
            knockback: 42,
            pierce: 2,
            style: `ring`,
          }),
        );
      b(a.x, a.y, 90);
      return;
    }
    if (r.id === `light`) {
      let i = { x: a.x, y: a.y };
      (D(f, c ? 250 : 190), (n.invuln = Math.max(n.invuln, 0.5)));
      for (let n of e.enemies())
        Math.hypot(n.x - a.x, n.y - a.y) < (c ? 150 : 110) + n.r &&
          e.hitEnemy(n, v(c ? 70 : 48), r.id, t, c);
      if (c)
        for (let e = 0; e < 6; e++)
          C((e / 6) * _, {
            speed: 320,
            radius: 5,
            damage: v(26),
            homing: !0,
            style: `star`,
          });
      (e.burst(i.x, i.y, o, 14), b(a.x, a.y, c ? 150 : 110));
      return;
    }
    if (r.id === `dark`) {
      if (c && u) {
        let t = Math.hypot(a.x - u.x, a.y - u.y) || 1;
        (D(Math.atan2(u.y - a.y, u.x - a.x), Math.max(0, t - 46)),
          x(a, 165, v(96)),
          e.heal(30),
          (n.invuln = Math.max(n.invuln, 1)));
      } else {
        let i = { x: a.x, y: a.y };
        D(f, 175);
        for (let n of e.enemies())
          Math.hypot(n.x - a.x, n.y - a.y) < 90 + n.r &&
            e.hitEnemy(n, v(74), r.id, t, c);
        (e.effect({
          kind: `line`,
          fromX: i.x,
          fromY: i.y,
          x: a.x,
          y: a.y,
          color: o,
          key: p,
          label: m,
          duration: 0.4,
        }),
          (n.invuln = Math.max(n.invuln, 0.6)));
      }
      return;
    }
    if (r.id === `poison`) {
      let t = c ? 240 : 180;
      w(a.x, a.y, t, 4.5, v(8), { poison: 7, slow: 1.3 });
      for (let n of e.enemies())
        Math.hypot(n.x - a.x, n.y - a.y) > t + n.r ||
          (n.poison = Math.max(n.poison, c ? 8 : 5.5));
      e.after(0.4, () => {
        for (let t of e.enemies())
          if (!(t.poison <= 0)) {
            e.damageEnemy(t, v(c ? 40 : 26));
            for (let n of e.enemies())
              n !== t &&
                Math.hypot(n.x - t.x, n.y - t.y) < 84 &&
                (n.poison = Math.max(n.poison, c ? 6 : 4));
          }
      });
      return;
    }
    if (r.id === `electric`) {
      let t = (t, n, r, i) =>
        e.after(t, () => {
          for (let e = 0; e < n; e++)
            S(a.x, a.y, (e / n) * _ + t, {
              speed: 540,
              radius: 5,
              damage: v(r),
              style: `bolt`,
              pierce: 1,
              stun: i,
            });
        });
      (c
        ? (t(0, 14, 40, 0.5), t(0.16, 14, 40, 0.5), t(0.32, 14, 40, 0.5))
        : t(0, 18, 46, 0.4),
        b(a.x, a.y, 120));
      return;
    }
    if (r.id === `crystal`) {
      let n = (n, i, o) => e.beam(a, f + n, c ? 400 : 300, o, v(i), r.id, t, c);
      (n(0, c ? 100 : 70, c ? 60 : 42), c && (n(-0.3, 58, 30), n(0.3, 58, 30)));
      for (let t = 0; t < 6; t++) {
        let n = 70 + t * 44;
        e.after(t * 0.05, () =>
          S(
            a.x + Math.cos(f) * n,
            a.y + Math.sin(f) * n,
            f + (t % 2 ? 0.7 : -0.7),
            {
              speed: 330,
              radius: 5,
              damage: v(24),
              style: `shard`,
              split: 2,
              life: 0.8,
            },
          ),
        );
      }
      return;
    }
    if (r.id === `metal`) {
      let t = c ? 320 : 235;
      for (let n of e.enemies()) {
        let e = Math.hypot(a.x - n.x, a.y - n.y) || 1;
        if (e > t) continue;
        let r = Math.min(e - 30, e * (c ? 0.8 : 0.6));
        ((n.x += ((a.x - n.x) / e) * r), (n.y += ((a.y - n.y) / e) * r));
      }
      (b(a.x, a.y, t),
        e.after(0.3, () => {
          if ((x(a, c ? 150 : 112, v(c ? 122 : 84)), c))
            for (let t of e.enemies())
              Math.hypot(t.x - a.x, t.y - a.y) < 150 &&
                (t.stun = Math.max(t.stun || 0, 1.1));
        }));
      return;
    }
    if (r.id === `blood`) {
      let n = c ? 300 : 240,
        i = 0;
      for (let o of e.enemies()) {
        if (Math.hypot(o.x - a.x, o.y - a.y) > n + o.r) continue;
        let s = o.hp,
          l = o.hp < o.maxHp * 0.35;
        (e.hitEnemy(o, v(l ? (c ? 150 : 110) : c ? 88 : 66), r.id, t, c),
          (i += Math.max(0, s - o.hp)),
          (o.slow = Math.max(o.slow, 1.6)));
      }
      (e.heal(i * (c ? 0.12 : 0.08)), b(a.x, a.y, n));
      return;
    }
    if (r.id === `time`) {
      let i = c ? 12 : 10;
      for (let n of e.enemies())
        ((n.pause = Math.max(n.pause || 0, i)),
          (n.slow = Math.max(n.slow, 8)),
          e.hitEnemy(n, v(c ? 260 : 200), r.id, t, c));
      ((n.enemyShots = []),
        (n.abilityTimers = n.abilityTimers.map((e, n) => (n === t ? e : 0))),
        (n.health = n.maxHealth),
        (n.shield = Math.max(n.shield, 14)),
        (n.moveSpeed *= 1.8),
        (n.invuln = Math.max(n.invuln, i)),
        e.after(i, () => {
          ((n.moveSpeed /= 1.8), x(a, 220, v(120)));
          for (let t of e.enemies()) t.stun = Math.max(t.stun || 0, c ? 4 : 3);
        }),
        b(a.x, a.y, e.w));
      return;
    }
    if (r.id === `wind`) {
      let t = u || { x: a.x + Math.cos(f) * 200, y: a.y + Math.sin(f) * 200 },
        n = c ? 220 : 175;
      for (let r of e.enemies()) {
        let e = Math.hypot(r.x - t.x, r.y - t.y) || 1;
        if (e > n) continue;
        let i = (e - 24) * (c ? 0.9 : 0.7);
        ((r.x += ((t.x - r.x) / e) * i),
          (r.y += ((t.y - r.y) / e) * i),
          (r.slow = Math.max(r.slow, 1.2)));
      }
      (b(t.x, t.y, n),
        e.after(0.32, () => {
          if ((x(t, c ? 120 : 96, v(c ? 82 : 58)), c))
            for (let n of e.enemies())
              Math.hypot(n.x - t.x, n.y - t.y) < 150 &&
                (n.stun = Math.max(n.stun || 0, 1));
        }));
      return;
    }
    if (r.id === `soul`) {
      if (!c) {
        O(190, v(52), 0.65);
        for (let t of e.enemies())
          Math.hypot(t.x - a.x, t.y - a.y) < 190 &&
            (t.mark = Math.max(t.mark, 4));
        return;
      }
      if (l === `life`) {
        (E(4, { radius: 64, damage: v(30), life: 6 }),
          e.heal(24),
          x(a, 120, v(20)),
          b(a.x, a.y, 120));
        return;
      }
      for (let t of e.enemies()) {
        let e = Math.hypot(t.x - a.x, t.y - a.y) || 1;
        if (e > 280) continue;
        let n = Math.min(e - 40, e * 0.75);
        ((t.x += ((a.x - t.x) / e) * n), (t.y += ((a.y - t.y) / e) * n));
      }
      (b(a.x, a.y, 280),
        e.after(0.25, () => {
          O(170, v(110), 0.5);
          for (let t of e.enemies())
            Math.hypot(t.x - a.x, t.y - a.y) < 170 &&
              (t.stun = Math.max(t.stun || 0, 0.7));
        }));
      return;
    }
    if (r.id === `space`) {
      let t = c ? 330 : 265;
      for (let n of e.enemies()) {
        let e = Math.hypot(n.x - a.x, n.y - a.y) || 1;
        if (e > t) continue;
        let r = Math.min(e - 34, e * 0.8);
        ((n.x += ((a.x - n.x) / e) * r), (n.y += ((a.y - n.y) / e) * r));
      }
      (b(a.x, a.y, t),
        e.after(0.3, () => {
          x(a, c ? 150 : 118, v(c ? 116 : 86));
          for (let t of e.enemies()) {
            let n = Math.hypot(t.x - a.x, t.y - a.y) || 1;
            if (n > 175) continue;
            let r = c ? 120 : 88;
            ((t.x = y(t.x + ((t.x - a.x) / n) * r, 20, e.w - 20)),
              (t.y = y(t.y + ((t.y - a.y) / n) * r, 20, e.h - 20)),
              (t.stun = Math.max(t.stun || 0, c ? 1.2 : 0.7)));
          }
        }));
      return;
    }
    if (r.id === `creation`) {
      for (let e = 0; e < 8; e++) {
        let t = (e / 8) * _;
        T(a.x + Math.cos(t) * 66, a.y + Math.sin(t) * 66, {
          blast: 60,
          fuse: 0.55,
          damage: v(40),
        });
      }
      (w(a.x, a.y, 130, 3.4, v(9)), e.heal(18), b(a.x, a.y, 130));
      return;
    }
    for (let n of e.enemies())
      (e.hitEnemy(n, v(c ? 104 : 74), r.id, t, c),
        (n.glitch = Math.max(n.glitch, 3.4)),
        (n.stun = Math.max(n.stun || 0, 0.9)),
        T(n.x, n.y, {
          blast: 46,
          fuse: 0.55,
          damage: v(c ? 38 : 26),
          stun: 0.3,
        }),
        e.burst(n.x, n.y, o, 8));
    b(a.x, a.y, 180);
  }
}
function y(e, t) {
  let n = e.replace(`#`, ``),
    r =
      n.length === 3
        ? n
            .split(``)
            .map((e) => e + e)
            .join(``)
        : n,
    i = parseInt(r, 16);
  return `rgba(${(i >> 16) & 255}, ${(i >> 8) & 255}, ${i & 255}, ${t})`;
}
function drawElementalGlyph(e, t, n) {
  if (!t.fruitId) return;
  let r = `${t.world || 1}:${t.fruitId}:${t.variantName || `base`}:${t.form || ``}:${t.slot ?? 0}`,
    i = 2166136261;
  for (let e = 0; e < r.length; e++)
    i = Math.imul(i ^ r.charCodeAt(e), 16777619);
  i >>>= 0;
  let a = i % 6,
    o = 5 + ((i >>> 4) % 4) + (t.awakened ? 3 : 0),
    s = Math.min(46, Math.max(26, (t.radius || 58) * 0.42)),
    direction = t.form === `death` ? -1 : 1,
    l = direction * (n * (1.2 + (i % 5) * 0.32)) + (i % 628) / 100;
  e.save();
  e.globalAlpha *= t.awakened ? 0.92 : 0.78;
  e.strokeStyle = t.color;
  e.fillStyle = t.color;
  e.lineWidth = t.awakened ? 2 : 1.5;
  e.lineCap = `round`;
  e.lineJoin = `round`;
  e.shadowColor = t.color;
  e.shadowBlur = t.awakened ? 14 : 9;
  e.beginPath();
  if (a === 0) {
    for (let r = 0; r < (t.awakened ? 3 : 2); r++) {
      let a = l + r * 0.7,
        o = a + n * direction * (r + 1);
      e.ellipse(t.x, t.y, s * (0.62 + r * 0.18), s * (0.28 + r * 0.06), a, 0, Math.PI * 2);
      e.moveTo(t.x + Math.cos(o) * s * 0.8 + 3, t.y + Math.sin(o) * s * 0.42);
      e.arc(t.x + Math.cos(o) * s * 0.8, t.y + Math.sin(o) * s * 0.42, 3 + r, 0, Math.PI * 2);
    }
  } else if (a === 1) {
    for (let r = 0; r < o; r++) {
      let a = l + (r / o) * Math.PI * 2,
        c = s * (r % 2 ? 0.3 : 0.44),
        u = s * (r % 3 ? 0.92 : 1.18);
      e.moveTo(t.x + Math.cos(a) * c, t.y + Math.sin(a) * c);
      e.lineTo(t.x + Math.cos(a - 0.12) * u * 0.55, t.y + Math.sin(a - 0.12) * u * 0.55);
      e.lineTo(t.x + Math.cos(a) * u, t.y + Math.sin(a) * u);
      e.lineTo(t.x + Math.cos(a + 0.12) * u * 0.55, t.y + Math.sin(a + 0.12) * u * 0.55);
      e.closePath();
    }
  } else if (a === 2) {
    for (let r = 0; r < 3 + (i % 3); r++)
      for (let a = 0; a <= 14; a++) {
        let o = a / 14,
          c = l + (r / (3 + (i % 3))) * Math.PI * 2 + o * Math.PI * 1.7 * direction,
          u = s * (0.12 + o * 0.82);
        a === 0
          ? e.moveTo(t.x + Math.cos(c) * u, t.y + Math.sin(c) * u)
          : e.lineTo(t.x + Math.cos(c) * u, t.y + Math.sin(c) * u);
      }
  } else if (a === 3) {
    for (let r = 0; r < (t.awakened ? 3 : 2); r++) {
      let a = 4 + ((i >>> (r + 2)) % 4),
        o = 1 - r * 0.22,
        c = l + (r * Math.PI) / a;
      for (let u = 0; u < a; u++) {
        let d = c + (u / a) * Math.PI * 2,
          f = c + ((u + 1) / a) * Math.PI * 2;
        e.moveTo(t.x + Math.cos(d) * s * o, t.y + Math.sin(d) * s * o);
        e.lineTo(t.x + Math.cos(f) * s * o, t.y + Math.sin(f) * s * o);
      }
    }
  } else if (a === 4) {
    for (let r = 0; r < o; r++) {
      let a = l + (r / o) * Math.PI * 2,
        c = t.x + Math.cos(a) * s,
        u = t.y + Math.sin(a) * s,
        d = Math.cos(a + Math.PI / 2) * s * 0.22,
        f = Math.sin(a + Math.PI / 2) * s * 0.22;
      e.moveTo(t.x, t.y);
      e.quadraticCurveTo(t.x + d, t.y + f, c, u);
      e.quadraticCurveTo(t.x - d, t.y - f, t.x, t.y);
    }
  } else {
    for (let r = 0; r < 3 + (i % 2); r++) {
      let a = (r - 1) * s * 0.22;
      e.moveTo(t.x - s, t.y + a);
      for (let o = 1; o <= 12; o++)
        e.lineTo(
          t.x - s + (o / 12) * s * 2,
          t.y + a + Math.sin(o * 0.78 + l + r) * s * 0.13,
        );
    }
  }
  e.stroke();
  e.globalAlpha *= 0.72;
  e.setLineDash(t.awakened ? [2, 4] : [1, 5]);
  e.lineWidth = 1;
  e.beginPath();
  e.arc(t.x, t.y, s * (t.awakened ? 1.22 : 1.08), l, l + Math.PI * (t.awakened ? 1.85 : 1.35));
  e.stroke();
  e.setLineDash([]);
  if (t.form === `life` || t.form === `death`) {
    e.globalAlpha *= 0.85;
    e.lineWidth = 2;
    e.beginPath();
    for (let r = 0; r < 6; r++) {
      let a = l + (r / 6) * Math.PI * 2;
      e.moveTo(t.x + Math.cos(a) * s * 0.18, t.y + Math.sin(a) * s * 0.18);
      e.lineTo(t.x + Math.cos(a) * s * (t.form === `life` ? 0.72 : 0.94), t.y + Math.sin(a) * s * (t.form === `life` ? 0.72 : 0.94));
    }
    e.stroke();
  }
  e.restore();
}
function b(e, t, n) {
  let r = Math.max(0, 1 - n);
  if (
    (e.save(),
    (e.globalCompositeOperation = `lighter`),
    (e.globalAlpha = r),
    (e.strokeStyle = t.color),
    (e.fillStyle = t.color),
    (e.lineWidth = 2.5),
    (e.lineCap = `round`),
    (e.lineJoin = `round`),
    (e.shadowColor = t.color),
    (e.shadowBlur = 18),
    t.kind === `sigil`)
  ) {
    let i = (t.radius || 54) * (0.62 + n * 0.48),
      a = e.createRadialGradient(t.x, t.y, i * 0.08, t.x, t.y, i);
    a.addColorStop(0, y(t.color, r * 0.18));
    a.addColorStop(0.7, y(t.color, r * 0.08));
    a.addColorStop(1, y(t.color, 0));
    e.fillStyle = a;
    e.beginPath();
    e.arc(t.x, t.y, i, 0, Math.PI * 2);
    e.fill();
    e.globalAlpha = r * 0.8;
    e.setLineDash(t.awakened ? [4, 4] : [2, 6]);
    e.beginPath();
    e.arc(t.x, t.y, i * 0.82, -n * Math.PI, Math.PI * 1.4 - n * Math.PI);
    e.stroke();
    e.setLineDash([]);
  } else if (t.kind === `line`) {
    e.globalAlpha = r * 0.22;
    e.lineWidth = 9;
    e.beginPath();
    e.moveTo(t.fromX, t.fromY);
    e.lineTo(t.x, t.y);
    e.stroke();
    e.globalAlpha = r;
    e.lineWidth = 2.5;
    e.beginPath();
    e.moveTo(t.fromX, t.fromY);
    e.lineTo(t.x, t.y);
    e.stroke();
    e.beginPath();
    e.arc(t.x, t.y, 4 + n * 10, 0, Math.PI * 2);
    e.fill();
  } else if (t.kind === `mathPrison`) {
    let scale = 1.1 - n * 0.1,
      rotation = t.angle + n * Math.PI * 2;
    e.save();
    e.translate(t.x, t.y);
    e.rotate(rotation);
    e.globalAlpha = r * 0.2;
    e.lineWidth = 7;
    e.strokeRect(
      (-t.width * scale) / 2,
      (-t.height * scale) / 2,
      t.width * scale,
      t.height * scale,
    );
    e.globalAlpha = r;
    e.lineWidth = 1.5;
    e.strokeRect(
      (-t.width * scale) / 2,
      (-t.height * scale) / 2,
      t.width * scale,
      t.height * scale,
    );
    e.globalAlpha = r * 0.65;
    e.strokeRect(
      (-t.width * scale * 0.94) / 2,
      (-t.height * scale * 0.94) / 2,
      t.width * scale * 0.94,
      t.height * scale * 0.94,
    );
    e.beginPath();
    e.moveTo(-t.width * scale * 0.11, -t.height * scale * 0.11);
    e.lineTo(t.width * scale * 0.11, t.height * scale * 0.11);
    e.moveTo(t.width * scale * 0.11, -t.height * scale * 0.11);
    e.lineTo(-t.width * scale * 0.11, t.height * scale * 0.11);
    e.stroke();
    e.restore();
  } else if (t.kind === `mathSpin`) {
    let rotation = performance.now() / 65 + t.angle,
      radius = t.radius * (1.1 - n * 0.45);
    for (let i = 0; i < 3; i++) {
      e.globalAlpha = r * (1 - i * 0.18);
      e.lineWidth = 2.5 - i * 0.45;
      e.beginPath();
      e.arc(
        t.x,
        t.y,
        radius + i * 4,
        rotation + (i * Math.PI * 2) / 3,
        rotation + (i * Math.PI * 2) / 3 + 1.5,
      );
      e.stroke();
    }
    e.globalAlpha = r;
  } else if (t.kind === `mathNuke`) {
    let radius = t.radius * (1.15 - n * 0.7),
      halfAngle = (Math.PI / 2) * (1 - n);
    e.beginPath();
    e.moveTo(t.x, t.y);
    e.arc(t.x, t.y, radius, t.angle - halfAngle, t.angle + halfAngle);
    e.closePath();
    e.globalAlpha = r * 0.14;
    e.fill();
    e.globalAlpha = r;
    e.lineWidth = 2.5;
    e.stroke();
  } else if (t.kind === `arc`) {
    let radius = t.radius * (0.6 + n * 0.5);
    e.beginPath();
    e.moveTo(t.x, t.y);
    e.arc(t.x, t.y, radius, t.angle - 0.9, t.angle + 0.9);
    e.closePath();
    e.globalAlpha = r * 0.14;
    e.fill();
    e.globalAlpha = r;
    e.lineWidth = 2.5;
    e.stroke();
    e.globalAlpha = r * 0.45;
    e.lineWidth = 1;
    e.beginPath();
    e.arc(t.x, t.y, radius * 0.9, t.angle - 0.78, t.angle + 0.78);
    e.stroke();
  } else {
    let i = (t.radius || 60) * (0.45 + n * 0.75);
    if (t.kind === `area`) {
      let gradient = e.createRadialGradient(t.x, t.y, i * 0.08, t.x, t.y, i);
      gradient.addColorStop(0, y(t.color, r * 0.16));
      gradient.addColorStop(0.72, y(t.color, r * 0.07));
      gradient.addColorStop(1, y(t.color, 0));
      e.fillStyle = gradient;
      e.beginPath();
      e.arc(t.x, t.y, i, 0, Math.PI * 2);
      e.fill();
    }
    e.globalAlpha = r;
    e.beginPath();
    e.arc(t.x, t.y, i, 0, Math.PI * 2);
    e.stroke();
    e.globalAlpha = r * 0.55;
    e.beginPath();
    e.arc(t.x, t.y, i * 0.78, 0, Math.PI * 2);
    e.stroke();
  }
  if (t.kind === `area` || t.kind === `sigil` || t.kind === `arc`) {
    let radius = (t.radius || 60) * (0.5 + n * 0.72),
      pulse = 0.5 + Math.sin(performance.now() / 55 + radius) * 0.5;
    e.globalAlpha = r * 0.48;
    e.lineWidth = 1;
    for (let ring = 0; ring < 3; ring++) {
      let ringRadius = radius * (0.48 + ring * 0.19) + pulse * 4;
      e.beginPath();
      e.arc(
        t.x,
        t.y,
        ringRadius,
        n * Math.PI * (ring % 2 ? -1 : 1) + ring,
        n * Math.PI * (ring % 2 ? -1 : 1) + ring + Math.PI * 1.42,
      );
      e.stroke();
    }
    e.globalAlpha = r * 0.72;
    for (let spark = 0; spark < 8; spark++) {
      let angle = (spark / 8) * Math.PI * 2 + n * 2.5,
        sparkRadius = radius * (0.68 + (spark % 3) * 0.12),
        x = t.x + Math.cos(angle) * sparkRadius,
        y = t.y + Math.sin(angle) * sparkRadius,
        size = spark % 2 ? 1.8 : 2.6;
      e.beginPath();
      e.arc(x, y, size, 0, Math.PI * 2);
      e.fill();
    }
  }
  (t.fruitId && drawElementalGlyph(e, t, n),
    (e.shadowBlur = 0),
    t.key &&
      ((e.globalAlpha = r * 0.85),
      (e.fillStyle = `#e5dcc9`),
      (e.font = `600 9px 'DM Mono', monospace`),
      (e.textAlign = `center`),
      e.fillText(`${t.key} · ${t.label}`, t.x, t.y - 22 - n * 10)),
    e.restore());
}
function x(e) {
  let { ctx: t, w: n, h: r, st: i } = e,
    o = performance.now(),
    s = e.element(),
    c = s ? s.color : `#7fd3c3`,
    l = e.colorway()?.glow || c;
  (t.save(),
    t.clearRect(0, 0, n, r),
    (t.fillStyle = `#0b0c12`),
    t.fillRect(0, 0, n, r),
    i.shake > 0 &&
      t.translate((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5));
  let u = t.createRadialGradient(
    n / 2,
    r / 2,
    24,
    n / 2,
    r / 2,
    Math.max(n, r) * 0.7,
  );
  (u.addColorStop(0, y(l, 0.13)),
    u.addColorStop(0.6, y(l, 0.03)),
    u.addColorStop(1, `rgba(0,0,0,0)`),
    (t.fillStyle = u),
    t.fillRect(0, 0, n, r),
    (t.fillStyle = `rgba(236,228,211,0.05)`));
  for (let e = 44; e < n - 36; e += 36)
    for (let n = 44; n < r - 36; n += 36) t.fillRect(e, n, 1.3, 1.3);
  (t.save(),
    t.translate(n / 2, r / 2),
    (t.lineWidth = 1),
    [Math.min(n, r) * 0.22, Math.min(n, r) * 0.36].forEach((e, n) => {
      ((t.strokeStyle = y(l, n ? 0.09 : 0.13)),
        t.setLineDash(n ? [3, 10] : []),
        t.beginPath(),
        t.arc(0, 0, e, 0, Math.PI * 2),
        t.stroke());
    }),
    t.setLineDash([]),
    t.restore(),
    (t.strokeStyle = `rgba(236,228,211,0.12)`),
    (t.lineWidth = 1),
    t.strokeRect(16.5, 16.5, n - 33, r - 33));
  for (let n of e.decor)
    ((t.fillStyle = y(l, 0.05 + Math.sin(o / 900 + n.phase) * 0.02)),
      t.beginPath(),
      t.arc(n.x, n.y, n.r, 0, Math.PI * 2),
      t.fill());
  if (i.gateOpen) {
    let e = 14 + Math.sin(o / 180) * 3;
    (t.save(),
      (t.strokeStyle = `#c9a86a`),
      (t.shadowColor = `#c9a86a`),
      (t.shadowBlur = 16),
      (t.lineWidth = 2),
      t.beginPath(),
      t.arc(n / 2, 32, e, 0, Math.PI * 2),
      t.stroke(),
      (t.fillStyle = `#e8dcc2`),
      (t.font = `600 8px 'DM Mono', monospace`),
      (t.textAlign = `center`),
      t.fillText(`EXIT`, n / 2, 62),
      t.restore());
  }
  for (let e of i.walls) {
    (t.save(),
      t.translate(e.x, e.y),
      (t.globalAlpha =
        Math.min(1, e.life) * (0.82 + Math.sin(o / 110 + e.x) * 0.18)),
      (t.fillStyle = y(`#80c9e8`, 0.16)),
      (t.strokeStyle = `#b8edff`),
      (t.shadowColor = `#80c9e8`),
      (t.shadowBlur = 18),
      (t.lineWidth = 2),
      t.beginPath());
    for (let n = 0; n < 6; n++) {
      let r = (n * Math.PI) / 3,
        i = Math.cos(r) * e.r,
        a = Math.sin(r) * e.r;
      n === 0 ? t.moveTo(i, a) : t.lineTo(i, a);
    }
    (t.closePath(),
      t.fill(),
      t.stroke(),
      (t.shadowBlur = 0),
      (t.globalAlpha *= 0.55),
      t.beginPath());
    for (let n = 0; n < 6; n++) {
      let r = (n * Math.PI) / 3,
        i = Math.cos(r) * e.r * 0.55,
        a = Math.sin(r) * e.r * 0.55;
      n === 0 ? t.moveTo(i, a) : t.lineTo(i, a);
    }
    (t.closePath(), t.stroke(), t.restore());
  }
  for (let e of i.effects) b(t, e, 1 - e.life / e.duration);
  for (let e of i.pools || []) {
    let n = Math.min(1, e.life / 0.6),
      r = t.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r);
    (r.addColorStop(0, y(e.color, 0.34 * n)),
      r.addColorStop(0.7, y(e.color, 0.16 * n)),
      r.addColorStop(1, y(e.color, 0)),
      (t.fillStyle = r),
      t.beginPath(),
      t.arc(e.x, e.y, e.r, 0, Math.PI * 2),
      t.fill(),
      (t.strokeStyle = y(e.color, 0.35 * n)),
      (t.lineWidth = 1.5),
      t.beginPath(),
      t.arc(e.x, e.y, e.r * 0.92, 0, Math.PI * 2),
      t.stroke());
  }
  for (let e of i.shots) {
    let angle = Math.atan2(e.vy, e.vx);
    t.save();
    t.translate(e.x, e.y);
    t.rotate(angle);
    t.globalAlpha = Math.min(1, e.life * 1.6);
    t.globalCompositeOperation = `lighter`;
    t.shadowColor = e.color;
    t.shadowBlur = 20;
    if (e.style !== `ring`) {
      let trail = t.createLinearGradient(-e.r * 10, 0, e.r * 0.7, 0);
      trail.addColorStop(0, y(e.color, 0));
      trail.addColorStop(0.55, y(e.color, 0.14));
      trail.addColorStop(1, y(e.color, 0.82));
      t.strokeStyle = trail;
      t.lineWidth = Math.max(2, e.r * 1.7);
      t.lineCap = `round`;
      t.beginPath();
      t.moveTo(-e.r * 10, 0);
      t.lineTo(e.r * 0.5, 0);
      t.stroke();
    }
    if (e.style === `bolt`)
      (t.fillStyle = y(e.color, 0.34)),
        t.fillRect(-e.r * 4, -e.r * 0.8, e.r * 4.5, e.r * 1.6),
        (t.fillStyle = e.color),
        t.fillRect(-e.r * 1.4, -e.r * 0.5, e.r * 2.1, e.r);
    else if (e.style === `shard`) {
      t.rotate(Math.PI / 2);
      t.fillStyle = e.color;
      t.beginPath();
      t.moveTo(0, -e.r * 2.2);
      t.lineTo(e.r, 0);
      t.lineTo(0, e.r * 1.5);
      t.lineTo(-e.r, 0);
      t.closePath();
      t.fill();
      t.strokeStyle = y(`#ffffff`, 0.72);
      t.lineWidth = 1;
      t.stroke();
    } else if (e.style === `ring`) {
      t.strokeStyle = e.color;
      t.lineWidth = 2.5;
      t.beginPath();
      t.arc(0, 0, e.r * (1.45 + Math.sin(o / 45) * 0.12), 0, Math.PI * 2);
      t.stroke();
      t.fillStyle = y(e.color, 0.25);
      t.fill();
      t.globalAlpha *= 0.55;
      t.beginPath();
      t.arc(0, 0, e.r * 0.55, 0, Math.PI * 2);
      t.fill();
    } else if (e.style === `star`) {
      t.rotate(o / 260);
      t.strokeStyle = e.color;
      t.lineWidth = 1.6;
      for (let spoke = 0; spoke < 4; spoke++) {
        let spokeAngle = (spoke * Math.PI) / 4;
        t.beginPath();
        t.moveTo(
          -Math.cos(spokeAngle) * e.r * 1.9,
          -Math.sin(spokeAngle) * e.r * 1.9,
        );
        t.lineTo(
          Math.cos(spokeAngle) * e.r * 1.9,
          Math.sin(spokeAngle) * e.r * 1.9,
        );
        t.stroke();
      }
    } else {
      t.strokeStyle = y(e.color, 0.62);
      t.lineWidth = 3;
      t.beginPath();
      t.moveTo(-e.r * 2.2, 0);
      t.lineTo(0, 0);
      t.stroke();
      t.fillStyle = e.color;
      t.beginPath();
      t.arc(0, 0, e.r, 0, Math.PI * 2);
      t.fill();
    }
    if (e.style !== `ring`) {
      t.globalAlpha *= 0.85;
      t.fillStyle = `#ffffff`;
      t.shadowColor = `#ffffff`;
      t.shadowBlur = 10;
      t.beginPath();
      t.arc(0, 0, Math.max(1.2, e.r * 0.3), 0, Math.PI * 2);
      t.fill();
    }
    t.restore();
  }
  for (let e of i.mines || []) {
    let n = 1 - Math.max(0, Math.min(1, e.fuse / (e.fuseTotal || 1)));
    ((t.strokeStyle = y(e.color, 0.75)),
      (t.shadowColor = e.color),
      (t.shadowBlur = 12 + n * 12),
      (t.lineWidth = 1.6),
      t.setLineDash([4, 4]),
      t.beginPath(),
      t.arc(e.x, e.y, e.blast * (0.35 + n * 0.65), 0, Math.PI * 2),
      t.stroke(),
      t.setLineDash([]),
      (t.fillStyle = e.color),
      t.beginPath(),
      t.arc(e.x, e.y, 3 + n * 5, 0, Math.PI * 2),
      t.fill(),
      (t.shadowBlur = 0));
  }
  for (let e of i.blades)
    (t.save(),
      t.translate(e.x, e.y),
      t.rotate(e.angle),
      (t.shadowColor = e.color),
      (t.shadowBlur = 16),
      (t.fillStyle = e.color),
      (t.strokeStyle = `rgba(232,238,244,0.85)`),
      (t.lineWidth = 1),
      t.beginPath(),
      t.moveTo(0, -11),
      t.lineTo(4, -2),
      t.lineTo(0, 11),
      t.lineTo(-4, -2),
      t.closePath(),
      t.fill(),
      t.stroke(),
      t.restore());
  for (let e of i.enemyShots)
    (t.save(),
      (t.globalAlpha = Math.min(1, e.life * 1.4)),
      (t.strokeStyle = y(e.color || `#c25a6b`, 0.32)),
      (t.shadowColor = e.color || `#c25a6b`),
      (t.shadowBlur = 16),
      (t.lineWidth = 7),
      (t.lineCap = `round`),
      t.beginPath(),
      t.moveTo(e.x - e.vx * 0.05, e.y - e.vy * 0.05),
      t.lineTo(e.x, e.y),
      t.stroke(),
      (t.shadowBlur = 8),
      (t.fillStyle = e.color || `#c25a6b`),
      t.beginPath(),
      t.arc(e.x, e.y, e.r, 0, Math.PI * 2),
      t.fill(),
      (t.strokeStyle = `rgba(255,235,235,0.7)`),
      (t.lineWidth = 1.5),
      t.stroke(),
      t.restore());
  for (let n of i.entities) {
    if (n.type === `fragment` && n.spirit) {
      (t.save(),
        t.translate(n.x, n.y),
        t.rotate(n.spin),
        (t.globalAlpha = 0.6 + Math.sin(performance.now() / 120 + n.x) * 0.2),
        (t.strokeStyle = n.color),
        (t.fillStyle = n.color),
        (t.shadowColor = n.color),
        (t.shadowBlur = 14),
        (t.lineWidth = 1.5),
        t.beginPath(),
        t.arc(0, 0, n.r * 1.7, 0, Math.PI * 2),
        t.stroke(),
        t.beginPath(),
        t.moveTo(0, -n.r),
        t.lineTo(n.r * 0.75, 0),
        t.lineTo(0, n.r),
        t.lineTo(-n.r * 0.75, 0),
        t.closePath(),
        t.fill(),
        t.restore());
      continue;
    }
    if (n.type === `fragment`) {
      (t.save(),
        t.translate(n.x, n.y),
        t.rotate(n.spin),
        (t.globalAlpha = 0.3 + Math.sin(performance.now() / 90 + n.x) * 0.12),
        (t.strokeStyle = n.color || `#e8d8ff`),
        (t.lineWidth = 1),
        t.beginPath(),
        t.arc(0, 0, n.r * 1.65, 0, Math.PI * 2),
        t.stroke(),
        (t.globalAlpha = 1),
        (t.fillStyle = n.color || `#b78aff`),
        (t.shadowColor = n.color || `#b78aff`),
        (t.shadowBlur = 12),
        t.beginPath(),
        t.moveTo(0, -n.r),
        t.lineTo(n.r, 0),
        t.lineTo(0, n.r),
        t.lineTo(-n.r, 0),
        t.closePath(),
        t.fill(),
        t.restore(),
        n.value > 1 &&
          ((t.fillStyle = `#e5dcc9`),
          (t.font = `600 9px 'DM Mono', monospace`),
          (t.textAlign = `center`),
          t.fillText(`+${n.value}`, n.x, n.y - 14)));
      continue;
    }
    let r = n.type !== `enemy`,
      i =
        n.type === `awakenedBoss` ? a.find((e) => e.id === n.elementId) : null,
      o = i
        ? i.color
        : n.type === `miniboss`
          ? ROOM_ENEMY_ARCHETYPES[n.variant]?.color || `#c25a6b`
          : r
            ? `#c25a6b`
            : ROOM_ENEMY_ARCHETYPES[n.variant]?.color || `#d9774d`;
    if (
      (t.save(),
      (t.globalAlpha = n.hit > 0 ? 0.55 : 1),
      (t.fillStyle = o),
      (t.shadowColor = o),
      (t.shadowBlur = r ? 18 : 8),
      t.beginPath(),
      t.arc(n.x, n.y, n.r, 0, Math.PI * 2),
      t.fill(),
      (t.shadowBlur = 0),
      n.hit > 0 &&
        ((t.globalAlpha = 0.9),
        (t.strokeStyle = `#ffffff`),
        (t.lineWidth = 2.5),
        t.beginPath(),
        t.arc(n.x, n.y, n.r + 3 + n.hit * 10, 0, Math.PI * 2),
        t.stroke(),
        (t.globalAlpha = 1)),
      r)
    ) {
      ((t.strokeStyle = y(`#f4e6d0`, 0.55)),
        (t.lineWidth = 2),
        t.stroke(),
        (t.fillStyle = `#e8dcc2`),
        (t.font = `600 8px 'DM Mono', monospace`),
        (t.textAlign = `center`));
      let r = ROOM_ENEMY_ARCHETYPES[n.variant]?.title || `MINIBOSS`;
      (t.fillText(r, n.x, n.y + 3),
        (t.fillStyle = `rgba(255,255,255,0.16)`),
        t.fillRect(n.x - 34, n.y - n.r - 12, 68, 4),
        (t.fillStyle = i ? i.color : `#c25a6b`),
        t.fillRect(
          n.x - 34,
          n.y - n.r - 12,
          68 * Math.max(0, n.hp / n.maxHp),
          4,
        ));
    }
    for (let counter of n.damageNumbers || []) {
      let alpha = Math.min(1, counter.life / 0.3),
        rise = (0.85 - counter.life) * 34,
        x = n.x + counter.offsetX,
        y = n.y - n.r - 15 - rise;
      t.globalAlpha = alpha;
      t.font = `700 11px 'DM Mono', monospace`;
      t.textAlign = `center`;
      t.lineJoin = `round`;
      t.lineWidth = 3;
      t.strokeStyle = `rgba(12,10,18,0.9)`;
      t.strokeText(counter.value, x, y);
      t.fillStyle = counter.color;
      t.shadowColor = counter.color;
      t.shadowBlur = 8;
      t.fillText(counter.value, x, y);
      t.shadowBlur = 0;
    }
    t.restore();
  }
  for (let e of i.particles) {
    let alpha = Math.min(1, Math.max(0, e.life * 2.2));
    t.save();
    t.globalCompositeOperation = `lighter`;
    t.globalAlpha = alpha;
    t.strokeStyle = y(e.color, alpha * 0.7);
    t.lineWidth = e.size * 1.25;
    t.lineCap = `round`;
    t.shadowColor = e.color;
    t.shadowBlur = 12;
    t.beginPath();
    t.moveTo(e.x - e.vx * 0.06, e.y - e.vy * 0.06);
    t.lineTo(e.x, e.y);
    t.stroke();
    t.fillStyle = e.color;
    t.beginPath();
    t.arc(e.x, e.y, e.size * (0.7 + alpha * 0.55), 0, Math.PI * 2);
    t.fill();
    t.fillStyle = `#ffffff`;
    t.globalAlpha = alpha * 0.78;
    t.beginPath();
    t.arc(e.x, e.y, Math.max(0.7, e.size * 0.28), 0, Math.PI * 2);
    t.fill();
    t.restore();
  }
  let d = i.player;
  if (i.spirits > 0) {
    let orbitRadius = d.r + 10 + Math.sin(o / 100) * 2;
    t.save();
    t.globalCompositeOperation = `lighter`;
    t.strokeStyle = y(`#83f4df`, 0.12 + Math.min(i.spirits, 14) * 0.012);
    t.lineWidth = 1;
    t.beginPath();
    t.arc(d.x, d.y, orbitRadius + 3, 0, Math.PI * 2);
    t.stroke();
    for (let spirit = 0; spirit < i.spirits; spirit++) {
      let angle = o / (380 - Math.min(i.spirits, 14) * 8) +
          (spirit / i.spirits) * Math.PI * 2,
        x = d.x + Math.cos(angle) * orbitRadius,
        y = d.y + Math.sin(angle) * orbitRadius,
        size = 2.5 + Math.sin(o / 80 + spirit) * 0.8;
      t.globalAlpha = 0.72 + Math.sin(o / 90 + spirit) * 0.2;
      t.shadowColor = `#83f4df`;
      t.shadowBlur = 12;
      t.fillStyle = `#b9fff1`;
      t.beginPath();
      t.arc(x, y, size, 0, Math.PI * 2);
      t.fill();
    }
    t.restore();
  }
  if (i.mathImaginaryTime > 0) {
    t.save();
    t.globalAlpha = 0.55 + Math.sin(performance.now() / 90) * 0.12;
    t.strokeStyle = `#72e6d0`;
    t.lineWidth = 3;
    t.shadowColor = `#72e6d0`;
    t.shadowBlur = 18;
    t.beginPath();
    t.arc(
      d.x,
      d.y,
      d.r + 8 + Math.sin(performance.now() / 120) * 3,
      0,
      Math.PI * 2,
    );
    t.stroke();
    t.restore();
  }
  (i.invuln > 0 && Math.floor(o / 90) % 2 == 0 && (t.globalAlpha = 0.45),
    t.save(),
    (t.shadowColor = l),
    (t.shadowBlur = 20),
    (t.fillStyle = c),
    t.beginPath(),
    t.arc(d.x, d.y, d.r, 0, Math.PI * 2),
    t.fill(),
    t.restore(),
    (t.strokeStyle = `rgba(240,246,240,0.92)`),
    (t.lineWidth = 2),
    t.beginPath(),
    t.arc(d.x, d.y, d.r - 1.5, 0, Math.PI * 2),
    t.stroke());
  let f = Math.atan2(e.aim.y - d.y, e.aim.x - d.x);
  ((t.strokeStyle = y(c, 0.75)),
    (t.lineWidth = 2),
    t.beginPath(),
    t.moveTo(d.x + Math.cos(f) * (d.r + 5), d.y + Math.sin(f) * (d.r + 5)),
    t.lineTo(d.x + Math.cos(f) * (d.r + 13), d.y + Math.sin(f) * (d.r + 13)),
    t.stroke(),
    i.shield > 0 &&
      ((t.strokeStyle = y(`#9ad8f2`, 0.8)),
      (t.lineWidth = 1.5),
      t.beginPath(),
      t.arc(d.x, d.y, d.r + 7 + Math.sin(o / 110) * 1.5, 0, Math.PI * 2),
      t.stroke()),
    i.reflect > 0 &&
      ((t.strokeStyle = y(`#61c9a2`, 0.7)),
      t.setLineDash([4, 4]),
      t.beginPath(),
      t.arc(d.x, d.y, d.r + 12, 0, Math.PI * 2),
      t.stroke(),
      t.setLineDash([])),
    i.combo > 1 &&
      i.comboTimer > 0 &&
      ((t.fillStyle = `#e8c987`),
      (t.font = `600 14px 'Space Grotesk', sans-serif`),
      (t.textAlign = `center`),
      t.fillText(`x${i.combo}`, d.x, d.y - 26)),
    (t.globalAlpha = 1));
  let p = t.createRadialGradient(
    n / 2,
    r / 2,
    Math.min(n, r) * 0.28,
    n / 2,
    r / 2,
    Math.max(n, r) * 0.76,
  );
  (p.addColorStop(0, `rgba(0,0,0,0)`),
    p.addColorStop(1, `rgba(2,3,8,0.5)`),
    (t.fillStyle = p),
    t.fillRect(0, 0, n, r),
    t.restore());
}
var S = `elemental-descent-profile-v1`,
  C = a.filter((e) => (e.world || 1) === 1 && (e.awakeMoves || e.forms)),
  w = (e, t, n) => Math.max(t, Math.min(n, e)),
  T = (e, t) => Math.hypot(e.x - t.x, e.y - t.y),
  E = 1,
  D = () => ({
    fragments: 12,
    aquaticFragments: 0,
    infernalFragments: 0,
    celestialFragments: 0,
    bloodFragments: 0,
    atomicFragments: 0,
    relics: 0,
    unlocked: [],
    awakened: [],
    awakeningLevels: {},
    statPointBonuses: {},
    bonusMoves: {},
    moves: {},
    forms: {},
    equipped: null,
    world2Equipped: null,
    world3Equipped: null,
    world4Equipped: null,
    world5Equipped: null,
    world6Equipped: null,
    world: 1,
    bestDepth: 1,
    world1Depth: 1,
    world2Depth: 1,
    world3Depth: 1,
    world4Depth: 1,
    world5Depth: 1,
    world6Depth: 1,
    upgrades: {},
    colorwayUnlocked: !1,
    colorway: null,
  });
function O(e) {
  let t = c.map((t) => {
    let n = e[t.id] || 0;
    return {
      id: t.id,
      name: t.name,
      text: t.text,
      level: n,
      maxed: n >= 10,
    };
  });
  return {
    maxLevel: 10,
    used: t.filter((e) => e.level > 0).length,
    totalLevels: t.reduce((e, t) => e + t.level, 0),
    options: t,
  };
}
function loadUpgrades(e) {
  let t = {};
  for (let n of c) {
    let r = e?.[n.id];
    Number.isInteger(r) && r > 0 && (t[n.id] = Math.min(10, r));
  }
  return t;
}
function loadSharedUpgrades(e) {
  let t = loadUpgrades(e?.upgrades);
  for (let n of [e?.world1Upgrades, e?.world2Upgrades])
    for (let [e, r] of Object.entries(loadUpgrades(n)))
      t[e] = Math.max(t[e] || 0, r);
  return t;
}
function pickUpgradeChoices(e) {
  let t = c.filter((t) => (e[t.id] || 0) < 10);
  for (let e = t.length - 1; e > 0; e--) {
    let n = Math.floor(Math.random() * (e + 1));
    [t[e], t[n]] = [t[n], t[e]];
  }
  return t.slice(0, 3).map((e) => e.id);
}
function k() {
  try {
    let e = localStorage.getItem(S);
    if (!e) return D();
    let t = JSON.parse(e),
      migrateElementId = (e) => (e === `beast` ? `dough` : e),
      n = new Set(a.map((e) => e.id)),
      r = D();
    ((r.fragments = Number.isFinite(t?.fragments)
      ? Math.max(0, Math.floor(t.fragments))
      : 0),
      (r.aquaticFragments = Number.isFinite(t?.aquaticFragments)
        ? Math.max(0, Math.floor(t.aquaticFragments))
        : 0),
      (r.infernalFragments = Number.isFinite(t?.infernalFragments)
        ? Math.max(0, Math.floor(t.infernalFragments))
        : 0),
      (r.celestialFragments = Number.isFinite(t?.celestialFragments)
        ? Math.max(0, Math.floor(t.celestialFragments))
        : 0),
      (r.bloodFragments = Number.isFinite(t?.bloodFragments)
        ? Math.max(0, Math.floor(t.bloodFragments))
        : 0),
      (r.atomicFragments = Number.isFinite(t?.atomicFragments)
        ? Math.max(0, Math.floor(t.atomicFragments))
        : 0),
      (r.relics =
        Number.isSafeInteger(t?.relics) && t.relics > 0 ? t.relics : 0),
      (r.unlocked = Array.isArray(t?.unlocked)
        ? t.unlocked.map(migrateElementId).filter((e) => n.has(e))
        : []),
      (r.awakened = Array.isArray(t?.awakened)
        ? t.awakened.filter((e) =>
            a.some((t) => t.id === e && (t.awakeMoves || t.forms || t.nextAwakening)),
          )
        : []));
    for (let element of a) {
      let savedBonuses = t?.statPointBonuses?.[element.id];
      if (savedBonuses) {
        let bonuses = {};
        for (let stat of [`hp`, `attack`, `defense`, `attackSpeed`, `moveSpeed`])
          if (Number.isSafeInteger(savedBonuses[stat]) && savedBonuses[stat] > 0)
            bonuses[stat] = savedBonuses[stat];
        if (Object.keys(bonuses).length)
          r.statPointBonuses[element.id] = bonuses;
      }
      if (
        elementAwakeningMaximum(element) === 0 &&
        t?.bonusMoves?.[element.id] === !0
      )
        r.bonusMoves[element.id] = !0;
    }
    for (let e of a) {
      let level = t?.awakeningLevels?.[e.id];
      if (Number.isInteger(level) && level > 0 && (e.awakeMoves || e.forms || e.nextAwakening))
        r.awakeningLevels[e.id] = Math.min(
          e.nextAwakening ? 2 : 1,
          level,
        );
      else if (r.awakened.includes(e.id)) r.awakeningLevels[e.id] = 1;
    }
    for (let e of a) {
      let n = e.forms
        ? Object.keys(e.forms).map((t) => `${e.id}:${t}`)
        : e.nextAwakening
          ? [e.id, `${e.id}:agony`]
          : [e.id];
      for (let i of n) {
        let n = t?.moves?.[i];
        (e.awakeMoves || e.forms || e.nextAwakening) &&
          Array.isArray(n) &&
          (r.moves[i] = [0, 1, 2, 3].map((e) => !!n[e]));
      }
      if (e.forms) {
        let n = t?.forms?.[e.id];
        n && e.forms[n] && (r.forms[e.id] = n);
      }
    }
    return (
      (r.bestDepth = Number.isInteger(t?.bestDepth)
        ? Math.max(1, t.bestDepth)
        : 1),
      (r.world1Depth = Number.isInteger(t?.world1Depth)
        ? Math.max(1, t.world1Depth)
        : r.bestDepth),
      (r.world2Depth = Number.isInteger(t?.world2Depth)
        ? Math.max(1, t.world2Depth)
        : 1),
      (r.world3Depth = Number.isInteger(t?.world3Depth)
        ? Math.max(1, t.world3Depth)
        : 1),
      (r.world4Depth = Number.isInteger(t?.world4Depth)
        ? Math.max(1, t.world4Depth)
        : 1),
      (r.world5Depth = Number.isInteger(t?.world5Depth)
        ? Math.max(1, t.world5Depth)
        : 1),
      (r.world6Depth = Number.isInteger(t?.world6Depth)
        ? Math.max(1, t.world6Depth)
        : 1),
      (r.upgrades = loadSharedUpgrades(t)),
      (r.world =
        t?.world === 6 && r.world5Depth >= 75
          ? 6
          : t?.world === 5 && r.world4Depth >= 75
          ? 5
          : t?.world === 4 && r.world3Depth >= 75
            ? 4
          : t?.world === 3 && r.world2Depth >= 50
            ? 3
            : t?.world === 2 && r.bestDepth >= 50
              ? 2
              : 1),
      (r.equipped =
        r.unlocked.includes(migrateElementId(t?.equipped)) &&
        a.some((e) => e.id === migrateElementId(t.equipped))
          ? migrateElementId(t.equipped)
          : (r.unlocked.find((e) => a.some((n) => n.id === e && (n.world || 1) === 1)) ?? null)),
      (r.world2Equipped =
        r.unlocked.includes(migrateElementId(t?.world2Equipped)) &&
        a.some((e) => e.id === migrateElementId(t.world2Equipped))
          ? migrateElementId(t.world2Equipped)
          : (r.unlocked.find((e) => a.some((n) => n.id === e && n.world === 2)) ?? null)),
      (r.world3Equipped =
        r.unlocked.includes(migrateElementId(t?.world3Equipped)) &&
        a.some((e) => e.id === migrateElementId(t.world3Equipped))
          ? migrateElementId(t.world3Equipped)
          : (r.unlocked.find((e) => a.some((n) => n.id === e && n.world === 3)) ?? null)),
      (r.world4Equipped =
        r.unlocked.includes(migrateElementId(t?.world4Equipped)) &&
        a.some((e) => e.id === migrateElementId(t.world4Equipped))
          ? migrateElementId(t.world4Equipped)
          : (r.unlocked.find((e) => a.some((n) => n.id === e && n.world === 4)) ?? null)),
      (r.world5Equipped =
        r.unlocked.includes(migrateElementId(t?.world5Equipped)) &&
        a.some((e) => e.id === migrateElementId(t.world5Equipped))
          ? migrateElementId(t.world5Equipped)
          : (r.unlocked.find((e) => a.some((n) => n.id === e && n.world === 5)) ?? null)),
      (r.world6Equipped =
        r.unlocked.includes(migrateElementId(t?.world6Equipped)) &&
        a.some((e) => e.id === migrateElementId(t.world6Equipped))
          ? migrateElementId(t.world6Equipped)
          : (r.unlocked.find((e) => a.some((n) => n.id === e && n.world === 6)) ?? null)),
      (r.colorwayUnlocked = !!t?.colorwayUnlocked),
      (r.colorway =
        r.colorwayUnlocked && s.some((e) => e.id === t?.colorway)
          ? t.colorway
          : null),
      r
    );
  } catch {
    return D();
  }
}
function A() {
  return {
    room: 1,
    world: 1,
    worldUnlocked: !1,
    world2Unlocked: !1,
    world3Unlocked: !1,
    world4Unlocked: !1,
    world5Unlocked: !1,
    world6Unlocked: !1,
    world5Depth: 1,
    world6Depth: 1,
    elementListWorld: 1,
    roomName: o[0],
    roomStatus: `CLEAR THE ROOM`,
    health: 100,
    maxHealth: 100,
    fragments: 0,
    world1Fragments: 0,
    world2Fragments: 0,
    world3Fragments: 0,
    world4Fragments: 0,
    world5Fragments: 0,
    world6Fragments: 0,
    spirits: 0,
    spiritCapacity: 4,
    spiritDamageBonus: 0,
    relics: 0,
    relicElements: [],
    bonusMove: null,
    score: 0,
    combo: 0,
    element: null,
    elements: a.filter((e) => (e.world || 1) === 1).map((e) => ({
      id: e.id,
      name: e.name,
      color: e.color,
      cost: e.cost,
      currencyLabel: `FRAG`,
      currencyBalance: 0,
      stats: getElementStatPoints(e),
      traits: getElementTraitDetails(e, !1),
      unlocked: !1,
      equipped: !1,
      awakened: !1,
    })),
    moves: i.map((e, t) => ({
      key: e.toUpperCase(),
      name: `ELEMENT MOVE ${t + 1}`,
      locked: !0,
      awakened: !1,
      ready: !0,
      buyable: !1,
      canBuy: !1,
      buyCost: 0,
    })),
    log: [],
    mode: null,
    over: !1,
    upgradeOpen: !1,
    upgradeDetailsOpen: !1,
    elementStatsOpen: !1,
    upgradeChoices: [],
    gateOpen: !1,
    upgrades: O({}),
    colorways: { unlocked: !1, active: null, list: s },
    dashReady: !0,
    rangedReady: !0,
  };
}
var j = class {
    constructor(e, t = {}) {
      ((this.canvas = e),
        (this.ctx = e.getContext(`2d`)),
        (this.onSnapshot = t.onSnapshot),
        (this.profile = k()),
        (this.keys = new Set()),
        (this.aim = { x: 160, y: 150 }),
        (this.joystick = { x: 0, y: 0 }),
        (this.mode = null),
        (this.elementListWorld = this.profile.world),
        (this.over = !1),
        (this.upgradeOpen = !1),
        (this.upgradeDetailsOpen = !1),
        (this.elementStatsOpen = !1),
        (this.log = []),
        (this.w = 320),
        (this.h = 300),
        (this.emitTimer = 0),
        (this.raf = 0),
        (this.last = 0),
        (this.decor = []),
        (this.history = []),
        this.resetState(),
        this.addLog(`DESCENT`, `WASD to move · Q ranged · click melee.`));
    }
    resetState() {
      let baseHealth =
        (100 + (this.elementStatPoints(this.element()).hp - 3) * 10) *
        this.elementWorldMultiplier(`hp`);
      ((this.mathCreationReady = !1),
        (this.mathPrisonScale = 1),
        (this.mathPrisonTargetId = null),
        (this.mathPrisonTurn = 0),
        (this.mathShotUntil = 0),
        (this.st = {
          room:
            this.profile.world === 6
              ? this.profile.world6Depth
              : this.profile.world === 5
              ? this.profile.world5Depth
              : this.profile.world === 4
              ? this.profile.world4Depth
              : this.profile.world === 3
                ? this.profile.world3Depth
              : this.profile.world === 2
                ? this.profile.world2Depth
                : this.profile.world1Depth,
          time: 0,
          health: baseHealth,
          maxHealth: baseHealth,
          elementBaseHealth: baseHealth,
          score: 0,
          combo: 0,
          comboTimer: 0,
          player: { x: this.w / 2, y: this.h / 2, r: 14 },
          spirits: 0,
          entities: [],
          shots: [],
          enemyShots: [],
          particles: [],
          effects: [],
          walls: [],
          blades: [],
          pools: [],
          mines: [],
          delayed: [],
          rage: 0,
          rangedTimer: 0,
          meleeTimer: 0,
          dashTimer: 0,
          bonusMoveTimer: 0,
          abilityTimers: [0, 0, 0, 0],
          damageBoost: 1,
          fireBoost: 1,
          attackSpeed: 1,
          moveSpeed: 180,
          dashCooldown: 0.8,
          meleeRange: 80,
          fragmentBonus: 0,
          upgrades: {},
          upgradeChoices: [],
          lifesteal: 0,
          rangedBoost: 1,
          abilitySpeed: 1,
          magnet: 14,
          guardian: 0,
          phase: 0,
          armor: 0,
          regeneration: 0,
          critical: 0,
          executioner: 0,
          meleeBoost: 1,
          abilityBoost: 1,
          splashBonus: 0,
          trickshot: 0,
          dashDistance: 0,
          evasion: 0,
          thorns: 0,
          roomHeal: 0,
          adrenaline: 0,
          meleeSpeed: 1,
          scoreBoost: 1,
          projectileSpeed: 1,
          guardianAngel: 0,
          momentum: 0,
          momentumHits: 0,
          shield: 0,
          reflect: 0,
          invuln: 0,
          mathImaginaryTime: 0,
          mathFactorialTime: 0,
          status: { slow: 0, root: 0, stun: 0, poison: 0, glitch: 0 },
          roomCleared: !1,
          roomEvent: null,
          objectiveTimer: 0,
          objectiveWaveTimer: 0,
          objectiveWaves: 0,
          enemySpeedMultiplier: 1,
          roomFragmentBonus: 0,
          gateOpen: !1,
          bossElement: null,
          bossVariant: null,
          minibossVariant: null,
          shake: 0,
        }),
        this.restoreUpgrades(),
        (this.history = []),
        (this.over = !1),
        (this.upgradeOpen = !1),
        this.keys.clear(),
        (this.joystick = { x: 0, y: 0 }));
    }
    restoreUpgrades() {
      for (let t of c) {
        let n = this.profile.upgrades[t.id] || 0;
        for (let e = 1; e <= n; e++) {
          this.st.upgrades[t.id] = e;
          this.applyUpgrade(t.id);
        }
      }
    }
    start() {
      (this.measure(),
        this.generateRoom(),
        this.emit(),
        (this.last = performance.now()));
      let e = (t) => {
        let n = Math.min(0.04, Math.max(0, (t - this.last) / 1e3));
        ((this.last = t),
          this.update(n),
          x(this),
          (this.raf = requestAnimationFrame(e)));
      };
      ((this.raf = requestAnimationFrame(e)),
        typeof ResizeObserver < `u` &&
          ((this.observer = new ResizeObserver(() => this.measure())),
          this.observer.observe(this.canvas)));
    }
    destroy() {
      (cancelAnimationFrame(this.raf), this.observer?.disconnect());
    }
    measure() {
      let e = this.canvas.getBoundingClientRect(),
        t = Math.min(2, window.devicePixelRatio || 1);
      ((this.w = Math.max(240, Math.round(e.width))),
        (this.h = Math.max(220, Math.round(e.height))),
        (this.canvas.width = Math.round(this.w * t)),
        (this.canvas.height = Math.round(this.h * t)),
        this.ctx.setTransform(t, 0, 0, t, 0, 0),
        this.st &&
          ((this.st.player.x = w(this.st.player.x, 25, this.w - 25)),
          (this.st.player.y = w(this.st.player.y, 25, this.h - 25))));
    }
    saveProfile() {
      try {
        localStorage.setItem(S, JSON.stringify(this.profile));
      } catch {}
    }
    fragments() {
      return this.profile.world === 6
        ? this.profile.atomicFragments
        : this.profile.world === 5
        ? this.profile.bloodFragments
        : this.profile.world === 4
        ? this.profile.celestialFragments
        : this.profile.world === 3
          ? this.profile.infernalFragments
        : this.profile.world === 2
          ? this.profile.aquaticFragments
          : this.profile.fragments;
    }
    elementFragments(e) {
      return e.world === 6
        ? this.profile.atomicFragments
        : e.world === 5
        ? this.profile.bloodFragments
        : e.world === 4
        ? this.profile.celestialFragments
        : e.world === 3
          ? this.profile.infernalFragments
        : e.world === 2
          ? this.profile.aquaticFragments
          : this.profile.fragments;
    }
    spendElementFragments(e, t) {
      e.world === 6
        ? (this.profile.atomicFragments -= t)
        : e.world === 5
        ? (this.profile.bloodFragments -= t)
        : e.world === 4
        ? (this.profile.celestialFragments -= t)
        : e.world === 3
          ? (this.profile.infernalFragments -= t)
        : e.world === 2
          ? (this.profile.aquaticFragments -= t)
          : (this.profile.fragments -= t);
    }
    setWorld(e) {
      if (e !== 1 && e !== 2 && e !== 3 && e !== 4 && e !== 5 && e !== 6)
        return;
      if (e === 2 && this.profile.bestDepth < 50) {
        (this.addLog(`WORLD LOCKED`, `Reach World 1 depth 50 to unlock World 2.`),
          this.emit());
        return;
      }
      if (e === 3 && this.profile.world2Depth < 50) {
        (this.addLog(`WORLD LOCKED`, `Reach World 2 depth 50 to unlock World 3.`),
          this.emit());
        return;
      }
      if (e === 4 && this.profile.world3Depth < 75) {
        (this.addLog(`WORLD LOCKED`, `Reach World 3 depth 75 to unlock World 4.`),
          this.emit());
        return;
      }
      if (e === 5 && this.profile.world4Depth < 75) {
        (this.addLog(`WORLD LOCKED`, `Reach World 4 depth 75 to unlock World 5.`),
          this.emit());
        return;
      }
      if (e === 6 && this.profile.world5Depth < 75) {
        (this.addLog(`WORLD LOCKED`, `Reach World 5 depth 75 to unlock World 6.`),
          this.emit());
        return;
      }
      if (this.profile.world === e) return;
      ((this.profile.world = e),
        (this.elementListWorld = e),
        this.saveProfile(),
        this.resumeSavedDepth());
    }
    setElementListWorld(e) {
      if (e !== 1 && e !== 2 && e !== 3 && e !== 4 && e !== 5 && e !== 6)
        return;
      if (e === 2 && this.profile.bestDepth < 50) return;
      if (e === 3 && this.profile.world2Depth < 50) return;
      if (e === 4 && this.profile.world3Depth < 75) return;
      if (e === 5 && this.profile.world4Depth < 75) return;
      if (e === 6 && this.profile.world5Depth < 75) return;
      ((this.elementListWorld = e), this.emit());
    }
    element() {
      let e =
        this.profile.world === 6
          ? this.profile.world6Equipped
          : this.profile.world === 5
          ? this.profile.world5Equipped
          : this.profile.world === 4
          ? this.profile.world4Equipped
          : this.profile.world === 3
            ? this.profile.world3Equipped
          : this.profile.world === 2
            ? this.profile.world2Equipped
            : this.profile.equipped;
      return a.find((t) => t.id === e) || null;
    }
    elementWorldMultiplier(e) {
      let t = this.element(),
        n = this.profile.world,
        r = t?.world || 1;
      if (
        !t ||
        r === n ||
        ![`hp`, `damage`, `defense`, `moveSpeed`, `attackSpeed`].includes(e)
      )
        return 1;
      return r > n && e === `damage` ? 1.1 : 0.9;
    }
    elementStatPoints(e) {
      return getElementStatPoints(
        e,
        e && this.profile.statPointBonuses[e.id],
      );
    }
    awakeningLevel(e) {
      return e
        ? Math.min(
            e.nextAwakening ? 2 : 1,
            this.profile.awakeningLevels[e.id] ||
              (this.profile.awakened.includes(e.id) ? 1 : 0),
          )
        : 0;
    }
    elementTraitMultiplier(e) {
      let t = this.element(),
        n = t && ELEMENT_TRAITS[t.id],
        r = 1;
      if (n) {
        let noDebuff =
            t.world >= 4 && t.nextAwakening && this.awakeningLevel(t) > 0,
          i = noDebuff
            ? 1.3
            : this.awakeningLevel(t) > 0 ||
                !(t.awakeMoves || t.forms || t.nextAwakening)
              ? 1.2
              : 1.1;
        r *= n[0] === e ? i : n[1] === e && !noDebuff ? 0.9 : 1;
      }
      if (t) r *= this.elementWorldMultiplier(e);
      let roomModifier = ROOM_MODIFIERS.find(
        (modifier) => modifier.id === this.st?.roomEvent,
      );
      if (roomModifier?.[e]) r *= roomModifier[e];
      if (e === `damage`)
        r *=
          1 +
          (this.st?.spirits || 0) *
            (this.st?.upgrades?.hyperspirit || 0) *
            0.06;
      return (
        e !== `hp` &&
        [`damage`, `defense`, `moveSpeed`, `attackSpeed`].includes(e) &&
        (r *= getElementStatMultiplier(
          t,
          e === `damage` ? `attack` : e,
          t && this.profile.statPointBonuses[t.id],
        )),
        r
      );
    }
    elementTraitDetails(e) {
      return getElementTraitDetails(e, e ? this.awakeningLevel(e) : 0);
    }
    colorway() {
      return !this.profile.colorwayUnlocked || !this.profile.colorway
        ? null
        : s.find((e) => e.id === this.profile.colorway) || null;
    }
    setColorway(e) {
      if (!this.profile.colorwayUnlocked) {
        (this.addLog(`COLORWAY LOCKED`, `Reach depth 10 to unlock colorways.`),
          this.emit());
        return;
      }
      ((this.profile.colorway = this.profile.colorway === e ? null : e),
        this.saveProfile(),
        this.emit());
    }
    elementName(e) {
      return e
        ? (this.awakeningLevel(e) > 0 && this.awakening(e)?.name) ||
            e.name
        : `NONE`;
    }
    awakening(e) {
      let level = this.awakeningLevel(e);
      if (!e || level === 0) return null;
      if (e.forms) {
        let t = this.profile.forms[e.id],
          n = t ? e.forms[t] : null;
        return n
          ? {
              key: `${e.id}:${t}`,
              form: t,
              name: n.name,
              moves: n.moves,
              costs: n.costs,
            }
          : null;
      }
      if (e.nextAwakening && level >= 2)
        return {
          key: `${e.id}:agony`,
          form: `agony`,
          name: e.nextAwakening.name,
          moves: e.nextAwakening.moves,
          costs: e.nextAwakening.costs,
        };
      return e.awakeMoves
        ? {
            key: e.id,
            form: null,
            name: e.awakenedName,
            moves: e.awakeMoves,
            costs: e.moveCosts,
          }
        : null;
    }
    moveAwakened(e, t) {
      let n = a.find((t) => t.id === e),
        r = this.awakening(n);
      return !!(r && this.profile.moves[r.key]?.[t]);
    }
    selectElement(e) {
      let t = a.find((t) => t.id === e);
      if (t?.world === 2 && this.profile.bestDepth < 50) return;
      if (t?.world === 3 && this.profile.world2Depth < 50) return;
      if (t?.world === 4 && this.profile.world3Depth < 75) return;
      if (t?.world === 5 && this.profile.world4Depth < 75) return;
      if (t?.world === 6 && this.profile.world5Depth < 75) return;
      if (t) {
        if (this.profile.unlocked.includes(t.id))
          this.addLog(
            `ELEMENT EQUIPPED`,
            `${this.elementName(t)} answers your call.`,
          );
        else {
          if (this.elementFragments(t) < t.cost) {
            (this.addLog(`NOT ENOUGH FRAGMENTS`, `${t.name} costs ${t.cost}.`),
              this.emit());
            return;
          }
          (this.spendElementFragments(t, t.cost),
            this.profile.unlocked.push(t.id),
            (this.profile.moves[t.id] = [!1, !1, !1, !1]),
            this.addLog(`ELEMENT UNLOCKED`, `${t.name} joins your circle.`));
        }
        (this.profile.world === 6
          ? (this.profile.world6Equipped = t.id)
          : this.profile.world === 5
          ? (this.profile.world5Equipped = t.id)
          : this.profile.world === 4
          ? (this.profile.world4Equipped = t.id)
          : this.profile.world === 3
            ? (this.profile.world3Equipped = t.id)
          : this.profile.world === 2
            ? (this.profile.world2Equipped = t.id)
            : (this.profile.equipped = t.id),
          this.applyElementStatPoints(),
          (this.mathCreationReady = !1),
          (this.mathPrisonScale = 1),
          (this.mathPrisonTargetId = null),
          (this.mathPrisonTurn = 0),
          this.saveProfile(),
          this.emit());
      }
    }
    applyElementStatPoints() {
      if (!this.st) return;
      let e =
          (100 + (this.elementStatPoints(this.element()).hp - 3) * 10) *
          this.elementWorldMultiplier(`hp`),
        t = e - (this.st.elementBaseHealth || 100);
      ((this.st.maxHealth += t),
        (this.st.health = Math.min(this.st.health, this.st.maxHealth)),
        (this.st.elementBaseHealth = e));
    }
    applyRelicStat(elementId, stat) {
      let element = a.find((entry) => entry.id === elementId);
      if (
        this.profile.relics < 1 ||
        !this.profile.unlocked.includes(elementId) ||
        ![`hp`, `attack`, `defense`, `attackSpeed`, `moveSpeed`].includes(stat) ||
        !element
      )
        return;
      let bonuses =
        this.profile.statPointBonuses[elementId] ||
        (this.profile.statPointBonuses[elementId] = {});
      if (!Number.isSafeInteger(bonuses[stat] || 0) || bonuses[stat] >= Number.MAX_SAFE_INTEGER)
        return;
      bonuses[stat] = (bonuses[stat] || 0) + 1;
      this.profile.relics -= 1;
      if (this.element()?.id === elementId) this.applyElementStatPoints();
      this.saveProfile();
      this.addLog(`RELIC USED`, `${element.name} gains +1 ${stat}.`);
      this.emit();
    }
    buyBonusMove() {
      let element = this.element();
      if (!element || elementAwakeningMaximum(element) > 0) return;
      if (!this.profile.unlocked.includes(element.id)) return;
      if (this.profile.bonusMoves[element.id]) return;
      if (this.elementFragments(element) < 50) {
        this.addLog(`NOT ENOUGH FRAGMENTS`, `${element.name}'s B move costs 50.`);
        this.emit();
        return;
      }
      this.spendElementFragments(element, 50);
      this.profile.bonusMoves[element.id] = !0;
      this.saveProfile();
      this.addLog(`B MOVE UNLOCKED`, `${ELEMENT_B_MOVES[element.id]} is ready.`);
      this.emit();
    }
    castBonusMove() {
      let element = this.element();
      if (
        !element ||
        elementAwakeningMaximum(element) > 0 ||
        !this.profile.unlocked.includes(element.id)
      )
        return;
      if (!this.profile.bonusMoves[element.id]) {
        this.addLog(`B MOVE LOCKED`, `Unlock ${ELEMENT_B_MOVES[element.id]} for 50 fragments.`);
        this.emit();
        return;
      }
      if (
        this.mode === null ||
        this.over ||
        this.upgradeOpen ||
        this.st.bonusMoveTimer > 0 ||
        this.st.status.stun > 0
      )
        return;
      let hero = this.st.player,
        target = this.nearestEnemy(),
        angle = target
          ? Math.atan2(target.y - hero.y, target.x - hero.x)
          : Math.atan2(this.aim.y - hero.y, this.aim.x - hero.x),
        combatId = element.combatId || element.id,
        color = element.color,
        damage = (amount) => amount * this.st.damageBoost * this.st.abilityBoost,
        hit = (enemy, amount) =>
          this.hitEnemy(enemy, damage(amount), combatId, 3, !1),
        area = (x, y, radius, amount) => {
          for (let enemy of this.enemies())
            if (Math.hypot(enemy.x - x, enemy.y - y) <= radius + enemy.r)
              hit(enemy, amount);
          this.effect({
            kind: `area`,
            x,
            y,
            radius,
            color,
            key: `B`,
            label: ELEMENT_B_MOVES[element.id],
            duration: 0.75,
          });
        },
        shoot = (direction, options = {}) =>
          this.addShot({
            x: hero.x,
            y: hero.y,
            vx: Math.cos(direction) * (options.speed || 380),
            vy: Math.sin(direction) * (options.speed || 380),
            r: options.radius || 8,
            color,
            elementId: combatId,
            index: 3,
            awakened: !1,
            ...options,
            damage: damage(options.damage || 32),
          });
      this.st.bonusMoveTimer = 18;
      switch (element.id) {
        case `blood`: {
          let dealt = 0;
          for (let enemy of this.enemies()) dealt += hit(enemy, 42);
          this.heal(dealt * 0.2);
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: Math.max(this.w, this.h), color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
        }
        case `time`:
          for (let enemy of this.enemies()) {
            enemy.pause = Math.max(enemy.pause || 0, 1.2);
            hit(enemy, 38);
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: Math.max(this.w, this.h), color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
        case `digital`:
          this.beam(hero, angle, Math.hypot(this.w, this.h), 78, damage(72), combatId, 3, !1);
          break;
        case `space`:
          for (let enemy of this.enemies()) {
            let distance = T(hero, enemy);
            if (distance > 480) continue;
            let direction = Math.atan2(hero.y - enemy.y, hero.x - enemy.x);
            enemy.x += Math.cos(direction) * Math.min(90, distance * 0.3);
            enemy.y += Math.sin(direction) * Math.min(90, distance * 0.3);
            enemy.slow = Math.max(enemy.slow || 0, 2);
            hit(enemy, 46);
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: 480, color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
        case `creation`:
        case `relic`:
          for (let index = 0; index < 8; index++) {
            let bladeAngle = (index / 8) * Math.PI * 2;
            this.st.blades.push({
              angle: bladeAngle,
              color,
              damage: damage(38),
              elementId: combatId,
              awakened: !1,
              life: 6,
              orbit: 76,
              cool: 0,
              x: hero.x + Math.cos(bladeAngle) * 76,
              y: hero.y + Math.sin(bladeAngle) * 76,
            });
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: 96, color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.7 });
          break;
        case `telekinesis`:
          for (let enemy of this.enemies()) {
            let distance = T(hero, enemy),
              direction = Math.atan2(enemy.y - hero.y, enemy.x - hero.x),
              difference = Math.atan2(Math.sin(direction - angle), Math.cos(direction - angle));
            if (distance > 430 || Math.abs(difference) > Math.PI / 3) continue;
            enemy.x += Math.cos(angle) * 56;
            enemy.y += Math.sin(angle) * 56;
            hit(enemy, 54);
          }
          this.effect({ kind: `line`, fromX: hero.x, fromY: hero.y, x: hero.x + Math.cos(angle) * 430, y: hero.y + Math.sin(angle) * 430, color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.7 });
          break;
        case `rubber`:
          for (let index = 0; index < 8; index++)
            shoot((index / 8) * Math.PI * 2, {
              speed: 330,
              radius: 10,
              damage: 30,
              bounce: 3,
              life: 4,
              style: `ring`,
            });
          break;
        case `gas`:
          this.addPool({
            x: hero.x + Math.cos(angle) * 140,
            y: hero.y + Math.sin(angle) * 140,
            r: 150,
            life: 5,
            dps: damage(35),
            color,
            elementId: combatId,
            index: 3,
            awakened: !1,
          });
          break;
        case `math`:
          for (let index = -3; index <= 3; index++)
            shoot(angle + index * 0.18, {
              speed: 340,
              radius: 10,
              damage: 35,
              homing: !0,
              curve: index % 2 ? 1.2 : -1.2,
              life: 4,
              style: `ring`,
            });
          break;
        case `coral`:
          area(
            target?.x ?? hero.x + Math.cos(angle) * 180,
            target?.y ?? hero.y + Math.sin(angle) * 180,
            165,
            48,
          );
          break;
        case `chaos`:
          if (target) {
            this.chain(target, damage(56), 6);
            this.effect({ kind: `line`, fromX: hero.x, fromY: hero.y, x: target.x, y: target.y, color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.7 });
          }
          break;
        case `order`:
          this.st.shield = Math.max(this.st.shield, 6);
          for (let enemy of this.enemies()) {
            enemy.mark = Math.max(enemy.mark || 0, 5);
            hit(enemy, 34);
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: Math.max(this.w, this.h), color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
        case `prism`:
          for (let index = -2; index <= 2; index++)
            shoot(angle + index * 0.19, {
              speed: 460,
              radius: 7,
              damage: 36,
              pierce: 2,
              style: `shard`,
            });
          break;
        case `frost`:
          for (let enemy of this.enemies()) {
            if (T(hero, enemy) > 230) continue;
            enemy.slow = Math.max(enemy.slow || 0, 4);
            hit(enemy, 42);
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: 230, color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
        case `dragon`:
          for (let index = -1; index <= 1; index++)
            shoot(angle + index * 0.12, {
              speed: 400,
              radius: 12,
              damage: 54,
              splash: 58,
              knockback: 20,
              life: 4,
            });
          break;
        case `plague`:
          for (let enemy of this.enemies()) {
            if (T(hero, enemy) > 320) continue;
            enemy.poison = Math.max(enemy.poison || 0, 8);
            hit(enemy, 35);
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: 320, color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
        case `eclipse`:
          for (let enemy of this.enemies()) {
            enemy.mark = Math.max(enemy.mark || 0, 7);
            hit(enemy, 42);
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: Math.max(this.w, this.h), color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
        case `titan`:
          for (let enemy of this.enemies()) {
            let distance = T(hero, enemy);
            if (distance > 250) continue;
            let direction = Math.atan2(enemy.y - hero.y, enemy.x - hero.x);
            enemy.x += Math.cos(direction) * 42;
            enemy.y += Math.sin(direction) * 42;
            hit(enemy, 62);
          }
          this.effect({ kind: `area`, x: hero.x, y: hero.y, radius: 250, color, key: `B`, label: ELEMENT_B_MOVES[element.id], duration: 0.8 });
          break;
      }
      this.addLog(`B · ${ELEMENT_B_MOVES[element.id]}`, `${element.name} unleashes its relic move.`);
      this.emit();
    }
    buyMove(e) {
      let t = this.element(),
        n = this.awakening(t);
      if (!n) {
        t?.forms &&
          this.profile.awakened.includes(t.id) &&
          (this.addLog(`CHOOSE A FORM`, `Pick the life or death form first.`),
          this.emit());
        return;
      }
      if (this.profile.moves[n.key]?.[e]) return;
      let r = n.costs[e];
      if (this.elementFragments(t) < r) {
        (this.addLog(`NOT ENOUGH FRAGMENTS`, `${n.moves[e]} costs ${r}.`),
          this.emit());
        return;
      }
      (this.spendElementFragments(t, r),
        (this.profile.moves[n.key] = this.profile.moves[n.key] || [
          !1,
          !1,
          !1,
          !1,
        ]),
        (this.profile.moves[n.key][e] = !0),
        this.saveProfile(),
        this.addLog(`MOVE LEARNED`, `${i[e].toUpperCase()} · ${n.moves[e]}.`),
        this.emit());
    }
    chooseForm(e) {
      let t = this.element();
      !t?.forms ||
        !t.forms[e] ||
        ((this.profile.forms[t.id] = e),
        this.saveProfile(),
        this.addLog(`SOUL FORM`, `${t.forms[e].name} answers.`),
        this.emit());
    }
    setControlMode(e) {
      ((this.mode = e), (this.last = performance.now()), this.emit());
    }
    toggleElementStats() {
      ((this.elementStatsOpen = !this.elementStatsOpen), this.emit());
    }
    setKey(e, t) {
      t ? this.keys.add(e) : this.keys.delete(e);
    }
    press(e) {
      if (e === `i`) {
        this.toggleElementStats();
        return;
      }
      if (this.mode === null) return;
      if (e === `u`) {
        ((this.upgradeDetailsOpen = !this.upgradeDetailsOpen), this.emit());
        return;
      }
      if (e === `b`) {
        this.castBonusMove();
        return;
      }
      let mathElementId = this.element()?.id,
        mathChoiceKeys =
          mathElementId === `mathematics`
            ? [`1`, `2`, `3`, `4`]
            : mathElementId === `math`
              ? [`1`, `2`, `3`]
              : [];
      if (mathChoiceKeys.includes(e)) {
        if (this.mathCreationReady) this.mathCreation(Number(e));
        else {
          this.addLog(
            mathElementId === `mathematics`
              ? `EPICYCLE BRUSH`
              : `MATHEMATICAL CREATION`,
            mathElementId === `mathematics`
              ? `Cast V first, then choose 1, 2, 3, or 4.`
              : `Cast V first, then choose 1, 2, or 3.`,
          );
          this.emit();
        }
        return;
      }
      e === `q`
        ? this.rangedAttack()
        : e === `z`
          ? this.cast(0)
          : e === `x`
            ? this.cast(1)
            : e === `c`
              ? this.cast(2)
              : e === `v`
                ? this.cast(3)
                : e === ` `
                  ? this.dash()
                  : void 0;
    }
    mathCreation(e) {
      if (
        this.mode === null ||
        this.over ||
        this.upgradeOpen ||
        !this.mathCreationReady
      )
        return;
      this.mathCreationReady = !1;
      let hero = this.st.player,
        color = this.element()?.color || `#72e6d0`,
        damage = (amount) =>
          amount * this.st.damageBoost * this.st.abilityBoost;
      if (this.element()?.id === `math`) {
        let enemies = this.enemies();
        if (e === 1) {
          enemies
            .sort((a, b) => T(hero, a) - T(hero, b))
            .slice(0, 3)
            .forEach((enemy) =>
              this.hitEnemy(enemy, enemy.hp + 1, `math`, 3, !1),
            );
          this.addLog(`SOLVE FOR X`, `Up to three enemies erased.`);
        } else if (e === 2) {
          for (let enemy of enemies) {
            enemy.hp = 1;
            this.effect({
              kind: `area`,
              x: enemy.x,
              y: enemy.y,
              radius: enemy.r + 20,
              color: `#77e4d0`,
              key: `2`,
              label: `MATHEMATICAL DOMAIN`,
              duration: 0.6,
            });
          }
          this.addLog(`MATHEMATICAL DOMAIN`, `Every foe is reduced to 1 vitality.`);
        } else if (e === 3) {
          this.mathShotUntil = performance.now() + 8000;
          this.addLog(
            `!`,
            `Six shots per volley for 8 seconds — or 24 when Trickshot procs.`,
          );
        } else {
          this.mathCreationReady = !0;
          return;
        }
        this.emit();
        return;
      }
      if (e === 1) {
        for (let index = 0; index < 6; index++) {
          let angle = (index / 6) * Math.PI * 2;
          this.st.blades.push({
            angle,
            color,
            damage: damage(34),
            elementId: `math`,
            awakened: !1,
            life: 8,
            orbit: 88,
            cool: 0,
            x: hero.x + Math.cos(angle) * 88,
            y: hero.y + Math.sin(angle) * 88,
          });
        }
        this.addLog(`ORBITAL BRUSH`, `Six damaging circles orbit you for 8 seconds.`);
      } else if (e === 2) {
        for (let index = 0; index < 12; index++) {
          let angle = (index / 12) * Math.PI * 2;
          this.addShot({
            x: hero.x,
            y: hero.y,
            vx: Math.cos(angle) * 410,
            vy: Math.sin(angle) * 410,
            r: 10,
            damage: damage(32),
            color,
            elementId: `math`,
            index: 3,
            awakened: !1,
            pierce: 1,
            style: `ring`,
            life: 3,
          });
        }
        this.addLog(`ROSE CURVE`, `Twelve circles sweep outward in every direction.`);
      } else if (e === 3) {
        let target = this.nearestEnemy(),
          aim = target
            ? Math.atan2(target.y - hero.y, target.x - hero.x)
            : Math.atan2(this.aim.y - hero.y, this.aim.x - hero.x);
        for (let index = -3; index <= 3; index++) {
          let angle = aim + index * 0.13;
          this.addShot({
            x: hero.x,
            y: hero.y,
            vx: Math.cos(angle) * 340,
            vy: Math.sin(angle) * 340,
            r: 11,
            damage: damage(38),
            color,
            elementId: `math`,
            index: 3,
            awakened: !1,
            pierce: 2,
            homing: !0,
            curve: index % 2 === 0 ? 1.1 : -1.1,
            style: `ring`,
            life: 4,
          });
        }
        this.addLog(`SPIRAL TRACE`, `Seven curved circles home toward enemies.`);
      } else if (e === 4) {
        let radius = Math.max(this.w, this.h);
        for (let enemy of this.enemies())
          this.hitEnemy(enemy, damage(95), `math`, 3, !1);
        this.effect({
          kind: `mathNuke`,
          x: hero.x,
          y: hero.y,
          radius,
          angle: 0,
          color,
          key: `V`,
          label: `GRAND EPICYCLE`,
          duration: 0.9,
        });
        this.addLog(`GRAND EPICYCLE`, `A sweeping circle strikes every enemy.`);
      } else {
        this.mathCreationReady = !0;
        return;
      }
      this.emit();
    }
    setAim(e, t) {
      ((this.aim.x = e), (this.aim.y = t));
    }
    setJoystick(e, t) {
      ((this.joystick.x = e), (this.joystick.y = t));
    }
    moveDir() {
      let e = 0,
        t = 0;
      if (
        ((this.keys.has(`w`) || this.keys.has(`arrowup`)) && --t,
        (this.keys.has(`s`) || this.keys.has(`arrowdown`)) && (t += 1),
        (this.keys.has(`a`) || this.keys.has(`arrowleft`)) && --e,
        (this.keys.has(`d`) || this.keys.has(`arrowright`)) && (e += 1),
        (e += this.joystick.x),
        (t += this.joystick.y),
        !e && !t)
      ) {
        let n = this.st.player;
        ((e = this.aim.x - n.x), (t = this.aim.y - n.y));
      }
      let n = Math.hypot(e, t);
      return n ? { x: e / n, y: t / n } : { x: 1, y: 0 };
    }
    enemies() {
      return this.st.entities.filter((e) => e.type !== `fragment` && !e.dead);
    }
    nearestEnemy() {
      let e = null,
        t = 1 / 0;
      for (let n of this.enemies()) {
        let r = T(this.st.player, n);
        r < t && ((e = n), (t = r));
      }
      return e;
    }
    addShot(e) {
      let shot = { life: 3, hits: [], ...e, id: E++ };
      this.st.mathFactorialTime > 0 && this.enchantMathProjectile(shot);
      this.st.shots.push(shot);
    }
    enchantMathProjectile(e) {
      if (e.factorial) return;
      ((e.factorial = !0),
        (e.factorialAge = 0),
        (e.factorialTime = Math.min(10, this.st.mathFactorialTime)),
        (e.factorialBounces = 10),
        (e.factorialBaseDamage = e.damage),
        (e.factorialBaseAccel = e.accel || 0),
        (e.accel = Math.max(e.factorialBaseAccel, 150)),
        (e.life = Math.max(e.life || 0, 10)));
    }
    addPool(e) {
      this.st.pools.push({ life: 2, r: 70, dps: 14, ...e, id: E++ });
    }
    addMine(e) {
      let t = e.fuse ?? 0.9;
      this.st.mines.push({
        r: 11,
        blast: 80,
        fuse: t,
        fuseTotal: t,
        ...e,
        id: E++,
      });
    }
    after(e, t) {
      this.st.delayed.push({ t: Math.max(0.01, e), fn: t });
    }
    explodeShot(e) {
      let radius = e.splash + this.st.splashBonus;
      for (let t of this.enemies())
        e.hits.includes(t.id) ||
          Math.hypot(t.x - e.x, t.y - e.y) > radius + t.r ||
          this.hitEnemy(t, e.damage * 0.6, e.elementId, e.index, e.awakened);
      (this.effect({
        kind: `area`,
        x: e.x,
        y: e.y,
        radius,
        color: e.color,
        duration: 0.4,
      }),
        this.burst(e.x, e.y, e.color, 8));
    }
    shatterShot(e) {
      let t = e.split,
        n = Math.atan2(e.vy, e.vx);
      for (let r = 0; r < t; r++) {
        let i = n + (r - (t - 1) / 2) * 0.42;
        this.addShot({
          x: e.x,
          y: e.y,
          vx: Math.cos(i) * 330,
          vy: Math.sin(i) * 330,
          r: 4,
          damage: e.damage * 0.42,
          color: e.color,
          elementId: e.elementId,
          index: e.index,
          awakened: e.awakened,
          style: `shard`,
          life: 0.5,
        });
      }
      this.burst(e.x, e.y, e.color, 6);
    }
    zap(e, t, n, r, i, a) {
      (this.hitEnemy(e, t),
        (e.stun = Math.max(e.stun || 0, n)),
        this.effect({
          kind: `line`,
          fromX: this.st.player.x,
          fromY: this.st.player.y,
          x: e.x,
          y: e.y,
          color: r,
          key: i,
          label: a,
        }));
    }
    effect(e) {
      let t = e.duration || 0.6;
      this.st.effects.push({ ...e, duration: t, life: t });
    }
    burst(e, t, n, r) {
      for (let i = 0; i < r; i++) {
        let r = Math.random() * Math.PI * 2,
          i = 30 + Math.random() * 80,
          size = 1.2 + Math.random() * 1.8;
        this.st.particles.push({
          x: e,
          y: t,
          vx: Math.cos(r) * i,
          vy: Math.sin(r) * i,
          life: 0.35 + Math.random() * 0.35,
          size,
          color: n,
        });
      }
    }
    heal(e) {
      this.st.health = Math.min(
        this.st.maxHealth,
        this.st.health + e * (this.st.roomHealingMultiplier || 1),
      );
    }
    hurtPlayer(e, t = !1) {
      let n = this.st;
      if (
        !(e <= 0 || this.over) &&
        !(n.invuln > 0 && !t) &&
        n.mathImaginaryTime <= 0
      ) {
        if (Math.random() < n.evasion) {
          ((n.invuln = 0.25),
            this.burst(n.player.x, n.player.y, `#c9a86a`, 8));
          return;
        }
        e *= n.roomIncomingDamageMultiplier || 1;
        (e *= 1 - n.armor),
          (e /= this.elementTraitMultiplier(`defense`));
        let target = this.nearestEnemy();
        target &&
          n.thorns > 0 &&
          T(n.player, target) < 110 &&
          this.hitEnemy(target, n.thorns, null, -1, !1);
        if (
          ((n.invuln = 0.6 * (n.roomInvulnerabilityMultiplier || 1)),
          n.shield > 0)
        ) {
          ((n.shield = 0),
            this.burst(
              n.player.x,
              n.player.y,
              this.element()?.color || `#7fd3c3`,
              12,
            ),
            (n.shake = Math.max(n.shake, 0.12)));
          return;
        }
        ((n.momentumHits = 0),
          (n.health -= e),
          n.health <= 0 && ((n.health = 0), this.endRun()));
      }
    }
    cleanse() {
      this.st.status = { slow: 0, root: 0, stun: 0, poison: 0, glitch: 0 };
    }
    shiftPlayer(e, t) {
      let n = this.st;
      ((n.player.x = w(n.player.x + e.x * t, 25, this.w - 25)),
        (n.player.y = w(n.player.y + e.y * t, 25, this.h - 25)),
        this.burst(
          n.player.x,
          n.player.y,
          this.element()?.color || `#7fd3c3`,
          8,
        ));
    }
    rewind(e) {
      let t = this.st,
        n = t.time - e,
        r = this.history.find((e) => e.t >= n) || this.history[0];
      r &&
        (this.burst(t.player.x, t.player.y, `#bda5e8`, 14),
        (t.player.x = w(r.x, 25, this.w - 25)),
        (t.player.y = w(r.y, 25, this.h - 25)),
        this.burst(t.player.x, t.player.y, `#bda5e8`, 20));
    }
    placeWall(e) {
      let t = this.st,
        n = t.player,
        r = -Math.sin(e),
        i = Math.cos(e);
      for (let a = -1; a <= 1; a++)
        t.walls.push({
          x: w(n.x + Math.cos(e) * 72 + r * a * 34, 30, this.w - 30),
          y: w(n.y + Math.sin(e) * 72 + i * a * 34, 30, this.h - 30),
          r: 17,
          life: 6,
        });
      this.burst(n.x, n.y, `#80c9e8`, 14);
    }
    beam(e, t, n, r, o, s, c, l) {
      let u = w(e.x + Math.cos(t) * n, 0, this.w),
        d = w(e.y + Math.sin(t) * n, 0, this.h);
      for (let i of this.enemies()) {
        let a = (i.x - e.x) * Math.cos(t) + (i.y - e.y) * Math.sin(t),
          u = Math.abs((i.x - e.x) * Math.sin(t) - (i.y - e.y) * Math.cos(t));
        a > 0 && a < n && u < r / 2 + i.r && this.hitEnemy(i, o, s, c, l);
      }
      this.effect({
        kind: `line`,
        fromX: e.x,
        fromY: e.y,
        x: u,
        y: d,
        color: a.find((e) => e.id === s)?.color || `#f2dfb2`,
        key: c >= 0 ? i[c].toUpperCase() : ``,
        label: ``,
      });
    }
    chain(e, t, n) {
      let r = new Set([e]),
        i = e;
      for (let e = 0; e < n; e++) {
        let e = this.enemies()
          .filter((e) => !r.has(e) && T(i, e) < 150)
          .sort((e, t) => T(i, e) - T(i, t))[0];
        if (!e) break;
        (r.add(e),
          this.burst(e.x, e.y, `#f4cf54`, 8),
          this.damageEnemy(e, t),
          (i = e));
      }
    }
    damageEnemy(e, t) {
      if (e.dead) return;
      let damage = Math.min(
        e.hp,
        (t * this.elementTraitMultiplier(`damage`)) /
          roomEnemyStatMultiplier(e, `defense`),
      );
      e.hp -= damage;
      this.addDamageNumbers(e, damage);
      e.hp <= 0 && this.defeatEnemy(e);
    }
    addDamageNumbers(enemy, damage) {
      if (damage <= 0) return;
      let spiritBonus =
          (this.st.spirits || 0) *
          (this.st.upgrades.hyperspirit || 0) *
          0.06,
        spiritDamage = (damage * spiritBonus) / (1 + spiritBonus),
        normalDamage = damage - spiritDamage,
        numbers = (enemy.damageNumbers ||= []),
        add = (amount, color, offsetX) => {
          let value = Math.round(amount);
          if (value < 1) return;
          let previous = null;
          for (let index = numbers.length - 1; index >= 0; index--)
            if (
              numbers[index].color === color &&
              this.st.time - numbers[index].time < 0.12
            ) {
              previous = numbers[index];
              break;
            }
          if (previous) {
            previous.value += value;
            previous.life = 0.85;
            previous.time = this.st.time;
            return;
          }
          numbers.push({
            value,
            color,
            life: 0.85,
            time: this.st.time,
            offsetX,
          });
          if (numbers.length > 8) numbers.shift();
        };
      add(normalDamage, `#ff555d`, -8);
      if (spiritDamage > 0) add(spiritDamage, `#4da6ff`, 8);
    }
    hitEnemy(e, t, n, r, i) {
      if (!e || e.dead || e.type === `fragment`) return 0;
      let o =
          (e.mark > 0 ? 1.35 : 1) *
          (Math.random() < this.st.critical ? 1.75 : 1) *
          (e.maxHp > 0 && e.hp / e.maxHp <= 0.3
            ? 1 + this.st.executioner
            : 1) *
          (this.st.health / this.st.maxHealth <= 0.35
            ? 1 + this.st.adrenaline
            : 1),
        s = Math.min(
          e.hp,
          t *
            (1 +
              Math.min(
                (this.st.momentum || 0) * 0.03,
                (this.st.momentumHits || 0) * 0.02,
              )) *
            this.elementTraitMultiplier(`damage`) *
            o /
            roomEnemyStatMultiplier(e, `defense`),
        );
      ((e.hp -= s),
          this.addDamageNumbers(e, s),
        s > 0 && (e.hit = Math.max(e.hit, 0.08)),
        s > 0 &&
          this.st.momentum > 0 &&
          (this.st.momentumHits = Math.min(15, this.st.momentumHits + 1)),
        s > 0 && this.st.lifesteal > 0 && this.heal(s * this.st.lifesteal));
      let c = a.find((e) => e.id === n),
        l = i ? 1.5 : 1;
      if (c) {
        if (
          (c.id === `fire` &&
            (e.burn = Math.max(e.burn, (r === 3 ? 5 : 2.5) * l)),
          c.id === `ice` &&
            (e.slow = Math.max(e.slow, (r === 3 ? 4 : 1.8) * l)),
          c.id === `nature` &&
            (e.root = Math.max(e.root, (r === 1 || r === 3 ? 2.5 : 1.2) * l)),
          c.id === `water` && r === 0)
        ) {
          let t = Math.atan2(e.y - this.st.player.y, e.x - this.st.player.x);
          ((e.x += Math.cos(t) * 30 * l), (e.y += Math.sin(t) * 30 * l));
        }
        if (
          (c.id === `light` &&
            (e.mark = Math.max(e.mark, (r === 3 ? 6 : 3) * l)),
          c.id === `archangel` &&
            (e.mark = Math.max(e.mark, (r === 3 ? 8 : 5) * l)),
          c.id === `telekinesis`)
        ) {
          let t = Math.atan2(e.y - this.st.player.y, e.x - this.st.player.x);
          ((e.x -= Math.cos(t) * 9), (e.y -= Math.sin(t) * 9));
        }
        if (
          (c.id === `dark` && this.heal(s * 0.06 * l),
          c.id === `poison` &&
            (e.poison = Math.max(e.poison, (r === 1 || r === 3 ? 6 : 3) * l)),
          c.id === `digital` &&
            (e.glitch = Math.max(e.glitch || 0, i ? 4.5 : 3.2)),
          c.id === `time` && (e.slow = Math.max(e.slow, (i ? 5.5 : 4) * l)),
          c.id === `blood` && this.heal(s * (r === 3 ? 0.32 : 0.2)),
          c.id === `wind`)
        ) {
          let t = Math.atan2(e.y - this.st.player.y, e.x - this.st.player.x);
          ((e.x += Math.cos(t) * 14), (e.y += Math.sin(t) * 14));
        }
        (c.id === `soul` && this.heal(s * 0.08 * l),
          c.id === `space` && (e.slow = Math.max(e.slow, 1.4 * l)));
      }
      return (e.hp <= 0 && this.defeatEnemy(e), s);
    }
    defeatEnemy(e) {
      if (e.dead) return;
      e.dead = !0;
      let t = this.st;
      ((t.combo += 1), (t.comboTimer = 2.2));
      if (e.type === `enemy` && e.variant === `splitter` && !e.splitChild) {
        for (let splitIndex = 0; splitIndex < 2; splitIndex++) {
          let splitChild = this.makeEnemy(`enemy`, `splitter`);
          splitChild.splitChild = !0;
          splitChild.r = Math.max(6, splitChild.r * 0.65);
          splitChild.hp = Math.max(12, Math.ceil(e.maxHp * 0.3));
          splitChild.maxHp = splitChild.hp;
          splitChild.speed *= 1.25;
          splitChild.x = w(
            e.x + (splitIndex ? 1 : -1) * (e.r + 10),
            20,
            this.w - 20,
          );
          splitChild.y = w(
            e.y + (Math.random() - 0.5) * e.r,
            20,
            this.h - 20,
          );
          t.entities.push(splitChild);
        }
        this.addLog(`SPLITTER SPLIT`, `Two smaller splitters emerged.`);
      }
      let n = e.type === `awakenedBoss`,
        r = e.type === `miniboss`,
        i =
          (n ? 20 : r ? 5 : 1) +
          t.fragmentBonus +
          (t.roomFragmentBonus || 0),
        dropAmount = i * (t.roomFragmentMultiplier || 1),
        drop =
          Math.floor(dropAmount) +
          (Math.random() < dropAmount % 1 ? 1 : 0),
        spiritDrop = n || r || Math.random() < 0.2;
      if (
        (drop > 0 &&
          t.entities.push({
          type: `fragment`,
          color: worldFragmentColor(this.profile.world),
          x: e.x,
          y: e.y,
          r: 9,
          value: drop,
          spin: 0,
          vx: 0,
          vy: 0,
          })),
        spiritDrop &&
          t.entities.push({
            type: `fragment`,
            spirit: !0,
            color: `#83f4df`,
            x: e.x,
            y: e.y,
            r: 7,
            spin: Math.random() * Math.PI * 2,
          }),
        (t.score += Math.round((n ? 2e3 : r ? 600 : 150) * t.scoreBoost)),
        (t.shake = n || r ? 0.35 : 0.06),
        this.burst(e.x, e.y, n ? `#c25a6b` : `#d9774d`, n || r ? 24 : 8),
        this.addLog(
          n ? `AWAKENED BOSS DOWN` : r ? `MINIBOSS DOWN` : `FOE DOWN`,
          `${drop > 0 ? `Drops ${drop} ${drop === 1 ? `fragment` : `fragments`}.` : `Drops no fragments.`}${spiritDrop ? ` A spirit dropped.` : ``}`,
        ),
        n &&
          ((this.profile.relics += 1),
          this.saveProfile(),
          this.addLog(`ELEMENT RELIC`, `+1 relic earned. Spend it on any stat for an unlocked element.`)),
        n &&
        t.bossElement &&
        this.awakeningLevel(a.find((element) => element.id === t.bossElement)) <
          elementAwakeningMaximum(
            a.find((element) => element.id === t.bossElement),
          )
      ) {
        let e = a.find((e) => e.id === t.bossElement),
          level = this.awakeningLevel(e) + 1,
          name =
            level === 1
              ? e.awakenedName || e.forms?.life?.name
              : e.nextAwakening.name;
        (this.profile.awakeningLevels[e.id] = level,
          !this.profile.awakened.includes(e.id) &&
            this.profile.awakened.push(e.id),
          this.saveProfile(),
          this.addLog(
            `ELEMENT AWAKENED`,
            e.forms
              ? `${e.name} awakening unlocked — choose life or death.`
              : `${name} moves are now for sale.`,
          ));
      }
    }
    rangedAttack() {
      let e = this.st;
      if (
        this.mode === null ||
        this.over ||
        this.upgradeOpen ||
        e.rangedTimer > 0 ||
        e.status.stun > 0
      )
        return;
      let equipped = this.element(),
        t = equipped?.combatId
          ? a.find((e) => e.id === equipped.combatId)
          : equipped,
        n = this.nearestEnemy(),
        r = e.player,
        i = n
          ? Math.atan2(n.y - r.y, n.x - r.x)
          : Math.atan2(this.aim.y - r.y, this.aim.x - r.x),
        color = equipped ? equipped.color : `#f2dfb2`,
        o = (
          n,
          speed,
          radius,
          damage,
          pierce = 0,
          options = {},
          allowTrickshot = !0,
        ) => {
          let shot = {
            x: r.x,
            y: r.y,
            vx: Math.cos(i + n) * speed * e.projectileSpeed,
            vy: Math.sin(i + n) * speed * e.projectileSpeed,
            r: radius,
            damage: damage * e.damageBoost * e.rangedBoost,
            color,
            elementId: t?.id || null,
            index: -1,
            awakened: !1,
            pierce,
            ...options,
          };
          this.addShot(shot);
          if (allowTrickshot && Math.random() < e.trickshot) {
            let angle = i + n + (Math.random() < 0.5 ? -0.08 : 0.08);
            this.addShot({
              ...shot,
              vx: Math.cos(angle) * speed * e.projectileSpeed,
              vy: Math.sin(angle) * speed * e.projectileSpeed,
            });
          }
        };
      if (!t) o(0, 440, 4, 20);
      else if (t.id === `fire`) o(0, 370, 8, 27);
      else if (t.id === `ice`) o(0, 310, 10, 24);
      else if (t.id === `nature`) o(0, 340, 7, 22, 1);
      else if (t.id === `water`)
        [-0.16, 0, 0.16].forEach((e) => o(e, 500, 4, 12, 1));
      else if (t.id === `light`)
        [-0.045, 0.045].forEach((e) => o(e, 760, 3, 14, 2));
      else if (t.id === `dark`) o(0, 260, 12, 31);
      else if (t.id === `poison`)
        [-0.2, 0, 0.2].forEach((e) => o(e, 430, 5, 13));
      else if (t.id === `electric`) o(0, 620, 6, 20);
      else if (t.id === `crystal`)
        [-0.32, -0.16, 0, 0.16, 0.32].forEach((e) => o(e, 560, 5, 11, 2));
      else if (t.id === `metal`) o(0, 530, 10, 33, 4);
      else if (t.id === `blood`) (o(0, 400, 7, 32), this.hurtPlayer(1));
      else if (t.id === `time`) o(0, 430, 7, 27, 1);
      else if (t.id === `math`) {
        let mathBurst = this.mathShotUntil > performance.now(),
          count = mathBurst ? (Math.random() < e.trickshot ? 24 : 6) : 3,
          angleStep = count > 6 ? 0.65 / (count - 1) : 0.13;
        for (let shot = 0; shot < count; shot++)
          o(
            (shot - (count - 1) / 2) * angleStep,
            500,
            5,
            16,
            0,
            {},
            !mathBurst,
          );
      } else if (t.id === `digital` && n) {
        for (let n of this.enemies()) {
          let a = (n.x - r.x) * Math.cos(i) + (n.y - r.y) * Math.sin(i),
            o = Math.abs((n.x - r.x) * Math.sin(i) - (n.y - r.y) * Math.cos(i));
          a > 0 &&
            o < n.r + 11 &&
            this.hitEnemy(n, 30 * e.damageBoost, t.id, -1, !1);
        }
        this.burst(n.x, n.y, color, 8);
      } else
        t.id === `wind`
          ? [-0.05, 0.05].forEach((e) =>
              o(e, 720, 4, 13, 1, { style: `bolt`, knockback: 10 }),
            )
          : t.id === `soul`
            ? o(0, 320, 9, 26, 1, { homing: !0 })
            : t.id === `space`
              ? o(0, 520, 7, 24, 2, { style: `ring` })
              : t.id === `creation`
                ? o(0, 430, 8, 23, 0, { style: `shard`, splash: 40 })
                : t.id === `archangel`
                  ? o(0, 560, 8, 26, 1, { style: `ring` })
                  : t.id === `telekinesis`
                    ? o(0, 470, 10, 30, 0, { splash: 46 })
                    : t.id === `rubber`
                      ? o(0, 520, 9, 26, 1, { style: `ring`, bounce: 2 })
                      : t.id === `gas`
                        ? o(0, 420, 8, 22, 1, { style: `shard`, splash: 26 })
                        : t.id === `silk`
                          ? o(0, 560, 5, 22, 2, { style: `bolt` })
                          : t.id === `mystic`
                            ? o(0, 430, 8, 26, 1, { homing: !0 })
                            : t.id === `duality` &&
                              o(0, 500, 7, 25, 1, { style: `bolt` });
      e.rangedTimer =
        (t?.id === `light`
          ? 0.16
          : t?.id === `dark` ||
              t?.id === `metal` ||
              t?.id === `soul` ||
              t?.id === `creation`
            ? 0.3
            : 0.24) *
        e.fireBoost /
        this.elementTraitMultiplier(`attackSpeed`);
    }
    meleeAt(e, t) {
      let n = this.st;
      if (
        this.mode === null ||
        this.over ||
        this.upgradeOpen ||
        n.meleeTimer > 0 ||
        n.status.stun > 0
      )
        return;
      let r = n.player,
        i = Math.atan2(t - r.y, e - r.x),
        a = this.element(),
        o = 0;
      for (let e of this.enemies()) {
        if (T(r, e) > n.meleeRange + e.r) continue;
        let t = Math.atan2(e.y - r.y, e.x - r.x),
          s = Math.atan2(Math.sin(t - i), Math.cos(t - i));
        Math.abs(s) > 1.15 ||
          (this.hitEnemy(
            e,
            34 * n.damageBoost * n.meleeBoost,
            a?.id || null,
            -1,
            !1,
          ),
          (e.hit = Math.max(e.hit, 0.18)),
          this.burst(e.x, e.y, a?.color || `#f2dfb2`, 6),
          (o += 1));
      }
      ((n.meleeTimer =
        (0.5 * n.attackSpeed * n.meleeSpeed) /
        this.elementTraitMultiplier(`attackSpeed`)),
        this.effect({
          kind: `arc`,
          x: r.x,
          y: r.y,
          angle: i,
          radius: n.meleeRange,
          color: a?.color || `#f2dfb2`,
          duration: 0.22,
        }),
        o && (n.shake = Math.max(n.shake, 0.06)));
    }
    dash() {
      let e = this.st;
      if (
        this.mode === null ||
        this.over ||
        this.upgradeOpen ||
        e.dashTimer > 0 ||
        e.status.stun > 0
      )
        return;
      e.dashTimer =
        e.dashCooldown / this.elementTraitMultiplier(`attackSpeed`);
      let t = this.moveDir(),
        n = { x: e.player.x, y: e.player.y };
      ((e.player.x = w(
        e.player.x + t.x * (70 + e.dashDistance),
        25,
        this.w - 25,
      )),
        (e.player.y = w(
          e.player.y + t.y * (70 + e.dashDistance),
          25,
          this.h - 25,
        )),
        this.effect({
          kind: `line`,
          fromX: n.x,
          fromY: n.y,
          x: e.player.x,
          y: e.player.y,
          color: `#cbc3b1`,
          duration: 0.28,
        }),
        e.phase > 0 && (e.invuln = Math.max(e.invuln, 0.2 * e.phase)),
        this.burst(
          e.player.x,
          e.player.y,
          this.element()?.color || `#7fd3c3`,
          10,
        ));
    }
    cast(e) {
      let t = this.st;
      if (!this.element()) {
        (this.addLog(`NO ELEMENT`, `Unlock an element with fragments first.`),
          this.emit());
        return;
      }
      this.mode === null ||
        this.over ||
        this.upgradeOpen ||
        t.abilityTimers[e] > 0 ||
        t.status.stun > 0 ||
        v(this, e);
    }
    chooseUpgrade(e) {
      let t = this.st,
        n = c.find((t) => t.id === e);
      if (!n || !t.upgradeChoices.includes(e)) return;
      let r = t.upgrades[e] || 0;
      if (r < 10) {
        ((t.upgrades[e] = r + 1),
          this.applyUpgrade(e),
          (this.profile.upgrades = { ...t.upgrades }),
          this.saveProfile(),
          (t.upgradeChoices = []),
          (this.upgradeOpen = !1),
          (t.gateOpen = !0),
          this.addLog(`UPGRADE`, `${n.name} LV ${r + 1}. Step into the gate.`),
          this.emit());
      }
    }
    applyUpgrade(e) {
      let t = this.st;
      switch (e) {
        case `vitality`:
          t.maxHealth += 15;
          t.health = Math.min(t.maxHealth, t.health + 15);
          break;
        case `power`:
          t.damageBoost *= 1.12;
          break;
        case `haste`:
          t.attackSpeed *= 0.95;
          t.fireBoost *= 0.95;
          t.abilitySpeed *= 0.95;
          break;
        case `fleet`:
          t.moveSpeed *= 1.1;
          break;
        case `reach`:
          t.meleeRange *= 1.15;
          break;
        case `quickstep`:
          t.dashCooldown *= 0.88;
          break;
        case `scavenger`:
          t.fragmentBonus += 1;
          break;
        case `fortune`:
          t.scoreBoost *= 1.15;
          break;
        case `bloodthirst`:
          t.lifesteal = 0.05 * t.upgrades[e];
          break;
        case `marksman`:
          t.rangedBoost *= 1.15;
          break;
        case `resonance`:
          t.abilitySpeed *= 0.92;
          break;
        case `magnet`:
          t.magnet += 26;
          break;
        case `guardian`:
          t.guardian = t.upgrades[e];
          break;
        case `phase`:
          t.phase = t.upgrades[e];
          break;
        case `ironhide`:
          t.armor = Math.min(0.5, t.armor + 0.06);
          break;
        case `renewal`:
          t.regeneration += 0.45;
          break;
        case `critical`:
          t.critical = Math.min(0.5, t.critical + 0.05);
          break;
        case `executioner`:
          t.executioner += 0.1;
          break;
        case `warhammer`:
          t.meleeBoost *= 1.15;
          break;
        case `spellweaver`:
          t.abilityBoost *= 1.12;
          break;
        case `blastcraft`:
          t.splashBonus += 10;
          break;
        case `trickshot`:
          t.trickshot = Math.min(0.6, t.trickshot + 0.1);
          break;
        case `longstride`:
          t.dashDistance += 10;
          break;
        case `evasion`:
          t.evasion = Math.min(0.3, t.evasion + 0.05);
          break;
        case `thorns`:
          t.thorns += 8;
          break;
        case `secondwind`:
          t.roomHeal += 5;
          break;
        case `adrenaline`:
          t.adrenaline += 0.1;
          break;
        case `sharpshooter`:
          t.rangedBoost *= 1.12;
          break;
        case `aftershock`:
          t.meleeSpeed *= 0.92;
          break;
        case `guardianangel`:
          t.guardian += 1.5;
          break;
        case `momentum`:
          t.momentum = t.upgrades[e];
          break;
      }
    }
    skipUpgrade() {
      ((this.upgradeOpen = !1),
        (this.st.upgradeChoices = []),
        (this.st.gateOpen = !0),
        this.addLog(`SYSTEM`, `Left it empty. The gate opens.`),
        this.emit());
    }
    resumeSavedDepth() {
      let e = this.mode;
      (this.resetState(),
        this.measure(),
        this.generateRoom(),
        (this.mode = e),
        this.addLog(`DESCENT RESUMED`, `Continuing from the saved depth.`),
        this.emit());
    }
    endRun() {
      this.over ||
        ((this.over = !0),
        this.addLog(
          `RUN ENDED`,
          `The dungeon takes you in room ${this.st.room}.`,
        ),
        this.emit());
    }
    generateRoom() {
      let e = this.st,
        { w: t, h: n } = this;
      let depthField =
        this.profile.world === 6
          ? `world6Depth`
          : this.profile.world === 5
          ? `world5Depth`
          : this.profile.world === 4
          ? `world4Depth`
          : this.profile.world === 3
            ? `world3Depth`
          : this.profile.world === 2
            ? `world2Depth`
            : `world1Depth`;
      if (
        this.profile[depthField] !== e.room ||
        (this.profile.world === 1 && e.room > this.profile.bestDepth)
      ) {
        this.profile[depthField] = e.room;
        if (this.profile.world === 1)
          this.profile.bestDepth = Math.max(this.profile.bestDepth, e.room);
        this.saveProfile();
      }
      ((this.mathPrisonScale = 1),
        (this.mathPrisonTargetId = null),
        (this.mathPrisonTurn = 0),
        (e.player = { x: t / 2, y: n / 2, r: 14 }),
        (e.entities = []),
        (e.shots = []),
        (e.enemyShots = []),
        (e.particles = []),
        (e.effects = []),
        (e.walls = []),
        (e.blades = []),
        (e.pools = []),
        (e.mines = []),
        (e.delayed = []),
        (e.roomCleared = !1),
        (e.gateOpen = !1),
        (e.upgradeChoices = []),
        e.guardian > 0 && (e.shield = Math.max(e.shield, 2.5 + e.guardian)),
        (e.combo = 0),
        (e.comboTimer = 0),
        (this.history = [{ x: t / 2, y: n / 2, t: e.time }]));
      let r = e.room % 10 == 0,
        i = !r && e.room % 5 == 0,
        eventRoll = !r && !i && e.room > 1 ? Math.random() : 1;
      e.roomEvent =
        eventRoll < 0.1
          ? `survival`
          : eventRoll < 0.22
            ? `rift`
            : eventRoll < 0.34
              ? `sanctuary`
              : eventRoll < 0.34 + ROOM_MODIFIER_CHANCE
                ? ROOM_MODIFIERS[
                    Math.floor(
                      ((eventRoll - 0.34) / ROOM_MODIFIER_CHANCE) *
                        ROOM_MODIFIERS.length,
                    )
                  ].id
                : null;
      let roomModifier = ROOM_MODIFIERS.find(
        (modifier) => modifier.id === e.roomEvent,
      );
      e.objectiveTimer = e.roomEvent === `survival` ? 24 : 0;
      e.objectiveWaveTimer = 6;
      e.objectiveWaves = 0;
      e.enemySpeedMultiplier =
        (e.roomEvent === `rift` ? 1.22 : 1) *
        (roomModifier?.enemySpeed || 1);
      e.enemyHealthMultiplier = roomModifier?.enemyHealth || 1;
      e.enemyDamageMultiplier = roomModifier?.enemyDamage || 1;
      e.enemySizeMultiplier = roomModifier?.enemySize || 1;
      e.roomIncomingDamageMultiplier = roomModifier?.incomingDamage || 1;
      e.roomFragmentMultiplier = roomModifier?.fragmentYield || 1;
      e.roomHealingMultiplier = roomModifier?.healing || 1;
      e.roomRegenerationMultiplier = roomModifier?.regeneration ?? 1;
      e.roomDamagePerSecond = roomModifier?.damagePerSecond || 0;
      e.roomExtraEnemies = roomModifier?.extraEnemies || 0;
      e.roomMagnetMultiplier = roomModifier?.magnet || 1;
      e.roomInvulnerabilityMultiplier = roomModifier?.invulnerability || 1;
      e.roomFragmentBonus =
        e.roomEvent === `rift` || e.roomEvent === `survival` ? 1 : 0;
      e.roomHeal > 0 && this.heal(e.roomHeal);
      e.roomEvent === `sanctuary` &&
        this.heal(Math.ceil(e.maxHealth * 0.2));
      let elementWorld = this.profile.world,
        c = a.filter(
          (element) =>
            (element.world || 1) === elementWorld &&
            elementAwakeningMaximum(element) > 0,
        ),
        s = c.filter(
          (element) =>
            this.awakeningLevel(element) < elementAwakeningMaximum(element),
        );
      e.bossElement = r
        ? (s.length ? s : c)[Math.floor(Math.random() * (s.length || c.length))]
            ?.id || null
        : null;
      e.bossVariant = r
        ? [`ravager`, `warden`, `tempest`][Math.floor(Math.random() * 3)]
        : null;
      e.minibossVariant = i
        ? [`joltbolt`, `unmovableObject`, `strongestBlade`][
            Math.floor(Math.random() * 3)
          ]
        : null;
      let l = 3 + Math.min(5, e.room + 1) + e.roomExtraEnemies;
      let enemyVariants = [
        `stalker`,
        `skirmisher`,
        `brute`,
        `splitter`,
        `summoner`,
        `longReach`,
      ];
      for (let t = 0; t < l; t++)
        e.entities.push(
          this.makeEnemy(`enemy`, enemyVariants[(t + e.room) % enemyVariants.length]),
        );
      (r
        ? e.entities.push(this.makeEnemy(`awakenedBoss`, e.bossVariant))
        : i && e.entities.push(this.makeEnemy(`miniboss`, e.minibossVariant)),
        (this.decor = Array.from({ length: 9 }, () => ({
          x: 45 + Math.random() * Math.max(1, t - 90),
          y: 45 + Math.random() * Math.max(1, n - 90),
          r: 8 + Math.random() * 18,
          phase: Math.random() * Math.PI * 2,
        }))));
      let u = a.find((t) => t.id === e.bossElement);
      this.addLog(
        `ROOM ${String(e.room).padStart(2, `0`)}`,
        r
          ? `A ${ROOM_ENEMY_ARCHETYPES[e.bossVariant].title.toLowerCase()} awakened ${u ? this.elementName(u) : `element`} boss guards this depth.`
          : i
            ? `The ${ROOM_ENEMY_ARCHETYPES[e.minibossVariant].title.toLowerCase()} blocks the way.`
            : roomModifier?.description ||
              (e.roomEvent === `survival`
                ? `Survive for 24 seconds as enemy waves arrive.`
                : e.roomEvent === `rift`
                  ? `A rift surge speeds up enemies and increases their fragment drops.`
                  : e.roomEvent === `sanctuary`
                    ? `A recovery shrine restores some health.`
                    : `${o[(e.room - 1) % o.length]}.`),
      );
      r && (e.shake = 0.35);
      if (e.room >= 10 && !this.profile.colorwayUnlocked) {
        ((this.profile.colorwayUnlocked = !0),
          this.saveProfile(),
          this.addLog(
            `COLORWAYS UNLOCKED`,
            `Depth 10 reached — pick a colorway in the panel.`,
          ));
      }
    }
    makeEnemy(e, variant = null) {
      let { w: t, h: n } = this,
        r = Math.floor(Math.random() * 4),
        i =
          r === 0
            ? 30
            : r === 1
              ? t - 30
              : 50 + Math.random() * Math.max(1, t - 100),
        a =
          r === 2
            ? 30
            : r === 3
              ? n - 30
              : 50 + Math.random() * Math.max(1, n - 100),
        o = 1 + Math.floor((this.st.room - 1) / 15) * 0.25,
        variantName =
          variant ||
          (e === `enemy`
            ? [`stalker`, `skirmisher`, `brute`][Math.floor(Math.random() * 3)]
            : [`ravager`, `warden`, `tempest`][Math.floor(Math.random() * 3)]),
        archetype = ROOM_ENEMY_ARCHETYPES[variantName],
        s =
          archetype.stats
            ? 100 + (archetype.stats.hp - 3) * 10
            : e === `awakenedBoss`
            ? 1500 + this.st.room * 15
            : e === `miniboss`
              ? 360 + this.st.room * 10
              : Math.ceil((35 + this.st.room * 5) * 1.15),
        c = Math.ceil(
          s *
            o *
            (archetype.stats ? 1 : archetype.health) *
            (this.st.enemyHealthMultiplier || 1),
        );
      return {
        id: E++,
        type: e,
        variant: variantName,
        x: i,
        y: a,
        r:
          (e === `awakenedBoss`
            ? 37
            : e === `miniboss`
              ? 27
              : 11 + Math.random() * 4) *
          archetype.size *
          (this.st.enemySizeMultiplier || 1),
        hp: c,
        maxHp: c,
        speed:
          (e === `awakenedBoss`
            ? 34
            : e === `miniboss`
              ? 27
              : (38 + Math.random() * 20) * 1.15) *
          archetype.speed *
          (this.st.enemySpeedMultiplier || 1),
        stats: archetype.stats || null,
        elementId:
          e === `awakenedBoss`
            ? this.st.bossElement
            : this.profile.world === 2
              ? `water`
              : this.profile.world === 3
                ? `hellfire`
                : this.profile.world === 4
                  ? `aether`
                  : this.profile.world === 5
                    ? `sanguine`
                : this.profile.world === 6
                  ? `carbon`
                : null,
        hit: 0,
        fireTimer:
          e === `enemy` && variantName !== `longReach`
            ? 0
            : (1.2 +
                Math.random() *
                  (archetype.stats ? 1 : archetype.fireRate || 1)) /
              roomEnemyStatMultiplier(archetype, `attackSpeed`),
        summonTimer: variantName === `summoner` ? 4 : 0,
        summonCount: 0,
        splitChild: !1,
        burn: 0,
        poison: 0,
        slow: 0,
        root: 0,
        mark: 0,
        stun: 0,
        glitch: 0,
        pause: 0,
        dead: !1,
      };
    }
    bossShoot(e, t) {
      let n = a.find((t) => t.id === e.elementId),
        r = n?.color || `#c25a6b`,
        i = (i, a, o, s, c = {}) => {
          this.st.enemyShots.push({
            x: e.x,
            y: e.y,
            vx: Math.cos(t + i) * a,
            vy: Math.sin(t + i) * a,
            r: o,
            damage:
              s *
              (ROOM_ENEMY_ARCHETYPES[e.variant]?.stats
                ? 1
                : ROOM_ENEMY_ARCHETYPES[e.variant]?.damageMultiplier || 1) *
              roomEnemyStatMultiplier(e, `attack`) *
              (this.st.enemyDamageMultiplier || 1),
            color: r,
            elementId: n?.id || null,
            life: 4,
            ...c,
          });
        };
      if (e.variant === `joltbolt`)
        [-0.12, 0, 0.12].forEach((e) =>
          i(e, 340, 6, 10, { stun: 0.2 }),
        );
      else if (e.variant === `longReach`)
        i(0, 360, 7, 12, { pierce: !0 });
      else if (e.variant === `unmovableObject`)
        i(0, 95, 16, 20, { splash: 8, knockback: 35 });
      else if (e.variant === `strongestBlade`)
        [-0.08, 0, 0.08].forEach((e) =>
          i(e, 320, 9, 22, { pierce: !0 }),
        );
      else if (e.variant === `tempest`)
        [-0.36, -0.18, 0, 0.18, 0.36].forEach((e) =>
          i(e, 180, 7, 10, { pierce: !0 }),
        );
      else if (e.variant === `warden`)
        i(0, 125, 13, 16, { homing: !0 });
      else if (!n) i(0, 155, 7, 12);
      else if (n.id === `fire`)
        [-0.22, 0, 0.22].forEach((e) => i(e, 185, 9, 14, { splash: 7 }));
      else if (n.id === `ice`)
        [-0.48, -0.24, 0, 0.24, 0.48].forEach((e) =>
          i(e, 175, 6, 9, { slow: 1.4 }),
        );
      else if (n.id === `nature`)
        [-0.3, 0, 0.3].forEach((e) => i(e, 240, 5, 11, { root: 0.7 }));
      else if (n.id === `water`)
        [-0.62, -0.31, 0, 0.31, 0.62].forEach((e) =>
          i(e, 155, 8, 8, { knockback: 44 }),
        );
      else if (n.id === `light`) i(0, 420, 5, 18, { pierce: !0 });
      else if (n.id === `dark`) i(0, 115, 12, 22, { homing: !0 });
      else if (n.id === `poison`)
        [-0.24, 0, 0.24].forEach((e) => i(e, 165, 7, 8, { poison: 2 }));
      else if (n.id === `electric`)
        (i(-0.06, 350, 5, 12, { stun: 0.35 }),
          i(0.06, 350, 5, 12, { stun: 0.35 }));
      else if (n.id === `crystal`)
        for (let e = 0; e < 8; e++)
          i((Math.PI / 4) * e - t, 195, 6, 9, { pierce: !0 });
      else if (n.id === `metal`)
        (i(-0.08, 290, 8, 16, { pierce: !0 }),
          i(0.08, 290, 8, 16, { pierce: !0 }));
      else if (n.id === `wind`)
        [-0.42, -0.21, 0, 0.21, 0.42].forEach((e) =>
          i(e, 240, 6, 8, { knockback: 34 }),
        );
      else if (n.id === `soul`)
        (i(-0.2, 145, 11, 12, { homing: !0 }),
          i(0.2, 145, 11, 12, { homing: !0 }));
      else if (n.id === `space`)
        for (let e = 0; e < 8; e++)
          i((Math.PI / 4) * e, 205, 6, 10, { pierce: !0 });
      else
        n.id === `creation`
          ? i(0, 165, 15, 16, { splash: 10 })
          : n.id === `archangel`
            ? ([-0.3, 0, 0.3].forEach((e) => i(e, 195, 8, 12)),
              i(0, 265, 12, 16, { pierce: !0 }))
            : n.id === `silk`
              ? [-0.25, 0, 0.25].forEach((e) => i(e, 185, 6, 9, { root: 0.6 }))
              : n.id === `mystic`
                ? (i(-0.15, 165, 10, 13), i(0.15, 165, 10, 13, { homing: !0 }))
                : n.id === `duality` &&
                  [-0.2, 0.2].forEach((e) => i(e, 190, 8, 12, { pierce: !0 }));
      e.fireTimer =
        (e.type === `awakenedBoss` ? 1.2 : 1.4) *
        (ROOM_ENEMY_ARCHETYPES[e.variant]?.stats
          ? 1
          : ROOM_ENEMY_ARCHETYPES[e.variant]?.fireRate || 1) /
        roomEnemyStatMultiplier(e, `attackSpeed`);
    }
    update(e) {
      let t = this.st;
      for (let n of t.effects) n.life -= e;
      t.effects = t.effects.filter((e) => e.life > 0);
      for (let n of t.particles)
        ((n.x += n.vx * e), (n.y += n.vy * e), (n.life -= e));
      if (
        ((t.particles = t.particles.filter((e) => e.life > 0)),
        (t.shake = Math.max(0, t.shake - e)),
        this.mode === null || this.over || this.upgradeOpen)
      )
        return;
      let { w: n, h: r } = this,
        i = t.player;
      t.time += e;
      if (t.roomEvent === `survival` && !t.roomCleared) {
        t.objectiveTimer = Math.max(0, t.objectiveTimer - e);
        t.objectiveWaveTimer -= e;
        if (
          t.objectiveTimer > 0 &&
          t.objectiveWaveTimer <= 0 &&
          t.objectiveWaves < 3
        ) {
          let variant = [`skirmisher`, `brute`, `skirmisher`][t.objectiveWaves];
          for (let waveEnemy = 0; waveEnemy < 2; waveEnemy++)
            t.entities.push(this.makeEnemy(`enemy`, variant));
          t.objectiveWaves += 1;
          t.objectiveWaveTimer = 6;
          this.addLog(`SURVIVAL WAVE`, `Wave ${t.objectiveWaves} has arrived.`);
        }
        if (t.objectiveTimer === 0)
          for (let enemy of t.entities)
            if (enemy.type !== `fragment`) enemy.dead = !0;
      }
      for (let n of Object.keys(t.status))
        t.status[n] = Math.max(0, t.status[n] - e);
      t.regeneration > 0 &&
        this.heal(
          t.regeneration * (t.roomRegenerationMultiplier ?? 1) * e,
        );
      (t.roomDamagePerSecond > 0 &&
        this.hurtPlayer(t.roomDamagePerSecond * e, !0),
        t.status.poison > 0 && this.hurtPlayer(7 * e, !0),
        (t.invuln = Math.max(0, t.invuln - e)),
        (t.rage = Math.max(0, t.rage - e)),
        (t.mathImaginaryTime = Math.max(0, t.mathImaginaryTime - e)),
        (t.mathFactorialTime = Math.max(0, t.mathFactorialTime - e)));
      let a = [];
      for (let n of t.delayed) ((n.t -= e), n.t <= 0 && a.push(n));
      t.delayed = t.delayed.filter((e) => e.t > 0);
      for (let e of a) e.fn();
      ((t.rangedTimer = Math.max(0, t.rangedTimer - e)),
        (t.meleeTimer = Math.max(0, t.meleeTimer - e)),
        (t.dashTimer = Math.max(0, t.dashTimer - e)),
        (t.bonusMoveTimer = Math.max(0, t.bonusMoveTimer - e)),
        (t.abilityTimers = t.abilityTimers.map((t) => Math.max(0, t - e))),
        (t.shield = Math.max(0, t.shield - e)),
        (t.reflect = Math.max(0, t.reflect - e)),
        (t.comboTimer = Math.max(0, t.comboTimer - e)),
        t.comboTimer === 0 && (t.combo = 0));
      let o = 0,
        s = 0;
      if (
        ((this.keys.has(`w`) || this.keys.has(`arrowup`)) && --s,
        (this.keys.has(`s`) || this.keys.has(`arrowdown`)) && (s += 1),
        (this.keys.has(`a`) || this.keys.has(`arrowleft`)) && --o,
        (this.keys.has(`d`) || this.keys.has(`arrowright`)) && (o += 1),
        (o += this.joystick.x),
        (s += this.joystick.y),
        t.status.stun > 0 || t.status.root > 0
          ? ((o = 0), (s = 0))
          : t.status.glitch > 0 && ((o *= -1), (s *= -1)),
        o || s)
      ) {
        let n = Math.hypot(o, s),
          r =
            t.moveSpeed *
          (1 + t.spirits * 0.25) *
            this.elementTraitMultiplier(`moveSpeed`) *
            (t.status.slow > 0 ? 0.5 : 1);
        ((i.x += (o / n) * r * e), (i.y += (s / n) * r * e));
      }
      for (
        i.x = w(i.x, 25, n - 25),
          i.y = w(i.y, 25, r - 25),
          (!this.history.length ||
            t.time - this.history[this.history.length - 1].t > 0.08) &&
            this.history.push({ x: i.x, y: i.y, t: t.time });
        this.history.length > 1 && this.history[0].t < t.time - 4;

      )
        this.history.shift();
      for (let n of t.walls) n.life -= e;
      t.walls = t.walls.filter((e) => e.life > 0);
      for (let n of t.blades)
        if (
          ((n.life -= e),
          (n.angle += e * 3.4),
          (n.x = i.x + Math.cos(n.angle) * n.orbit),
          (n.y = i.y + Math.sin(n.angle) * n.orbit),
          (n.cool = Math.max(0, n.cool - e)),
          n.cool === 0)
        ) {
          let e = this.enemies().find(
            (e) => Math.hypot(e.x - n.x, e.y - n.y) < 22 + e.r,
          );
          e &&
            (this.hitEnemy(e, n.damage, n.elementId, 1, n.awakened),
            (n.cool = 0.35));
        }
      t.blades = t.blades.filter((e) => e.life > 0);
      for (let a of t.entities) {
        if (a.damageNumbers) {
          for (let counter of a.damageNumbers) counter.life -= e;
          a.damageNumbers = a.damageNumbers.filter(
            (counter) => counter.life > 0,
          );
        }
        if (a.type === `fragment`) {
          if (a.spirit) {
            a.spin += e * 2;
            let capacity = 4 + (t.upgrades.spiritSnagger || 0);
            if (
              t.spirits < capacity &&
              T(i, a) < i.r + a.r + t.magnet * (t.roomMagnetMultiplier || 1)
            ) {
              t.spirits += 1;
              a.dead = !0;
              this.burst(a.x, a.y, a.color, 12);
              this.addLog(
                `SPIRIT GATHERED`,
                `${t.spirits}/${capacity} spirits · +25% speed each.`,
              );
            }
            continue;
          }
          ((a.spin += e * 3),
            T(i, a) <
              i.r + a.r + t.magnet * (t.roomMagnetMultiplier || 1) &&
              (this.profile.world === 6
                ? (this.profile.atomicFragments += a.value)
                : this.profile.world === 5
                ? (this.profile.bloodFragments += a.value)
                : this.profile.world === 4
                ? (this.profile.celestialFragments += a.value)
                : this.profile.world === 3
                  ? (this.profile.infernalFragments += a.value)
                : this.profile.world === 2
                  ? (this.profile.aquaticFragments += a.value)
                  : (this.profile.fragments += a.value),
              this.saveProfile(),
              this.burst(
                a.x,
                a.y,
                worldFragmentColor(this.profile.world),
                10,
              ),
              this.addLog(
                `FRAGMENT`,
                `+${a.value} · ${this.fragments()} held.`,
              ),
              (a.dead = !0)));
          continue;
        }
        if (
          ((a.burn = Math.max(0, a.burn - e)),
          (a.poison = Math.max(0, a.poison - e)),
          (a.slow = Math.max(0, a.slow - e)),
          (a.root = Math.max(0, a.root - e)),
          (a.mark = Math.max(0, a.mark - e)),
          (a.stun = Math.max(0, a.stun - e)),
          (a.glitch = Math.max(0, a.glitch - e)),
          (a.pause = Math.max(0, a.pause - e)),
          a.burn > 0 && this.damageEnemy(a, (a.type === `enemy` ? 9 : 14) * e),
          a.poison > 0 &&
            this.damageEnemy(a, (a.type === `enemy` ? 12 : 17) * e),
          a.dead || a.pause > 0)
        )
          continue;
        if (a.variant === `summoner`) {
          a.summonTimer -= e;
          if (a.summonTimer <= 0) {
            let activeEnemyCount = t.entities.filter(
              (entity) => entity.type !== `fragment` && !entity.dead,
            ).length;
            if (a.summonCount < 3 && activeEnemyCount < 14) {
              let minion = this.makeEnemy(`enemy`, `skirmisher`);
              minion.x = w(a.x + (Math.random() - 0.5) * 60, 20, n - 20);
              minion.y = w(a.y + (Math.random() - 0.5) * 60, 20, r - 20);
              a.summonCount += 1;
              t.entities.push(minion);
            }
            a.summonTimer = 4;
          }
        }
        let o = Math.atan2(i.y - a.y, i.x - a.x),
          distanceToPlayer = T(i, a),
          movementAngle =
            a.variant === `longReach` && distanceToPlayer < 250
              ? o + Math.PI
              : o,
          s = o + Math.sin(performance.now() / 45 + a.x) * 1.1,
          c =
            a.speed *
            roomEnemyStatMultiplier(a, `moveSpeed`) *
            (a.slow > 0 ? 0.45 : 1) *
            (a.root > 0 ? 0.12 : 1) *
            (a.stun > 0 ? 0.05 : 1) *
            (a.glitch > 0 ? 0.65 : 1);
        ((a.x += Math.cos(a.glitch > 0 ? s : movementAngle) * c * e),
          (a.y += Math.sin(a.glitch > 0 ? s : movementAngle) * c * e),
          (a.x = w(a.x, 20, n - 20)),
          (a.y = w(a.y, 20, r - 20)),
          (a.hit = Math.max(0, a.hit - e)),
          (a.type !== `enemy` || a.variant === `longReach`) &&
            ((a.fireTimer -=
              e * (a.slow > 0 ? 0.5 : 1) * (a.stun > 0 ? 0 : 1)),
            a.fireTimer <= 0 &&
              this.bossShoot(a, Math.atan2(i.y - a.y, i.x - a.x))),
          T(i, a) < i.r + a.r &&
            a.hit === 0 &&
            (this.hurtPlayer(
              (a.type === `awakenedBoss`
                ? 18
                : a.type === `miniboss`
                  ? (ROOM_ENEMY_ARCHETYPES[a.variant]?.contactDamage || 14) *
                    roomEnemyStatMultiplier(a, `attack`)
                  : a.variant === `brute`
                    ? 12
                    : a.variant === `skirmisher`
                      ? 7
                      : 8) * (t.enemyDamageMultiplier || 1),
            ),
            (t.combo = 0),
            (t.comboTimer = 0),
            (a.hit = 0.7),
            (t.shake = Math.max(t.shake, 0.18)),
            this.burst(i.x, i.y, `#c25a6b`, 6)));
      }
      for (let n of t.pools) {
        n.life -= e;
        for (let r of t.entities)
          r.type === `fragment` ||
            r.dead ||
            Math.hypot(r.x - n.x, r.y - n.y) > n.r + r.r ||
            (this.damageEnemy(r, n.dps * e),
            n.slow && (r.slow = Math.max(r.slow, n.slow)),
            n.poison && (r.poison = Math.max(r.poison, n.poison)),
            n.burn && (r.burn = Math.max(r.burn, 0.6)),
            n.glitch && (r.glitch = Math.max(r.glitch, n.glitch)),
            r.hp <= 0 && this.defeatEnemy(r));
      }
      t.pools = t.pools.filter((e) => e.life > 0);
      for (let n of t.mines)
        if (((n.fuse -= e), !(n.fuse > 0))) {
          n.dead = !0;
          for (let e of this.enemies())
            Math.hypot(e.x - n.x, e.y - n.y) > n.blast + e.r ||
              (this.hitEnemy(e, n.damage, n.elementId, n.index, n.awakened),
              n.root && (e.root = Math.max(e.root, n.root)),
              n.poison && (e.poison = Math.max(e.poison, n.poison)),
              n.stun && (e.stun = Math.max(e.stun, n.stun)));
          (this.effect({
            kind: `area`,
            x: n.x,
            y: n.y,
            radius: n.blast,
            color: n.color,
            duration: 0.45,
          }),
            this.burst(n.x, n.y, n.color, 14));
        }
      t.mines = t.mines.filter((e) => !e.dead);
      for (let n of t.shots) {
        if (n.dead) continue;
        if (n.factorial && n.factorialTime > 0) {
          let activeTime = Math.min(e, n.factorialTime);
          n.factorialTime -= activeTime;
          n.factorialAge = Math.min(10, n.factorialAge + activeTime);
          n.damage = n.factorialBaseDamage * (1 + n.factorialAge * 0.3);
          n.accel = Math.max(n.factorialBaseAccel, 150);
        } else if (n.factorial && n.accel !== n.factorialBaseAccel) {
          n.accel = n.factorialBaseAccel;
        }
        let r = Math.hypot(n.vx, n.vy),
          a = n.returnToPlayer && n.life < 2.2;
        if (n.homing || a) {
          let o = a
            ? i
            : t.entities
                .filter(
                  (e) =>
                    e.type !== `fragment` && !e.dead && !n.hits.includes(e.id),
                )
                .sort(
                  (e, t) =>
                    Math.hypot(e.x - n.x, e.y - n.y) -
                    Math.hypot(t.x - n.x, t.y - n.y),
                )[0];
          if (o) {
            let t = Math.atan2(o.y - n.y, o.x - n.x),
              i = Math.min(1, e * (a ? 5 : 6));
            ((n.vx += (Math.cos(t) * r - n.vx) * i),
              (n.vy += (Math.sin(t) * r - n.vy) * i));
          }
        }
        if (n.curve) {
          let t = n.curve * e,
            r = Math.cos(t),
            i = Math.sin(t),
            a = n.vx * r - n.vy * i;
          ((n.vy = n.vx * i + n.vy * r), (n.vx = a));
        }
        if (n.accel) {
          let t = Math.hypot(n.vx, n.vy) || 1,
            r = Math.max(60, t + n.accel * e);
          ((n.vx = (n.vx / t) * r), (n.vy = (n.vy / t) * r));
        }
        if (((n.x += n.vx * e), (n.y += n.vy * e), (n.life -= e), n.pull))
          for (let r of t.entities) {
            if (r.type === `fragment` || r.dead) continue;
            let t = Math.hypot(r.x - n.x, r.y - n.y);
            if (t > n.pull || t < 2) continue;
            let i = 220 * e * (1 - t / n.pull);
            ((r.x += ((n.x - r.x) / t) * i), (r.y += ((n.y - r.y) / t) * i));
          }
        for (let e of t.entities)
          if (
            !(e.type === `fragment` || e.dead) &&
            !n.hits.includes(e.id) &&
            !(Math.hypot(e.x - n.x, e.y - n.y) > e.r + n.r)
          ) {
            if (
              (this.hitEnemy(e, n.damage, n.elementId, n.index, n.awakened),
              n.knockback)
            ) {
              let t = Math.atan2(n.vy, n.vx);
              ((e.x += Math.cos(t) * n.knockback),
                (e.y += Math.sin(t) * n.knockback));
            }
            if (
              (this.burst(n.x, n.y, n.color, 3),
              n.hits.push(e.id),
              n.freeze &&
                ((e.root = Math.max(e.root, n.freeze)),
                (e.slow = Math.max(e.slow, n.freeze * 1.6))),
              n.stun && (e.stun = Math.max(e.stun, n.stun)),
              n.splash && this.explodeShot(n),
              n.split && this.shatterShot(n),
              n.bounce > 0 || (n.factorialTime > 0 && n.factorialBounces > 0))
            ) {
              let e = t.entities
                .filter(
                  (e) =>
                    e.type !== `fragment` && !e.dead && !n.hits.includes(e.id),
                )
                .sort(
                  (e, t) =>
                    Math.hypot(e.x - n.x, e.y - n.y) -
                    Math.hypot(t.x - n.x, t.y - n.y),
                )[0];
              if (e) {
                n.bounce > 0 ? --n.bounce : --n.factorialBounces;
                let t = Math.atan2(e.y - n.y, e.x - n.x);
                ((n.vx = Math.cos(t) * Math.max(r, 300)),
                  (n.vy = Math.sin(t) * Math.max(r, 300)),
                  (n.life = Math.max(n.life, 1.2)));
                continue;
              }
            }
            if (n.pierce > 0) --n.pierce;
            else {
              n.dead = !0;
              break;
            }
          }
      }
      for (let a of t.enemyShots)
        if (!a.dead) {
          if (a.homing) {
            let t = Math.hypot(a.vx, a.vy),
              n = Math.atan2(i.y - a.y, i.x - a.x);
            ((a.vx += (Math.cos(n) * t - a.vx) * e * 1.4),
              (a.vy += (Math.sin(n) * t - a.vy) * e * 1.4));
          }
          if (
            ((a.x += a.vx * e),
            (a.y += a.vy * e),
            (a.life -= e),
            t.walls.some((e) => Math.hypot(a.x - e.x, a.y - e.y) < e.r + a.r))
          ) {
            ((a.dead = !0), this.burst(a.x, a.y, `#80c9e8`, 5));
            continue;
          }
          if (!a.hitPlayer && T(i, a) < i.r + a.r) {
            if (
              ((a.hitPlayer = !0), a.pierce || (a.dead = !0), t.reflect > 0)
            ) {
              let e = this.nearestEnemy();
              if (e) {
                let n = Math.atan2(e.y - a.y, e.x - a.x);
                this.addShot({
                  x: a.x,
                  y: a.y,
                  vx: Math.cos(n) * 500,
                  vy: Math.sin(n) * 500,
                  r: 7,
                  damage: 36 * t.damageBoost,
                  color: `#61c9a2`,
                  elementId: `crystal`,
                  index: 2,
                  awakened: !1,
                  pierce: 1,
                });
              }
              this.burst(i.x, i.y, `#61c9a2`, 8);
            } else {
              if (
                (this.hurtPlayer(a.damage || 12),
                a.splash && this.hurtPlayer(a.splash),
                a.slow && (t.status.slow = Math.max(t.status.slow, a.slow)),
                a.root && (t.status.root = Math.max(t.status.root, a.root)),
                a.stun && (t.status.stun = Math.max(t.status.stun, a.stun)),
                a.poison &&
                  (t.status.poison = Math.max(t.status.poison, a.poison)),
                a.knockback)
              ) {
                let e = Math.atan2(a.vy, a.vx);
                ((i.x = w(i.x + Math.cos(e) * a.knockback, 25, n - 25)),
                  (i.y = w(i.y + Math.sin(e) * a.knockback, 25, r - 25)));
              }
              ((a.elementId === `digital` || a.elementId === `time`) &&
                (t.status.slow = Math.max(t.status.slow, 1.2)),
                (t.combo = 0),
                (t.comboTimer = 0),
                (t.shake = Math.max(t.shake, 0.18)),
                this.burst(i.x, i.y, `#c25a6b`, 6));
            }
          }
        }
      if (
        ((t.shots = t.shots.filter(
          (e) =>
            !e.dead &&
            e.life > 0 &&
            e.x > -30 &&
            e.x < n + 30 &&
            e.y > -30 &&
            e.y < r + 30,
        )),
        (t.enemyShots = t.enemyShots.filter(
          (e) =>
            !e.dead &&
            e.life > 0 &&
            e.x > -30 &&
            e.x < n + 30 &&
            e.y > -30 &&
            e.y < r + 30,
        )),
        (t.entities = t.entities.filter((e) => !e.dead)),
        !t.roomCleared &&
        (t.roomEvent === `survival`
          ? t.objectiveTimer <= 0
          : !t.entities.some((e) => e.type !== `fragment`)))
      ) {
        ((t.roomCleared = !0), (t.score += 500));
        for (let e of t.entities)
          e.type !== `fragment` ||
            e.spirit ||
            e.dead ||
            (this.profile.world === 6
              ? (this.profile.atomicFragments += e.value)
              : this.profile.world === 5
              ? (this.profile.bloodFragments += e.value)
              : this.profile.world === 4
              ? (this.profile.celestialFragments += e.value)
              : this.profile.world === 3
                ? (this.profile.infernalFragments += e.value)
              : this.profile.world === 2
                ? (this.profile.aquaticFragments += e.value)
                : (this.profile.fragments += e.value),
              (e.dead = !0));
        ((t.upgradeChoices = pickUpgradeChoices(t.upgrades)),
          this.saveProfile(),
          (this.upgradeOpen = !0),
          this.addLog(`ROOM CLEAR`, `Claim an upgrade before the gate opens.`),
          this.emit());
      }
      (t.gateOpen &&
        T(i, { x: n / 2, y: 25 }) < 34 &&
        ((t.room += 1), this.generateRoom(), this.emit()),
        (this.emitTimer += e),
        this.emitTimer > 0.12 && ((this.emitTimer = 0), this.emit()));
    }
    addLog(e, t) {
      this.log = [{ label: e, message: t }, ...this.log].slice(0, 4);
    }
    emit() {
      this.onSnapshot?.(this.snapshot());
    }
    snapshot() {
      let e = this.st,
        t = this.element(),
        n = e.room,
        roomModifier = ROOM_MODIFIERS.find(
          (modifier) => modifier.id === e.roomEvent,
        );
      return {
        room: n,
        roomName:
          roomModifier?.title ||
          (e.roomEvent === `survival`
            ? `SURVIVAL TRIAL`
            : e.roomEvent === `rift`
              ? `RIFT SURGE`
              : e.roomEvent === `sanctuary`
                ? `RECOVERY SHRINE`
                : n % 10 == 0
                  ? `${ROOM_ENEMY_ARCHETYPES[e.bossVariant]?.title || `AWAKENED`} BOSS`
                  : n % 5 == 0
                    ? `${ROOM_ENEMY_ARCHETYPES[e.minibossVariant]?.title || `MINIBOSS`}`
                    : `NO MODIFIER`),
        roomStatus:
          n % 10 == 0
            ? `AWAKENED BOSS`
            : n % 5 == 0
              ? `MINIBOSS`
              : e.roomCleared
                ? `ROOM CLEARED`
                : e.roomEvent === `survival`
                  ? `SURVIVE · ${Math.ceil(e.objectiveTimer)}S`
                  : e.roomEvent === `rift`
                    ? `RIFT SURGE · CLEAR`
                    : e.roomEvent === `sanctuary`
                      ? `RECOVERY SHRINE · CLEAR`
                      : roomModifier
                        ? `${roomModifier.status} · CLEAR`
                        : `CLEAR THE ROOM`,
        health: Math.max(0, Math.ceil(e.health)),
        maxHealth: e.maxHealth,
        world: this.profile.world,
        worldUnlocked: this.profile.bestDepth >= 50,
        world2Unlocked: this.profile.bestDepth >= 50,
        world3Unlocked: this.profile.world2Depth >= 50,
        world4Unlocked: this.profile.world3Depth >= 75,
        world5Unlocked: this.profile.world4Depth >= 75,
        world6Unlocked: this.profile.world5Depth >= 75,
        elementListWorld: this.elementListWorld,
        bestDepth: this.profile.bestDepth,
        world2Depth: this.profile.world2Depth,
        world3Depth: this.profile.world3Depth,
        world4Depth: this.profile.world4Depth,
        world5Depth: this.profile.world5Depth,
        world6Depth: this.profile.world6Depth,
        fragments: this.fragments(),
        world1Fragments: this.profile.fragments,
        world2Fragments: this.profile.aquaticFragments,
        world3Fragments: this.profile.infernalFragments,
        world4Fragments: this.profile.celestialFragments,
        world5Fragments: this.profile.bloodFragments,
        world6Fragments: this.profile.atomicFragments,
        spirits: e.spirits,
        spiritCapacity: 4 + (e.upgrades.spiritSnagger || 0),
        spiritDamageBonus:
          e.spirits * (e.upgrades.hyperspirit || 0) * 6,
        relics: this.profile.relics,
        relicElements: a
          .filter((element) => this.profile.unlocked.includes(element.id))
          .map((element) => ({
            id: element.id,
            name: this.elementName(element),
            color: element.color,
            world: element.world || 1,
            stats: this.elementStatPoints(element),
          })),
        score: e.score,
        combo: e.combo,
        element: t
          ? {
              id: t.id,
              name: this.elementName(t),
              color: t.color,
              stats: this.elementStatPoints(t),
              awakened: this.awakeningLevel(t) > 0,
              hasAwakening: elementAwakeningMaximum(t) > 0,
              awakeningLevel: this.awakeningLevel(t),
              awakeningMaximum: elementAwakeningMaximum(t),
              traits: this.elementTraitDetails(t),
              worldEffect:
                (t.world || 1) === this.profile.world
                  ? null
                  : (t.world || 1) > this.profile.world
                    ? `OFF-WORLD · +10% DAMAGE · -10% OTHER STATS`
                    : `OFF-WORLD · -10% ALL STATS`,
              form: this.profile.forms[t.id] || null,
              forms:
                t.forms && this.awakeningLevel(t) > 0
                  ? Object.entries(t.forms).map(([e, t]) => ({
                      id: e,
                      name: t.name,
                    }))
                  : null,
            }
          : null,
        elements: a.filter((e) => (e.world || 1) === this.elementListWorld).map((e) => ({
          id: e.id,
          name: this.elementName(e),
          world: e.world,
          color: e.color,
          stats: this.elementStatPoints(e),
          cost: e.cost,
          currencyLabel: worldFragmentLabel(e.world),
          currencyBalance:
            e.world === 6
              ? this.profile.atomicFragments
              : e.world === 5
              ? this.profile.bloodFragments
              : e.world === 4
              ? this.profile.celestialFragments
              : e.world === 3
                ? this.profile.infernalFragments
              : e.world === 2
                ? this.profile.aquaticFragments
                : this.profile.fragments,
          traits: this.elementTraitDetails(e),
          unlocked: this.profile.unlocked.includes(e.id),
          equipped: t?.id === e.id,
          awakened: this.awakeningLevel(e) > 0,
          awakeningLevel: this.awakeningLevel(e),
          awakeningMaximum: elementAwakeningMaximum(e),
        })),
        bonusMove:
          t && elementAwakeningMaximum(t) === 0
            ? {
                available: !0,
                unlocked: !!this.profile.bonusMoves[t.id],
                name: ELEMENT_B_MOVES[t.id],
                cost: 50,
                world: t.world,
                currencyLabel: worldFragmentLabel(t.world),
                canBuy:
                  !!this.profile.unlocked.includes(t.id) &&
                  this.elementFragments(t) >= 50,
                ready: e.bonusMoveTimer <= 0,
              }
            : null,
        moves: i.map((n, r) => {
          let i = this.awakening(t),
            a = !!(i && this.profile.moves[i.key]?.[r]),
            o = !!(t && this.awakeningLevel(t) > 0),
            s = !!(t?.forms && o && !i);
          return {
            key: n.toUpperCase(),
            name: t
              ? a
                ? i.moves[r]
                : t.baseMoves[r]
              : `ELEMENT MOVE ${r + 1}`,
            locked: !t,
            awakened: a,
            ready: e.abilityTimers[r] <= 0,
            buyable: o && !s && !a,
            canBuy:
              o &&
              !s &&
              !a &&
              this.elementFragments(t) >= (i?.costs?.[r] ?? 0),
            buyCost: i?.costs?.[r] ?? 0,
            world: t?.world || 1,
            currencyLabel: worldFragmentLabel(t?.world || 1),
          };
        }),
        upgrades: {
          ...O(e.upgrades),
          choices: e.upgradeChoices
            .map((e) => c.find((t) => t.id === e))
            .filter(Boolean)
            .map((e) => ({
              ...e,
              level: this.st.upgrades[e.id] || 0,
            })),
        },
        colorways: {
          unlocked: this.profile.colorwayUnlocked,
          active: this.profile.colorwayUnlocked ? this.profile.colorway : null,
          list: s,
        },
        log: this.log,
        mode: this.mode,
        mathCreationChoices:
          this.element()?.id === `mathematics`
            ? 4
            : this.element()?.id === `math`
              ? 3
              : 0,
        mathCreationReady:
          this.mathCreationReady &&
          (this.element()?.id === `math` ||
            this.element()?.id === `mathematics`),
        over: this.over,
        upgradeOpen: this.upgradeOpen,
        upgradeDetailsOpen: this.upgradeDetailsOpen,
        elementStatsOpen: this.elementStatsOpen,
        gateOpen: e.gateOpen,
        dashReady: e.dashTimer <= 0,
        rangedReady: e.rangedTimer <= 0,
      };
    }
  },
  M = n();
function N({ engineRef: e, snap: t }) {
  let n = (0, r.useRef)(null),
    i = (0, r.useRef)(!1),
    [a, o] = (0, r.useState)({ x: 0, y: 0 }),
    s = (t) => {
      let r = n.current;
      if (!r) return;
      let i = r.getBoundingClientRect(),
        a = i.width / 2 - 16,
        s = t.clientX - (i.left + i.width / 2),
        c = t.clientY - (i.top + i.height / 2),
        l = Math.hypot(s, c);
      (l > a && ((s = (s / l) * a), (c = (c / l) * a)),
        o({ x: s, y: c }),
        e.current?.setJoystick(s / a, c / a));
    },
    c = () => {
      ((i.current = !1), o({ x: 0, y: 0 }), e.current?.setJoystick(0, 0));
    };
  return (0, M.jsxs)(`div`, {
    className: `flex items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-4 lg:hidden`,
    children: [
      (0, M.jsxs)(`div`, {
        ref: n,
        onPointerDown: (e) => {
          ((i.current = !0),
            e.currentTarget.setPointerCapture(e.pointerId),
            s(e));
        },
        onPointerMove: (e) => i.current && s(e),
        onPointerUp: c,
        onPointerCancel: c,
        onPointerLeave: c,
        className: `relative h-28 w-28 shrink-0 touch-none rounded-full border border-white/15 bg-white/[0.03]`,
        "aria-label": `Movement joystick`,
        children: [
          (0, M.jsx)(`span`, {
            className: `absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c9a86a]/50 bg-[#c9a86a]/20`,
          }),
          (0, M.jsx)(`span`, {
            className: `pointer-events-none absolute left-1/2 top-1/2 h-9 w-9 rounded-full bg-[#e6d7b4] shadow-[0_0_20px_rgba(201,168,106,0.5)]`,
            style: {
              transform: `translate(calc(-50% + ${a.x}px), calc(-50% + ${a.y}px))`,
            },
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `grid flex-1 grid-cols-3 gap-1.5`,
        children: [
          t.moves.map((t, n) =>
            (0, M.jsxs)(
              `button`,
              {
                type: `button`,
                disabled: t.locked,
                onClick: () => e.current?.cast(n),
                className: `flex flex-col items-center gap-0.5 rounded-lg border border-white/10 bg-white/[0.04] px-1 py-2 disabled:opacity-40`,
                children: [
                  (0, M.jsx)(`span`, {
                    className: `font-mono text-[10px] text-[#c9a86a]`,
                    children: t.key,
                  }),
                  (0, M.jsx)(`span`, {
                    className: `w-full truncate text-center font-mono text-[8px] tracking-[0.06em] text-[#c9c2b1]`,
                    children: t.locked ? `LOCKED` : t.name.split(` `)[0],
                  }),
                ],
              },
              t.key,
            ),
          ),
          ...(t.mathCreationReady
            ? [
                ...(t.mathCreationChoices === 4
                  ? [
                      [1, `ORBITAL BRUSH`],
                      [2, `ROSE CURVE`],
                      [3, `SPIRAL TRACE`],
                      [4, `GRAND EPICYCLE`],
                    ]
                  : [
                      [1, `SOLVE FOR X`],
                      [2, `MATH DOMAIN`],
                      [3, `SIX SHOTS`],
                    ]),
              ].map(([n, label]) =>
                (0, M.jsx)(
                  `button`,
                  {
                    type: `button`,
                    onClick: () => e.current?.mathCreation(n),
                    className: `rounded-lg border border-[#77e4d0]/35 bg-[#77e4d0]/10 px-1 py-2 font-mono text-[8px] tracking-[0.04em] text-[#c9c2b1]`,
                    children: `${n} · ${label}`,
                  },
                  `math-choice-${n}`,
                ),
              )
            : []),
          (0, M.jsx)(`button`, {
            type: `button`,
            onClick: () => e.current?.rangedAttack(),
            className: `rounded-lg border border-white/10 bg-white/[0.04] py-2 font-mono text-[9px] tracking-[0.1em] text-[#c9c2b1]`,
            children: `Q · RANGED`,
          }),
          (0, M.jsx)(`button`, {
            type: `button`,
            onClick: () => e.current?.dash(),
            className: `rounded-lg border border-white/10 bg-white/[0.04] py-2 font-mono text-[9px] tracking-[0.1em] text-[#c9c2b1]`,
            children: `DASH`,
          }),
          t.bonusMove &&
            (0, M.jsx)(`button`, {
              type: `button`,
              disabled: t.bonusMove.unlocked
                ? !t.bonusMove.ready
                : !t.bonusMove.canBuy,
              onClick: () =>
                t.bonusMove.unlocked
                  ? e.current?.castBonusMove()
                  : e.current?.buyBonusMove(),
              className: `rounded-lg border border-[#c9a86a]/30 bg-[#c9a86a]/10 py-2 font-mono text-[9px] tracking-[0.1em] text-[#e6cf9a] disabled:opacity-40`,
              children: t.bonusMove.unlocked
                ? t.bonusMove.ready
                  ? `B · CAST`
                  : `B · WAIT`
                : `B · UNLOCK`,
            }),
        ],
      }),
    ],
  });
}
var P = [`w`, `a`, `s`, `d`, `arrowup`, `arrowdown`, `arrowleft`, `arrowright`],
  F = [...P, ` `];
function I({ canvasRef: e, engineRef: t, snap: n }) {
  (0, r.useEffect)(() => {
    let e = (e) => {
        let n = e.key.toLowerCase();
        F.includes(n) && e.preventDefault();
        let r = t.current;
        r && (P.includes(n) && r.setKey(n, !0), !e.repeat && r.press(n));
      },
      n = (e) => t.current?.setKey(e.key.toLowerCase(), !1);
    return (
      window.addEventListener(`keydown`, e),
      window.addEventListener(`keyup`, n),
      () => {
        (window.removeEventListener(`keydown`, e),
          window.removeEventListener(`keyup`, n));
      }
    );
  }, [t]);
  let i = (e) => {
    let n = e.currentTarget.getBoundingClientRect();
    return (
      t.current?.setAim(e.clientX - n.left, e.clientY - n.top),
      { x: e.clientX - n.left, y: e.clientY - n.top }
    );
  };
  return (0, M.jsxs)(`div`, {
    className: `overflow-hidden rounded-[22px] border border-white/10 bg-[#0b0c12] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]`,
    children: [
      (0, M.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3`,
        children: [
          (0, M.jsx)(`span`, {
            className: `font-mono text-[10px] tracking-[0.22em] text-[#d6cdb9]`,
            children: n.roomName,
          }),
          (0, M.jsx)(`span`, {
            className: `font-mono text-[10px] tracking-[0.22em] text-[#c9a86a]`,
            children: n.roomStatus,
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `relative aspect-[4/3] w-full sm:aspect-[16/10] lg:aspect-[16/9]`,
        children: [
          (0, M.jsx)(`canvas`, {
            ref: e,
            onPointerMove: i,
            onPointerDown: (e) => {
              if (e.button !== 0) return;
              let n = i(e);
              t.current?.meleeAt(n.x, n.y);
            },
            className: `block h-full w-full touch-none cursor-crosshair`,
          }),
          (0, M.jsx)(`div`, {
            className: `pointer-events-none absolute inset-x-0 bottom-2 flex justify-center px-2`,
            children: (0, M.jsx)(`span`, {
              className: `rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-[#bdb5a4] backdrop-blur-sm`,
              children: `WASD MOVE · Q RANGED · CLICK MELEE`,
            }),
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `hidden flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] px-4 py-3 font-mono text-[9px] tracking-[0.18em] text-[#7f7a8c] sm:flex`,
        children: [
          (0, M.jsxs)(`span`, {
            className: `text-[#b9b1a0]`,
            children: [
              `WASD / ARROWS `,
              (0, M.jsx)(`span`, {
                className: `text-[#6d6879]`,
                children: `MOVE`,
              }),
            ],
          }),
          (0, M.jsxs)(`span`, {
            className: `text-[#b9b1a0]`,
            children: [
              `Q `,
              (0, M.jsx)(`span`, {
                className: `text-[#6d6879]`,
                children: `RANGED`,
              }),
            ],
          }),
          (0, M.jsxs)(`span`, {
            className: `text-[#b9b1a0]`,
            children: [
              `CLICK `,
              (0, M.jsx)(`span`, {
                className: `text-[#6d6879]`,
                children: `MELEE`,
              }),
            ],
          }),
          (0, M.jsxs)(`span`, {
            className: `text-[#b9b1a0]`,
            children: [
              `SPACE `,
              (0, M.jsx)(`span`, {
                className: `text-[#6d6879]`,
                children: `DASH`,
              }),
            ],
          }),
          (0, M.jsxs)(`span`, {
            className: `text-[#b9b1a0]`,
            children: [
              `Z X C V B `,
              (0, M.jsx)(`span`, {
                className: `text-[#6d6879]`,
                children: `ELEMENT MOVES`,
              }),
            ],
          }),
        ],
      }),
      (0, M.jsx)(N, { engineRef: t, snap: n }),
    ],
  });
}
var L = `fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#04050a]/85 p-4 backdrop-blur-sm`,
  R = `w-full max-w-lg rounded-2xl border border-white/10 bg-[#0f1017] p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,1)]`;
function z({ engineRef: e, snap: t }) {
  return (0, M.jsx)(`div`, {
    className: L,
    children: (0, M.jsxs)(`div`, {
      className: R,
      children: [
        (0, M.jsx)(`p`, {
          className: `font-mono text-[9px] tracking-[0.28em] text-[#c9a86a]`,
          children: `ELEMENTAL DUNGEON / ${String(t.world).padStart(2, `0`)}`,
        }),
        (0, M.jsx)(`h2`, {
          className: `mt-3 font-heading text-3xl leading-[1.05] tracking-[-0.02em] text-[#f0e9d8]`,
          children: `Claim your element.`,
        }),
        (0, M.jsx)(`p`, {
          className: `mt-3 max-w-sm text-sm leading-relaxed text-[#9d97a8]`,
          children: `Fight through shifting rooms, gather fragments, unlock elements, and face awakened bosses.`,
        }),
        (0, M.jsxs)(`div`, {
          className: `mt-5 rounded-xl border border-white/[0.08] bg-black/20 p-3`,
          children: [
            (0, M.jsx)(`p`, {
              className: `font-mono text-[8px] tracking-[0.2em] text-[#7f7a8c]`,
              children: `CHOOSE YOUR WORLD`,
            }),
            (0, M.jsxs)(`div`, {
              className: `mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3`,
              children: [
                (0, M.jsx)(`button`, {
                  type: `button`,
                  onClick: () => e.current?.setWorld(1),
                  className: `rounded-lg border border-[#c9a86a]/40 bg-[#c9a86a]/10 px-3 py-2 text-left font-heading text-[10px] tracking-[0.08em] text-[#efe0bd]`,
                  children: `WORLD 1 · THE DESCENT`,
                }),
                (0, M.jsx)(`button`, {
                  type: `button`,
                  disabled: !t.worldUnlocked,
                  onClick: () => e.current?.setWorld(2),
                  className: [
                    `rounded-lg border px-3 py-2 text-left font-heading text-[10px] tracking-[0.08em]`,
                    t.worldUnlocked
                      ? `border-[#54c7c3]/40 bg-[#54c7c3]/10 text-[#a3e4df]`
                      : `cursor-not-allowed border-white/[0.06] text-[#5f5a6b]`,
                  ].join(` `),
                  style: t.worldUnlocked
                    ? {
                        borderColor: worldFragmentColor(2),
                        backgroundColor: `${worldFragmentColor(2)}1A`,
                        color: worldFragmentColor(2),
                      }
                    : undefined,
                  children: `WORLD 2 · THE DEPTHS`,
                }),
                (0, M.jsx)(`button`, {
                  type: `button`,
                  disabled: !t.world3Unlocked,
                  onClick: () => e.current?.setWorld(3),
                  className: [
                    `rounded-lg border px-3 py-2 text-left font-heading text-[10px] tracking-[0.08em]`,
                    t.world3Unlocked
                      ? `border-[#d16b56]/40 bg-[#d16b56]/10 text-[#f3b39f]`
                      : `cursor-not-allowed border-white/[0.06] text-[#5f5a6b]`,
                  ].join(` `),
                  style: t.world3Unlocked
                    ? {
                        borderColor: worldFragmentColor(3),
                        backgroundColor: `${worldFragmentColor(3)}1A`,
                        color: worldFragmentColor(3),
                      }
                    : undefined,
                  children: `WORLD 3 · THE INFERNO`,
                }),
                (0, M.jsx)(`button`, {
                  type: `button`,
                  disabled: !t.world4Unlocked,
                  onClick: () => e.current?.setWorld(4),
                  className: [
                    `rounded-lg border px-3 py-2 text-left font-heading text-[10px] tracking-[0.08em]`,
                    t.world4Unlocked
                      ? `border-[#a98be0]/40 bg-[#a98be0]/10 text-[#d4c2ff]`
                      : `cursor-not-allowed border-white/[0.06] text-[#5f5a6b]`,
                  ].join(` `),
                  style: t.world4Unlocked
                    ? {
                        borderColor: worldFragmentColor(4),
                        backgroundColor: `${worldFragmentColor(4)}1A`,
                        color: worldFragmentColor(4),
                      }
                    : undefined,
                  children: `WORLD 4 / THE CELESTIAL`,
                }),
                (0, M.jsx)(`button`, {
                  type: `button`,
                  disabled: !t.world5Unlocked,
                  onClick: () => e.current?.setWorld(5),
                  className: [
                    `rounded-lg border px-3 py-2 text-left font-heading text-[10px] tracking-[0.08em]`,
                    t.world5Unlocked
                      ? `border-[#dc2626]/40 bg-[#dc2626]/10 text-[#fca5a5]`
                      : `cursor-not-allowed border-white/[0.06] text-[#5f5a6b]`,
                  ].join(` `),
                  style: t.world5Unlocked
                    ? {
                        borderColor: worldFragmentColor(5),
                        backgroundColor: `${worldFragmentColor(5)}1A`,
                        color: worldFragmentColor(5),
                      }
                    : undefined,
                  children: `WORLD 5 · THE BLOOD SANCTUM`,
                }),
                (0, M.jsx)(`button`, {
                  type: `button`,
                  disabled: !t.world6Unlocked,
                  onClick: () => e.current?.setWorld(6),
                  className: [
                    `rounded-lg border px-3 py-2 text-left font-heading text-[10px] tracking-[0.08em]`,
                    t.world6Unlocked
                      ? `border-[#7dd3fc]/40 bg-[#7dd3fc]/10 text-[#bae6fd]`
                      : `cursor-not-allowed border-white/[0.06] text-[#5f5a6b]`,
                  ].join(` `),
                  style: t.world6Unlocked
                    ? {
                        borderColor: worldFragmentColor(6),
                        backgroundColor: `${worldFragmentColor(6)}1A`,
                        color: worldFragmentColor(6),
                      }
                    : undefined,
                  children: `WORLD 6 · THE PERIODIC TABLE`,
                }),
              ],
            }),
            (0, M.jsx)(`p`, {
              className: `mt-2 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-[#6d6879]`,
              children: `W2 UNLOCKS AT W1 DEPTH 50 (${String(t.bestDepth || 1).padStart(2, `0`)}/50) · W3 UNLOCKS AT W2 DEPTH 50 (${String(t.world2Depth || 1).padStart(2, `0`)}/50).`,
            }),
            (0, M.jsx)(`p`, {
              className: `mt-2 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-[#c8b3f4]`,
              children: `W4 UNLOCKS AT WORLD 3 DEPTH 75 (${String(t.world3Depth || 1).padStart(2, `0`)}/75). IT HAS 10 THREE-STAGE ELEMENTS, 15 WITH ONE AWAKENING, AND 5 WITHOUT. THREE-STAGE AWAKENINGS GIVE +30% BUFF WITH NO DEBUFF.`,
            }),
            (0, M.jsx)(`p`, {
              className: `mt-2 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-[#fca5a5]`,
              children: `W5 UNLOCKS AT WORLD 4 DEPTH 75 (${String(t.world4Depth || 1).padStart(2, `0`)}/75). IT HAS 35 ELEMENTS: 15 THREE-STAGE, 15 WITH ONE AWAKENING, AND 5 WITHOUT. THREE-STAGE AWAKENINGS GIVE +30% BUFF WITH NO DEBUFF. BLOOD FRAGMENTS ARE ITS CURRENCY.`,
            }),
            (0, M.jsx)(`p`, {
              className: `mt-2 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-[#bae6fd]`,
              children: `W6 UNLOCKS AT WORLD 5 DEPTH 75 (${String(t.world5Depth || 1).padStart(2, `0`)}/75). ALL 35 ELEMENTS ARE FROM THE PERIODIC TABLE, NONE HAVE AWAKENINGS, AND IT USES ATOMIC FRAGMENTS.`,
            }),
            (0, M.jsx)(`p`, {
              className: `mt-2 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-[#d28b74]`,
              children: `THE INFERNO HOLDS 30 ELEMENTS, 25 AWAKENINGS, AND THE HELLFIRE → DEMON PAIN → AGONY EVOLUTION.`,
            }),
          ],
        }),
        (0, M.jsxs)(`div`, {
          className: `mt-6 grid gap-2 sm:grid-cols-2`,
          children: [
            (0, M.jsxs)(`button`, {
              type: `button`,
              onClick: () => e.current?.setControlMode(`computer`),
              className: `group rounded-xl border border-[#c9a86a]/40 bg-[#c9a86a]/10 px-4 py-3 text-left transition hover:border-[#c9a86a]/80 hover:bg-[#c9a86a]/15`,
              children: [
                (0, M.jsx)(`span`, {
                  className: `font-heading text-sm tracking-[0.06em] text-[#efe0bd]`,
                  children: `COMPUTER`,
                }),
                (0, M.jsx)(`span`, {
                  className: `mt-1 block font-mono text-[9px] leading-relaxed tracking-[0.08em] text-[#9d97a8]`,
                  children: `WASD / ARROWS · Q RANGED · CLICK MELEE · SPACE DASH · B BONUS`,
                }),
              ],
            }),
            (0, M.jsxs)(`button`, {
              type: `button`,
              onClick: () => e.current?.setControlMode(`mobile`),
              className: `rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition hover:border-white/25`,
              children: [
                (0, M.jsx)(`span`, {
                  className: `font-heading text-sm tracking-[0.06em] text-[#efe0bd]`,
                  children: `MOBILE`,
                }),
                (0, M.jsx)(`span`, {
                  className: `mt-1 block font-mono text-[9px] leading-relaxed tracking-[0.08em] text-[#9d97a8]`,
                  children: `JOYSTICK · Q BUTTON · TAP THE ARENA TO MELEE`,
                }),
              ],
            }),
          ],
        }),
        (0, M.jsx)(`p`, {
          className: `mt-5 font-mono text-[8px] leading-relaxed tracking-[0.14em] text-[#6d6879]`,
          children: `Z X C V CAST ELEMENT MOVES · B CAST BONUS MOVE · DEPTH SAVES AUTOMATICALLY · RELOAD TO RESUME`,
        }),
      ],
    }),
  });
}
function B({ snap: e, engineRef: t }) {
  let n = e.upgrades;
  return (0, M.jsx)(`div`, {
    className: L,
    children: (0, M.jsxs)(`div`, {
      className: `${R} max-w-2xl`,
      children: [
        (0, M.jsxs)(`div`, {
          className: `flex items-baseline justify-between gap-3`,
          children: [
            (0, M.jsx)(`p`, {
              className: `font-mono text-[9px] tracking-[0.28em] text-[#c9a86a]`,
              children: `ROOM CLEARED / SYSTEM`,
            }),
            (0, M.jsxs)(`span`, {
              className: `font-mono text-[9px] tracking-[0.16em] text-[#8b8598]`,
              children: [n.used, ` UPGRADES ACTIVE`],
            }),
          ],
        }),
        (0, M.jsx)(`h2`, {
          className: `mt-2 font-heading text-2xl tracking-[-0.01em] text-[#f0e9d8]`,
          children: `Choose an upgrade`,
        }),
        (0, M.jsxs)(`p`, {
          className: `mt-1 text-[11px] leading-snug text-[#9d97a8]`,
          children: [
            `Choose one of three upgrades. Every upgrade can reach level `,
            n.maxLevel,
            `.`,
          ],
        }),
        (0, M.jsx)(`div`, {
          className: `mt-5 grid gap-1.5 sm:grid-cols-3`,
          children: n.choices.map((e) => {
            return (0, M.jsxs)(
              `button`,
              {
                type: `button`,
                onClick: () => t.current?.chooseUpgrade(e.id),
                className: [
                  `rounded-xl border px-3 py-2.5 text-left transition`,
                  `border-white/10 bg-white/[0.02] hover:border-[#c9a86a]/60 hover:bg-[#c9a86a]/10`,
                ].join(` `),
                children: [
                  (0, M.jsxs)(`span`, {
                    className: `flex items-baseline justify-between gap-2`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `font-heading text-[11px] tracking-[0.08em] text-[#efe0bd]`,
                        children: e.name,
                      }),
                      (0, M.jsx)(`span`, {
                        className: `shrink-0 font-mono text-[8px] tracking-[0.12em] text-[#8b8598]`,
                        children: `LV ${e.level}/${n.maxLevel}`,
                      }),
                    ],
                  }),
                  (0, M.jsx)(`span`, {
                    className: `mt-0.5 block text-[11px] leading-snug text-[#9d97a8]`,
                    children: e.text,
                  }),
                ],
              },
              e.id,
            );
          }),
        }),
        n.choices.length === 0 &&
          (0, M.jsx)(`p`, {
            className: `mt-5 rounded-xl border border-white/[0.06] bg-white/[0.01] px-3 py-4 text-center font-mono text-[9px] tracking-[0.12em] text-[#8b8598]`,
            children: `ALL UPGRADES MAXED`,
          }),
        (0, M.jsx)(`button`, {
          type: `button`,
          onClick: () => t.current?.skipUpgrade(),
          className: `mt-3 w-full rounded-xl border border-white/10 px-3 py-2 font-mono text-[9px] tracking-[0.18em] text-[#8b8598] transition hover:border-white/25 hover:text-[#e6cf9a]`,
          children: `SKIP · OPEN THE GATE`,
        }),
      ],
    }),
  });
}
function V({ snap: e, engineRef: t }) {
  let nextWorld =
    e.world === 6
      ? 5
      : e.world === 5
      ? e.world6Unlocked
        ? 6
        : 4
      : e.world === 4
      ? e.world5Unlocked
        ? 5
        : 3
      : e.world === 3
        ? e.world4Unlocked
          ? 4
          : 2
        : e.world === 2
          ? e.world3Unlocked
            ? 3
            : 1
          : 2;
  let canSwitchWorld = e.world >= 3 || e.world2Unlocked;
  return (0, M.jsx)(`div`, {
    className: L,
    children: (0, M.jsxs)(`div`, {
      className: `${R} max-w-md text-center`,
      children: [
        (0, M.jsx)(`p`, {
          className: `font-mono text-[9px] tracking-[0.28em] text-[#c9a86a]`,
          children: `RUN COMPLETE`,
        }),
        (0, M.jsx)(`h2`, {
          className: `mt-3 font-heading text-3xl tracking-[-0.02em] text-[#f0e9d8]`,
          children: `The circle fades`,
        }),
        (0, M.jsxs)(`p`, {
          className: `mt-3 text-sm leading-relaxed text-[#9d97a8]`,
          children: [
            `You reached room `,
            e.room,
            ` holding `,
            e.fragments,
            e.world === 6
              ? ` atomic fragments.`
              : e.world === 5
              ? ` blood fragments.`
              : e.world === 4
                ? ` astral fragments.`
                : e.world === 3
                  ? ` volcanic fragments.`
                : e.world === 2
                  ? ` aquatic fragments.`
                  : ` fragments.`,
            (0, M.jsx)(`br`, {}),
            `Your collection is kept for the next descent.`,
          ],
        }),
        canSwitchWorld &&
          (0, M.jsx)(`button`, {
            type: `button`,
            onClick: () => t.current?.setWorld(nextWorld),
            className: `mt-2 w-full rounded-xl border border-[#54c7c3]/40 bg-[#54c7c3]/10 px-4 py-2 font-heading text-[10px] tracking-[0.08em] text-[#a3e4df] transition hover:bg-[#54c7c3]/20`,
            children:
              nextWorld > e.world
                ? `DESCEND INTO WORLD ${nextWorld}`
                : `RETURN TO WORLD ${nextWorld}`,
          }),
        (0, M.jsx)(`p`, {
          className: `mt-6 font-mono text-[8px] tracking-[0.16em] text-[#6d6879]`,
          children: `DEPTH SAVED · RELOAD TO CONTINUE HERE`,
        }),
      ],
    }),
  });
}
function H({ snap: e, engineRef: t }) {
  return e.mode === null
    ? (0, M.jsx)(z, { engineRef: t, snap: e })
    : e.over
      ? (0, M.jsx)(V, { snap: e, engineRef: t })
      : e.upgradeOpen
        ? (0, M.jsx)(B, { snap: e, engineRef: t })
        : null;
}
function U({ snap: e, engineRef: t }) {
  return (0, M.jsxs)(`div`, {
    className: `rounded-2xl border border-white/10 bg-white/[0.025] p-4`,
    children: [
      (0, M.jsxs)(`div`, {
        className: `flex items-baseline justify-between`,
        children: [
          (0, M.jsx)(`p`, {
            className: `font-mono text-[9px] tracking-[0.22em] text-[#7f7a8c]`,
            children: `ELEMENTS`,
          }),
          (0, M.jsx)(`span`, {
            className: `font-mono text-[8px] tracking-[0.16em] text-[#5f5a6b]`,
            children: `UNLOCK / SWAP`,
          }),
        ],
      }),
      (0, M.jsx)(`div`, {
        className: `mt-2 grid grid-cols-5 gap-1`,
        children: [1, 2, 3, 4, 5, 6].map((n) =>
          (0, M.jsx)(
            `button`,
            {
              type: `button`,
              disabled:
                (n === 2 && !e.world2Unlocked) ||
                (n === 3 && !e.world3Unlocked) ||
                (n === 4 && !e.world4Unlocked) ||
                (n === 5 && !e.world5Unlocked) ||
                (n === 6 && !e.world6Unlocked),
              onClick: () => t.current?.setElementListWorld(n),
              className: [
                `rounded-lg border px-2 py-1.5 font-mono text-[8px] tracking-[0.12em] transition`,
                e.elementListWorld === n
                  ? `border-[#c9a86a]/50 bg-[#c9a86a]/10 text-[#e6cf9a]`
                  : `border-white/[0.08] text-[#8b8598] hover:border-white/20`,
                (n === 2 && !e.world2Unlocked) ||
                (n === 3 && !e.world3Unlocked) ||
                (n === 4 && !e.world4Unlocked) ||
                (n === 5 && !e.world5Unlocked) ||
                (n === 6 && !e.world6Unlocked)
                  ? `opacity-40`
                  : ``,
              ].join(` `),
              children:
                n === 1
                  ? `WORLD 1`
                  : n === 2
                    ? `WORLD 2`
                    : n === 3
                      ? `WORLD 3`
                      : n === 4
                        ? `WORLD 4`
                        : n === 5
                          ? `WORLD 5`
                          : `WORLD 6`,
            },
            n,
          ),
        ),
      }),
      (0, M.jsx)(`div`, {
        className: `mt-2 grid grid-cols-3 gap-1`,
        children: [
          [1, e.world1Fragments, `FRAG`],
          [2, e.world2Fragments, `AQUATIC`],
          [3, e.world3Fragments, `VOLCANIC`],
          [4, e.world4Fragments, `ASTRAL`],
          [5, e.world5Fragments, `BLOOD`],
          [6, e.world6Fragments, `ATOMIC`],
        ].map(([world, amount, currency]) =>
          (0, M.jsxs)(
            `div`,
            {
              className: `flex flex-col rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1.5`,
              style: { color: worldFragmentColor(world) },
              children: [
                (0, M.jsx)(`span`, {
                  className: `font-mono text-[7px] tracking-[0.08em] opacity-70`,
                  children: `W${world} · ${currency}`,
                }),
                (0, M.jsx)(`span`, {
                  className: `mt-0.5 font-mono text-[10px] font-semibold`,
                  children: amount,
                }),
              ],
            },
            world,
          ),
        ),
      }),
      (0, M.jsx)(`div`, {
        className: `mt-2 grid grid-cols-2 gap-1.5`,
        children: [...e.elements]
          .sort((e, t) => e.cost - t.cost)
          .map((n) => {
            let r = !n.unlocked && n.currencyBalance >= n.cost,
              i = !n.unlocked && !r;
            return (0, M.jsxs)(
              `button`,
              {
                type: `button`,
                disabled: i,
                onClick: () => t.current?.selectElement(n.id),
                className: [
                  `flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition`,
                  n.equipped
                    ? `border-[#c9a86a]/60 bg-[#c9a86a]/10`
                    : `border-white/[0.08] bg-white/[0.02] hover:border-white/20`,
                  i ? `opacity-40` : ``,
                ].join(` `),
                children: [
                  (0, M.jsxs)(`span`, {
                    className: `flex min-w-0 items-center gap-1.5`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `h-1.5 w-1.5 shrink-0 rounded-full`,
                        style: { background: n.color },
                      }),
                      (0, M.jsxs)(`span`, {
                        className: `min-w-0 flex-1`,
                        children: [
                          (0, M.jsx)(`span`, {
                            className: `block truncate font-heading text-[11px] tracking-[0.05em]`,
                            style: { color: n.color },
                            children: n.name,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, M.jsx)(`span`, {
                    className: `shrink-0 font-mono text-[8px] tracking-[0.08em] text-[#8b8598]`,
                    style: {
                      color: !n.unlocked
                        ? worldFragmentColor(n.world)
                        : undefined,
                    },
                    children: n.equipped
                      ? `ON`
                      : n.unlocked
                        ? `SWAP`
                        : `${n.cost} ${n.currencyLabel}`,
                  }),
                ],
              },
              n.id,
            );
          }),
      }),
      e.element?.forms &&
        (0, M.jsxs)(`div`, {
          className: `mt-3 rounded-lg border border-white/[0.08] bg-black/20 p-2`,
          children: [
            (0, M.jsx)(`p`, {
              className: `font-mono text-[8px] tracking-[0.18em] text-[#7f7a8c]`,
              children: `SOUL FORM`,
            }),
            (0, M.jsx)(`div`, {
              className: `mt-1.5 flex gap-1.5`,
              children: e.element.forms.map((n) =>
                (0, M.jsx)(
                  `button`,
                  {
                    type: `button`,
                    onClick: () => t.current?.chooseForm(n.id),
                    className: [
                      `flex-1 rounded px-1.5 py-1 font-mono text-[8px] tracking-[0.12em] transition`,
                      e.element.form === n.id
                        ? `bg-[#c9a86a]/20 text-[#e6cf9a]`
                        : `text-[#8b8598] hover:text-[#e6cf9a]`,
                    ].join(` `),
                    children: n.name,
                  },
                  n.id,
                ),
              ),
            }),
            !e.element.form &&
              (0, M.jsx)(`p`, {
                className: `mt-1 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-[#6d6879]`,
                children: `PICK LIFE OR DEATH TO BUY SOUL MOVES.`,
              }),
          ],
        }),
      e.bonusMove &&
        (0, M.jsxs)(`div`, {
          className: `mt-3 rounded-lg border border-[#c9a86a]/20 bg-[#c9a86a]/[0.04] p-2`,
          children: [
            (0, M.jsxs)(`div`, {
              className: `flex items-center justify-between gap-2`,
              children: [
                (0, M.jsxs)(`span`, {
                  className: `min-w-0`,
                  children: [
                    (0, M.jsx)(`span`, {
                      className: `block font-mono text-[8px] tracking-[0.16em] text-[#c9a86a]`,
                      children: `BONUS B · ${e.bonusMove.name}`,
                    }),
                    (0, M.jsx)(`span`, {
                      className: `mt-0.5 block font-mono text-[7px] text-[#7f7a8c]`,
                      children: `ELEMENTS WITHOUT AN AWAKENING · UNLOCK FOR 50 FRAGMENTS`,
                    }),
                  ],
                }),
                (0, M.jsx)(`button`, {
                  type: `button`,
                  disabled: e.bonusMove.unlocked
                    ? !e.bonusMove.ready
                    : !e.bonusMove.canBuy,
                  onClick: () =>
                    e.bonusMove.unlocked
                      ? t.current?.castBonusMove()
                      : t.current?.buyBonusMove(),
                  className: `shrink-0 rounded border border-[#c9a86a]/30 px-2 py-1 font-mono text-[8px] text-[#e6cf9a] disabled:opacity-40`,
                  style: e.bonusMove.unlocked
                    ? undefined
                    : { color: worldFragmentColor(e.bonusMove.world) },
                  children: e.bonusMove.unlocked
                    ? e.bonusMove.ready
                      ? `CAST · B`
                      : `COOLDOWN`
                    : `UNLOCK · 50 ${e.bonusMove.currencyLabel}`,
                }),
              ],
            }),
          ],
        }),
      (0, M.jsxs)(`div`, {
        className: `mt-4 border-t border-white/[0.08] pt-3`,
        children: [
          (0, M.jsxs)(`div`, {
            className: `flex items-baseline justify-between`,
            children: [
              (0, M.jsx)(`p`, {
                className: `font-mono text-[9px] tracking-[0.22em] text-[#7f7a8c]`,
                children: `ELEMENT MOVES`,
              }),
              (0, M.jsx)(`span`, {
                className: `font-mono text-[8px] tracking-[0.16em] text-[#5f5a6b]`,
                children:
                  e.world === 2
                    ? `X MARKS · V HITS FOR +35%`
                    : `BASE + AWAKENED`,
              }),
            ],
          }),
          (0, M.jsx)(`div`, {
            className: `mt-2 space-y-1.5`,
            children: e.moves.map((e, n) =>
              (0, M.jsxs)(
                `div`,
                {
                  className: `flex items-center gap-2 rounded-lg border border-white/[0.06] bg-black/20 px-2 py-1.5`,
                  children: [
                    (0, M.jsx)(`span`, {
                      className: `grid h-5 w-5 shrink-0 place-items-center rounded border border-white/15 font-mono text-[9px] text-[#c9a86a]`,
                      children: e.key,
                    }),
                    (0, M.jsx)(`span`, {
                      className: [
                        `min-w-0 flex-1 truncate font-mono text-[9px] tracking-[0.08em]`,
                        e.locked
                          ? `text-[#5f5a6b]`
                          : e.awakened
                            ? `text-[#e6cf9a]`
                            : `text-[#b9b1a0]`,
                      ].join(` `),
                      children: e.name,
                    }),
                    e.buyable
                      ? (0, M.jsxs)(`button`, {
                          type: `button`,
                          disabled: !e.canBuy,
                          onClick: () => t.current?.buyMove(n),
                          className: [
                            `shrink-0 rounded px-1.5 py-0.5 font-mono text-[8px] tracking-[0.1em]`,
                            e.canBuy
                              ? `bg-[#c9a86a]/20 text-[#e6cf9a] hover:bg-[#c9a86a]/30`
                              : `text-[#5f5a6b]`,
                          ].join(` `),
                          style: e.canBuy
                            ? { color: worldFragmentColor(e.world) }
                            : undefined,
                          children: [e.buyCost, ` `, e.currencyLabel],
                        })
                      : (0, M.jsx)(`span`, {
                          className: `shrink-0 font-mono text-[8px] tracking-[0.1em] text-[#5f5a6b]`,
                          children: e.locked
                            ? `LOCKED`
                            : e.awakened
                              ? `AWAKENED`
                              : `READY`,
                        }),
                  ],
                },
                e.key,
              ),
            ),
          }),
          !e.element &&
            (0, M.jsx)(`p`, {
              className: `mt-2 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-[#6d6879]`,
              children: `COLLECT FRAGMENTS, THEN UNLOCK AN ELEMENT ABOVE.`,
            }),
        ],
      }),
    ],
  });
}
function W({ snap: e, engineRef: n }) {
  let t = e.upgrades,
    ownedUpgrades = t.options.filter((e) => e.level > 0),
    [relicElementId, setRelicElementId] = (0, r.useState)(
      e.element?.id || e.relicElements?.[0]?.id || ``,
    ),
    relicElement =
      e.relicElements?.find((element) => element.id === relicElementId) ||
      e.element,
    i = relicElement?.stats,
    statMaximum = Math.max(5, ...Object.values(i || {})),
    statTotal = Object.values(i || {}).reduce((total, value) => total + value, 0),
    a = [
      [`HP`, `hp`, i?.hp],
      [`ATK`, `attack`, i?.attack],
      [`DEF`, `defense`, i?.defense],
      [`ATK SPD`, `attackSpeed`, i?.attackSpeed],
      [`MOVE SPD`, `moveSpeed`, i?.moveSpeed],
    ];
  return (0, M.jsxs)(`div`, {
    className: `mt-4 border-t border-white/[0.08] pt-3`,
    children: [
      (0, M.jsxs)(`div`, {
        className: `flex items-baseline justify-between`,
        children: [
          (0, M.jsx)(`p`, {
            className: `font-mono text-[9px] tracking-[0.22em] text-[#7f7a8c]`,
            children: `SYSTEM`,
          }),
          (0, M.jsxs)(`span`, {
            className: `font-mono text-[8px] tracking-[0.16em] text-[#5f5a6b]`,
            children: [t.totalLevels, ` UPGRADES`],
          }),
        ],
      }),
      (0, M.jsx)(`div`, {
        className: `mt-2 max-h-36 space-y-1 overflow-y-auto`,
        children: !ownedUpgrades.length
          ? (0, M.jsx)(`p`, {
              className: `rounded-lg border border-white/[0.06] bg-black/20 px-2 py-2 font-mono text-[8px] tracking-[0.1em] text-[#5f5a6b]`,
              children: `NO UPGRADES YET`,
            })
          : e.upgradeDetailsOpen
            ? ownedUpgrades.map((i) => {
              return (0, M.jsxs)(
                `div`,
                {
                  className: `flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-black/20 px-2 py-1.5`,
                  children: [
                    (0, M.jsx)(`span`, {
                      className: `min-w-0 truncate font-mono text-[9px] tracking-[0.1em] text-[#e6cf9a]`,
                      children: i.name,
                    }),
                    (0, M.jsx)(`span`, {
                      className: `flex shrink-0 gap-1`,
                      children: Array.from({ length: t.maxLevel }).map(
                        (e, t) =>
                          (0, M.jsx)(
                            `span`,
                            {
                              className: [
                                `h-1.5 w-1.5 rounded-full`,
                                t < i.level ? `bg-[#c9a86a]` : `bg-white/10`,
                              ].join(` `),
                            },
                            t,
                          ),
                      ),
                    }),
                  ],
                },
                i.id,
              );
            })
            : (0, M.jsx)(`p`, {
                className: `rounded-lg border border-white/[0.06] bg-black/20 px-2 py-2 font-mono text-[8px] tracking-[0.1em] text-[#5f5a6b]`,
                children: `PRESS U TO VIEW UPGRADE LEVELS`,
              }),
      }),
      (0, M.jsxs)(`section`, {
        className: `mt-4 border-t border-white/[0.08] pt-3`,
        children: [
          (0, M.jsxs)(`div`, {
            className: `flex items-center justify-between gap-2`,
            children: [
                (0, M.jsx)(`p`, {
                  className: `font-mono text-[9px] tracking-[0.16em] text-[#7f7a8c]`,
                  children: `SYSTEM II · ELEMENT STATS`,
                }),
                (0, M.jsx)(`button`, {
                  type: `button`,
                  onClick: () => n.current?.toggleElementStats(),
                  className: `rounded border border-white/10 px-2 py-1 font-mono text-[8px] text-[#c9a86a] hover:border-[#c9a86a]/40`,
                  "aria-expanded": e.elementStatsOpen,
                  children: e.elementStatsOpen ? `CLOSE · I` : `OPEN · I`,
                }),
            ],
          }),
          e.elementStatsOpen &&
            (0, M.jsxs)(`div`, {
                className: `mt-2 rounded-lg border border-white/[0.06] bg-black/20 p-2`,
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `flex items-baseline justify-between`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `font-heading text-[10px] tracking-[0.08em]`,
                        style: { color: relicElement?.color || `#7f7a8c` },
                        children: relicElement?.name || `NO ELEMENT`,
                      }),
                      (0, M.jsx)(`span`, {
                        className: `font-mono text-[7px] tracking-[0.12em] text-[#7f7a8c]`,
                        children: `${statTotal} POINTS`,
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `mt-2 flex items-center gap-2`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `shrink-0 font-mono text-[8px] tracking-[0.1em] text-[#c9a86a]`,
                        children: `RELICS ${e.relics || 0}`,
                      }),
                      (0, M.jsx)(`select`, {
                        value: relicElement?.id || ``,
                        onChange: (event) => setRelicElementId(event.target.value),
                        disabled: !e.relicElements?.length,
                        className: `min-w-0 flex-1 rounded border border-white/10 bg-[#0f1017] px-2 py-1 font-mono text-[8px] text-[#c9c2b1]`,
                        children: (e.relicElements || []).map((element) =>
                          (0, M.jsx)(
                            `option`,
                            {
                              value: element.id,
                              children: `${element.name} · W${element.world}`,
                            },
                            element.id,
                          ),
                        ),
                      }),
                    ],
                  }),
                  (0, M.jsx)(`div`, {
                    className: `mt-1 grid grid-cols-5 gap-1`,
                    children: a.map(([label, stat]) =>
                      (0, M.jsx)(
                        `button`,
                        {
                          type: `button`,
                          disabled: !relicElement || (e.relics || 0) < 1,
                          onClick: () =>
                            n.current?.applyRelicStat(relicElement.id, stat),
                          className: `rounded border border-[#c9a86a]/20 px-1 py-1 font-mono text-[7px] text-[#c9a86a] disabled:opacity-30`,
                          title: `Use one relic for +1 ${label}`,
                          children: `+1 ${label}`,
                        },
                        stat,
                      ),
                    ),
                  }),
                  i
                    ? (0, M.jsx)(`div`, {
                        className: `mt-3 grid grid-cols-5 gap-2`,
                        children: a.map(([label, stat, value]) =>
                          (0, M.jsxs)(
                            `div`,
                            {
                              className: `flex flex-col items-center gap-1`,
                              children: [
                                (0, M.jsx)(`span`, {
                                  className: `font-mono text-[8px] tabular-nums text-[#e6cf9a]`,
                                  children: value,
                                }),
                                (0, M.jsx)(`div`, {
                                  className: `flex h-16 w-full items-end overflow-hidden rounded-sm bg-white/[0.06]`,
                                  children: (0, M.jsx)(`div`, {
                                    className: `w-full rounded-sm transition-all duration-300`,
                                    style: {
                                      height: `${(value / statMaximum) * 100}%`,
                                      background: relicElement.color,
                                      boxShadow: `0 0 12px ${relicElement.color}80`,
                                    },
                                  }),
                                }),
                                (0, M.jsx)(`span`, {
                                  className: `text-center font-mono text-[6px] leading-tight text-[#8b8598]`,
                                  children: label,
                                }),
                              ],
                            },
                            label,
                          ),
                        ),
                      })
                    : (0, M.jsx)(`p`, {
                        className: `mt-2 font-mono text-[8px] text-[#5f5a6b]`,
                        children: `EQUIP AN ELEMENT TO VIEW ITS STATS.`,
                      }),
                ],
            }),
        ],
      }),
    ],
  });
}
function G({ snap: e, engineRef: t }) {
  let n = e.colorways;
  if (!n) return null;
  let r = n.list.find((e) => e.id === n.active);
  return (0, M.jsxs)(`div`, {
    className: `mt-4 border-t border-white/[0.08] pt-3`,
    children: [
      (0, M.jsxs)(`div`, {
        className: `flex items-baseline justify-between`,
        children: [
          (0, M.jsx)(`p`, {
            className: `font-mono text-[9px] tracking-[0.22em] text-[#7f7a8c]`,
            children: `COLORWAY`,
          }),
          (0, M.jsx)(`span`, {
            className: `font-mono text-[8px] tracking-[0.16em] text-[#5f5a6b]`,
            children: n.unlocked ? r?.name || `DEFAULT` : `DEPTH 10`,
          }),
        ],
      }),
      (0, M.jsx)(`div`, {
        className: `mt-2 flex gap-1.5`,
        children: n.list.map((e) =>
          (0, M.jsx)(
            `button`,
            {
              type: `button`,
              "aria-label": e.name,
              title: n.unlocked ? e.name : `Reach depth 10`,
              disabled: !n.unlocked,
              onClick: () => t.current?.setColorway(e.id),
              className: [
                `h-6 flex-1 rounded-md border transition`,
                n.unlocked
                  ? `border-white/15 hover:border-white/40`
                  : `cursor-not-allowed border-white/[0.06] opacity-30`,
                n.active === e.id ? `border-white/60` : ``,
              ].join(` `),
              style: {
                background: e.glow,
                boxShadow:
                  n.active === e.id ? `0 0 14px -1px ${e.glow}` : `none`,
              },
            },
            e.id,
          ),
        ),
      }),
      !n.unlocked &&
        (0, M.jsx)(`p`, {
          className: `mt-2 font-mono text-[8px] leading-relaxed tracking-[0.14em] text-[#5f5a6b]`,
          children: `REACH DEPTH 10 TO UNLOCK COLORWAYS`,
        }),
    ],
  });
}
function K({ value: e, max: t }) {
  let n = Math.max(0, Math.min(100, (e / t) * 100));
  return (0, M.jsx)(`div`, {
    className: `mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/10`,
    children: (0, M.jsx)(`div`, {
      className: `h-full rounded-full bg-gradient-to-r from-[#c9a86a] to-[#efe0bd] transition-[width] duration-200`,
      style: { width: `${n}%` },
    }),
  });
}
function q({ snap: e, engineRef: t }) {
  let n = e.element?.color || `#7f7a8c`,
    r = e.element
      ? e.element.awakened
        ? `AWAKENED ELEMENT`
        : e.element.hasAwakening
          ? `ELEMENT EQUIPPED`
          : `NO AWAKENING · BASE MOVES`
      : `NO ELEMENT · NO ABILITIES`;
  return (0, M.jsxs)(`div`, {
    className: `rounded-2xl border border-white/10 bg-white/[0.025] p-4`,
    children: [
      (0, M.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [
          (0, M.jsx)(`div`, {
            className: `grid h-12 w-12 shrink-0 place-items-center rounded-full border`,
            style: { borderColor: n, boxShadow: `0 0 22px -4px ${n}` },
            children: (0, M.jsx)(`span`, {
              className: `h-2.5 w-2.5 rounded-full`,
              style: { background: n },
            }),
          }),
          (0, M.jsxs)(`div`, {
            className: `min-w-0`,
            children: [
              (0, M.jsx)(`p`, {
                className: `font-mono text-[9px] tracking-[0.22em] text-[#7f7a8c]`,
                children: `CURRENT ELEMENT`,
              }),
              (0, M.jsx)(`p`, {
                className: `font-heading text-lg leading-tight tracking-[0.06em]`,
                style: { color: n },
                children: e.element?.name ?? `NONE`,
              }),
              (0, M.jsx)(`p`, {
                className: `font-mono text-[8px] tracking-[0.16em] text-[#7f7a8c]`,
                children: r,
              }),
              e.element?.traits &&
                (0, M.jsx)(`p`, {
                  className: `mt-1 font-mono text-[8px] tracking-[0.08em] text-[#c9a86a]`,
                  children: `${e.element.traits.buffLabel} · ${e.element.traits.debuffLabel}`,
                }),
              e.element?.worldEffect &&
                (0, M.jsx)(`p`, {
                  className: `mt-1 font-mono text-[8px] tracking-[0.08em] text-[#8b8598]`,
                  children: e.element.worldEffect,
                }),
            ],
          }),
        ],
      }),
      (0, M.jsxs)(`div`, {
        className: `mt-4 flex items-end justify-between`,
        children: [
          (0, M.jsx)(`span`, {
            className: `font-mono text-[9px] tracking-[0.22em] text-[#7f7a8c]`,
            children: `VITALITY`,
          }),
          (0, M.jsxs)(`span`, {
            className: `font-heading text-sm tabular-nums text-[#efe5cf]`,
            children: [
              e.health,
              (0, M.jsxs)(`span`, {
                className: `text-[#6d6879]`,
                children: [` / `, e.maxHealth],
              }),
            ],
          }),
        ],
      }),
      (0, M.jsx)(K, { value: e.health, max: e.maxHealth }),
      (0, M.jsxs)(`div`, {
        className: `mt-4 grid grid-cols-3 gap-2`,
        children: [
          (0, M.jsxs)(`div`, {
            className: `rounded-xl border border-white/[0.08] bg-black/20 px-3 py-2`,
            children: [
              (0, M.jsx)(`p`, {
                className: `font-mono text-[8px] tracking-[0.2em] text-[#7f7a8c]`,
                style: { color: worldFragmentColor(e.world) },
                children:
                  e.world === 6
                    ? `ATOMIC FRAGMENTS`
                    : e.world === 5
                    ? `BLOOD FRAGMENTS`
                    : e.world === 4
                    ? `ASTRAL FRAGMENTS`
                    : e.world === 3
                      ? `VOLCANIC FRAGMENTS`
                    : e.world === 2
                      ? `AQUATIC FRAGMENTS`
                      : `FRAGMENTS`,
              }),
              (0, M.jsx)(`p`, {
                className: `font-heading text-base tabular-nums text-[#b78aff]`,
                style: { color: worldFragmentColor(e.world) },
                children: String(e.fragments).padStart(2, `0`),
              }),
            ],
          }),
          (0, M.jsxs)(`div`, {
            className: `rounded-xl border border-white/[0.08] bg-black/20 px-3 py-2`,
            children: [
              (0, M.jsx)(`p`, {
                className: `font-mono text-[8px] tracking-[0.2em] text-[#7f7a8c]`,
                children: `WORLD ${e.world} · DEPTH`,
              }),
              (0, M.jsx)(`p`, {
                className: `font-heading text-base tabular-nums text-[#efe5cf]`,
                children: String(e.room).padStart(2, `0`),
              }),
            ],
          }),
          (0, M.jsxs)(`div`, {
            className: `rounded-xl border border-[#83f4df]/20 bg-black/20 px-3 py-2`,
            children: [
              (0, M.jsx)(`p`, {
                className: `font-mono text-[8px] tracking-[0.12em] text-[#83f4df]`,
                children: `SPIRITS · +25% SPEED EA`,
              }),
              (0, M.jsx)(`p`, {
                className: `font-heading text-base tabular-nums text-[#b9fff1]`,
                children: `${e.spirits}/${e.spiritCapacity}`,
              }),
              (0, M.jsx)(`p`, {
                className: `font-mono text-[7px] tracking-[0.08em] text-[#83f4df]/70`,
                children: `+${e.spiritDamageBonus}% DAMAGE`,
              }),
            ],
          }),
        ],
      }),
      (0, M.jsx)(W, { snap: e, engineRef: t }),
      (0, M.jsx)(G, { snap: e, engineRef: t }),
      (0, M.jsxs)(`div`, {
        className: `mt-4 border-t border-white/[0.08] pt-3`,
        children: [
          (0, M.jsx)(`p`, {
            className: `font-mono text-[9px] tracking-[0.22em] text-[#7f7a8c]`,
            children: `FIELD NOTES`,
          }),
          (0, M.jsx)(`div`, {
            className: `mt-2 space-y-1.5`,
            children: e.log.map((e, t) =>
              (0, M.jsxs)(
                `p`,
                {
                  className: `text-[11px] leading-snug text-[#a9a2b3]`,
                  children: [
                    (0, M.jsx)(`span`, {
                      className: `mr-2 font-mono text-[9px] tracking-[0.14em] text-[#c9a86a]`,
                      children: e.label,
                    }),
                    e.message,
                  ],
                },
                `${e.label}-${t}`,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function J() {
  let e = (0, r.useRef)(null),
    t = (0, r.useRef)(null),
    [n, i] = (0, r.useState)(A);
  return (
    (0, r.useEffect)(() => {
      let n = new j(e.current, { onSnapshot: i });
      return (
        (t.current = n),
        n.start(),
        () => {
          (n.destroy(), (t.current = null));
        }
      );
    }, []),
    (0, M.jsxs)(`div`, {
      className: `min-h-screen bg-[#08080d] text-[#ece4d3]`,
      children: [
        (0, M.jsxs)(`div`, {
          className: `mx-auto flex min-h-screen max-w-[1440px] flex-col gap-5 px-4 py-5 sm:px-6 lg:gap-6 lg:py-8`,
          children: [
            (0, M.jsxs)(`header`, {
              className: `flex flex-wrap items-center justify-between gap-3`,
              children: [
                (0, M.jsxs)(`div`, {
                  className: `flex items-center gap-3`,
                  children: [
                    (0, M.jsx)(`span`, {
                      className: `relative grid h-9 w-9 place-items-center rounded-full border border-[#c9a86a]/45`,
                      children: (0, M.jsx)(`span`, {
                        className: `h-2 w-2 rounded-full bg-[#c9a86a] shadow-[0_0_12px_2px_rgba(201,168,106,0.5)]`,
                      }),
                    }),
                    (0, M.jsxs)(`div`, {
                      children: [
                        (0, M.jsx)(`p`, {
                          className: `font-heading text-sm tracking-[0.18em] text-[#f0e9d8]`,
                          children: `ELEMENTAL DESCENT`,
                        }),
                        (0, M.jsx)(`p`, {
                          className: `font-mono text-[8px] tracking-[0.22em] text-[#6d6879]`,
                          children: `AN UNSTABLE DUNGEON CARTOGRAPHY`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, M.jsxs)(`div`, {
                  className: `flex items-center gap-3 font-mono text-[9px] tracking-[0.2em] text-[#8b8598]`,
                  children: [
                    (0, M.jsxs)(`span`, {
                      className: `flex items-center gap-1.5`,
                      children: [
                        (0, M.jsx)(`span`, {
                          className: `h-1.5 w-1.5 rounded-full ${n.over ? `bg-[#c25a6b]` : `bg-[#7fd3a0]`}`,
                        }),
                        n.mode === null
                          ? `AWAITING ENTRY`
                          : n.over
                            ? `RUN ENDED`
                            : `RUN IN PROGRESS`,
                      ],
                    }),
                    (0, M.jsxs)(`span`, {
                      className: `rounded-full border border-white/10 px-2.5 py-1 text-[#c9a86a]`,
                      children: [`ROOM `, String(n.room).padStart(2, `0`)],
                    }),
                  ],
                }),
              ],
            }),
            (0, M.jsxs)(`div`, {
              className: `grid flex-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px]`,
              children: [
                (0, M.jsxs)(`section`, {
                  className: `flex min-w-0 flex-col gap-3`,
                  children: [
                    (0, M.jsx)(I, { canvasRef: e, engineRef: t, snap: n }),
                    (0, M.jsx)(`p`, {
                      className: `px-1 font-mono text-[8px] leading-relaxed tracking-[0.16em] text-[#5f5a6b]`,
                      children: `FRAGMENTS DROP FROM EVERY FOE · WALK OVER THEM TO COLLECT · BOSSES EVERY 10 ROOMS AWAKEN AN ELEMENT`,
                    }),
                  ],
                }),
                (0, M.jsxs)(`aside`, {
                  className: `flex flex-col gap-3`,
                  children: [
                    (0, M.jsx)(q, { snap: n, engineRef: t }),
                    (0, M.jsx)(U, { snap: n, engineRef: t }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, M.jsx)(H, { snap: n, engineRef: t }),
      ],
    })
  );
}
var Y = J;
export { Y as component };
