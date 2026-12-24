# Noobish Procyon Games

A collection of small browser games and interactive prototypes. The projects
range from quick arcade and arena games to strategy, exploration, and collection
experiences. The repository homepage links to the featured games, and each game
can also be opened from its own project folder.

## Getting Started

No root-level build step is required. Open `index.html` in a browser to browse
the collection, or serve the repository with any static web server. For example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. To launch a game directly, open its linked
`index.html` below. Controls vary by game; follow the instructions shown on its
start screen or in-game interface.

## Game Collection

### Clean Up.io

An arcade collection game built around a growing black hole. Drag geometric
shapes into the hole to collect points; different shapes and rare mutations are
worth different amounts. Spend points to expand the hole, increase scoring, or
draw nearby shapes in automatically.

Launch: [`clean-up.io/index.html`](clean-up.io/index.html)

### Shape Summoner

An arena survival game where you move, fire projectiles, and summon shape allies.
Choose a shape, combine summons, earn upgrades, and face increasingly dangerous
bosses.

Launch: [`shapesummoner/index.html`](shapesummoner/index.html)

### Fusion Lab

Build and fuse a fighter, then take it into battle. The game separates its
battle, enemy, fusion, and save systems into small JavaScript modules.

Launch: [`FusionLab/index.html`](FusionLab/index.html)

### Shape Summoner Legacy

The earlier Shape Summoner edition: a real-time arena game with shape selection,
summoning, upgrades, and boss fights. It is kept alongside the newer version as
a separate playable project.

Launch: [`shapesummonerlegacy/index.html`](shapesummonerlegacy/index.html)

### Orbital Defense

Protect the central core from incoming enemy waves. Place radial sentries around
the orbit and manage your defenses as the swarm presses inward.

Launch: [`orbit-defenders/index.html`](orbit-defenders/index.html)

### Orbfront

A small tactical battlefield game. Spend energy to deploy units with different
roles, push across the front line, and destroy the opposing citadel while
defending your own.

Launch: [`tbs/index.html`](tbs/index.html)

### Starfall Academy

A fantasy learning adventure with a journey through multiple locations, spell
choices, companions, and turn-based encounters. Solve challenges to advance your
quest and improve your performance.

Launch: [`starfall-academy/index.html`](starfall-academy/index.html)

### Shape Summoner Remastered

A refreshed arena-survival take on Shape Summoner. Fight through escalating
waves, collect shards, fire at threats, and place temporary barriers; choose
upgrades between waves to strengthen your build.

Launch: [`shapesummonerremastered/index.html`](shapesummonerremastered/index.html)

### HyperFighters

Survive enemy waves in a fast arena combat game. Use a roster of special attacks,
including dashes, shields, projectiles, and transformations, and spend earned
rewards on upgrades. The game offers both computer and mobile controls.

Launch: [`hyperfighters/index.html`](hyperfighters/index.html)

### Elemental Descent

Descend through shifting rooms, collect fragments, and unlock elements. Reach
depth 50 in Worlds 1 and 2, then depth 75 in Worlds 3 and 4 to unlock the next
world: World 2 has 25 additional elements, World 3 has 30, World 4 adds 30
celestial elements, World 5 adds 35 elements with only Sanguine blood-themed,
and World 6 adds 35 selected periodic-table elements, all without awakenings.
World 4 includes
10 elements with three awakening stages, 15 with one awakening, and 5 without
awakenings; World 5 includes 15 with three stages, 15 with one awakening, and 5
without awakenings. Three-stage elements in Worlds 4 and 5 gain a 30% trait
buff with no debuff when awakened. World 5 uses blood fragments. World 2
elements each have a custom four-move set. Their X moves mark
affected enemies for four seconds, making them take 35% more damage; follow
with V moves to cash in on the setup. Use the world tabs to choose elements
from any unlocked roster; unlocking elements and awakening moves uses that
element's home-world currency. Unlocked elements can be equipped in any
unlocked world. Off-world elements have 10% lower health, damage, defense,
movement speed, and attack speed; higher-world elements instead deal 10% more
damage in lower worlds while their other stats are reduced by 10%. Progress,
currencies, and each world's current depth are saved in browser storage, and
upgrade levels are shared between worlds. Enemies have a 20% chance to drop a
spirit, while minibosses and awakened bosses always drop one. Each spirit grants
25% movement speed; capacity starts at four and Spirit Snagger adds one slot
per level. HyperSpirit adds 6% damage per level for each collected spirit.
Floating damage counters show regular damage in red and the spirit damage
bonus in blue.
Aquatic fragments are blue, volcanic
fragments orange, astral fragments cyan, and blood fragments red. Elements
normally have a themed
10% buff and 10% debuff;
awakened and inherently unawakenable elements have a 20% buff, except the
three-stage elements in Worlds 4 and 5, which gain a 30% buff and no debuff
when awakened.
Regular rooms may include 24-second survival trials with enemy waves, rift
surges with faster enemies and bonus fragments, or recovery shrines. Foes vary
between stalkers, skirmishers, brutes, Splitters (blue enemies that split into
two smaller foes when defeated), Summoners (green enemies that call in up to
three minions), and Long Reach (purple enemies that kite and fire from range).
Minibosses include Joltbolt (very fast), Unmovable Object (slow and tanky), and
The Strongest Blade (high damage); awakened bosses have ravager, warden, or
tempest variants. The top-left
room label shows the active modifier or encounter type. Rooms can carry one of
19 debuff modifiers: Corrupted Star (-10% damage), Astral Ward (-10% defense),
Fleetfoot (-10% movement speed), Rapid Orbit (-10% attack speed), Glass Resolve
(+20% damage taken), Ironhide (+25% enemy health), Frenzied Foes (+20% enemy
speed), Bloodthirst (+20% enemy contact damage), Shattered Time (-20%
invulnerability duration), Fragment Tax (-30% fragments), Withering Veil
(-50% healing), Null Regeneration (suppressed regeneration), Venom Haze (3
damage per second), Crowded Depth (+2 enemies), Distant Shards (-50% pickup
range), Colossus Curse (+20% enemy size), Crushing Gravity (-20% movement
speed), Dull Edge (-15% damage), and Cracked Guard (-15% defense).
The Momentum upgrade builds bonus damage from landed hits and resets when you
take damage.
During a run, the SYSTEM panel shows your total upgrade levels; press `U` to
view upgrade names and levels.

Launch: [`dungeoncrawlers/index.html`](dungeoncrawlers/index.html)

### Orb Trading

A collection and market game centered on gacha-style orb pulls. Compare rarity
odds, build an inventory, trade for higher-rarity finds, and explore additional
market and progression systems. Collection data is saved in the browser.

Launch: [`orb-trading/index.html`](orb-trading/index.html)

### Shape Portal Maze

A compact maze exploration prototype. Move through enclosed rooms and use
portals to navigate loops, reach new areas, and find the end of the route.

Launch: [`shapeportals/index.html`](shapeportals/index.html)

### ShapeFighters

Choose a shape and one of four elements, then take turns battling rival shapes.
Your first shape and element are free; earn coins in battles to unlock the
other shapes and elements, buy auras, and unlock two +25-all-stat evolutions
for each shape. Progress is saved in the browser.

Launch: [`shapefighters/index.html`](shapefighters/index.html)

### Account System

A lightweight browser-based player account manager that supports sign-up,
log-in, logout, and local profile persistence for the project hub. Accounts are
stored in localStorage so the system works without a backend. Accounts using
a certain email will receive client-side admin progression tools
in supported games. These local tools are not secure authentication; game
progress and account data can be changed through the browser.

Launch: [`account-system.html`](account-system.html)

## Project Notes

- Each project is a standalone browser experience with its own entry page and
	game code.
- Most projects use plain HTML, CSS, and JavaScript; some keep their gameplay in
	a single page, while others split it across files.
- There is no shared package manager or build configuration at the repository
	root.
- Browser support, controls, and saved progress vary between projects.
