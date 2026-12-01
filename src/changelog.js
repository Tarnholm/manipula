// In-app changelog — surfaced as a dismissible "What's new" banner after an
// auto-update (keyed on the running app version vs the last-seen version in
// localStorage). Newest first; keep entries short and user-facing. When you
// ship a notable version, add an entry here for it.
const CHANGELOG = [
  { version: "0.48.0", notes: [
    "New DisableSkirmisherWedge global (Mod Info → Globals). Set it to 1 or Y and a unit with skirmish mode (a missile weapon that is not a precursor) never gets the wedge formation, not even from its specialty. In game such a unit starts the battle in wedge and has no button to leave it. Units with precursor javelins and melee units keep wedge. Blank / 0 = off. On the RIS roster, 1 removes wedge from 17 javelin cavalry entries (Oscan, Venetic, Thracian noble, Scythian medium, Indian cavalry and others, with their AoR, merc and horde copies) and changes nothing else.",
  ] },
  { version: "0.47.0", notes: [
    "Export now also writes the RR Turbo copy of the unit file next to the normal one: export_descr_unit_turbo_HHMM.txt beside export_descr_unit_HHMM.txt. Copy both into the mod: the first as export_descr_unit.txt, the second as export_descr_unit_turbo.txt. The Turbo copy is the same file with RR Turbo's own changes applied (today: the AI recruits AoR units at half priority, recruit_priority_offset -50 instead of -100). Do not copy the normal file over export_descr_unit_turbo.txt: that removes RR Turbo's changes.",
  ] },
  { version: "0.46.0", notes: [
    "New RoundedUnitCosts global (Mod Info → Globals). Set it to 1 or Y and every cost on a unit's stat_cost line is rounded to the nearest 10 denarii: 743 becomes 740, and an exact 5 rounds up, so 735 becomes 740. That covers price, upkeep, the weapon and armour upgrade costs and the custom battle cost; recruitment turns are not touched, and a cost below 5 (such as a weapon upgrade cost of 1) is left as it is. Blank / 0 = off, the previous behaviour. On the RIS roster, 1 changes the stat_cost line of every entry and nothing else.",
  ] },
  { version: "0.45.0", notes: [
    "Units with a ranged and a melee attack now show the melee charge bonus on both weapons in game (the ranged weapon's own charge bonus is never used). This is applied after pricing, so no unit's cost changes. On the RIS roster this changes the stat_pri charge of 863 entries.",
    "cantabrian_circle now goes to cavalry (Mounted and Mounted Missile) whose missiles are not precursors, at the culture's \"Cantabrian min class\" as before. Previously it went to every Mounted Missile unit. On the RIS roster, 65 javelin cavalry entries with a no-precursor specialty (Campanian, Oscan, Messapian cavalry, …) gain it, and none lose it. A unit whose Precursor toggle is set to On does not get it.",
    "New DisableGeneralWedge global (Mod Info → Globals). Set it to 1 or Y and general units no longer get the wedge formation, unless their specialty gives them wedge. The AI kept wedging its generals into the enemy line and losing them. Blank / 0 = off. On the RIS roster, 1 removes wedge from 65 general entries and changes nothing else.",
    "Core Data → Specialties: the special ability dropdowns now list every ability the builder understands. The new ones override whatever the unit would otherwise get: screeching_women, druid, warcry and cantabrian_circle (the unit's special-ability button), power_charge, command, hide_long_grass, hide_improved_forest, the formations wedge, schiltrom, shield_wall, testudo and phalanx, hardy (exactly hardy, whatever the culture's fatigue), and not_hardy, which removes any hardy level. Abilities from Specialty 2 are combined with Specialty 1's, so a unit can carry up to six.",
  ] },
  { version: "0.44.0", notes: [
    "Sync: if the project folder ends up \"not on a branch\" (shown as HEAD · no upstream — usually a Pull that was cut off when Manipula closed), Commit + Push no longer fails with \"You are not currently on a branch\". It moves your commits back onto main on top of teammates' newer commits, pushes, and reloads the project. A red banner in the Sync panel explains the state and has a Repair + push button.",
    "If your commits clash with a teammate's newer ones, nothing is lost: they are uploaded to GitHub as a rescue/… branch for a teammate to merge, and kept locally as a manipula-rescue-… branch.",
    "While not on a branch, the \"remote has commits you haven't pulled\" warnings now work again (they were silently skipped before).",
  ] },
  { version: "0.43.0", notes: [
    "EDU Builder → Units: a value in a unit's \"rec priority\" column now becomes its recruit_priority_offset, overriding the Quality class \"Recruitment Priority\" (Core Data → Quality Classes). A blank cell still uses the class value, so units with nothing entered are unchanged. AoR and Merc entries still use aor_default_rec_priority.",
    "The \"Sync rec priority from Quality\" button is replaced by \"Clear rec priority\", which blanks the column on every unit so they all go back to their class value (undoable). The warning about a unit's rec priority differing from its class is gone, since a different value is now an intentional override.",
  ] },
  { version: "0.42.0", notes: [
    "Core Data → Weapons: new \"Per-Weapon Cost\" column (default 1). It multiplies the part of a unit's recruitment price that the weapon adds: 0.8 on a weapon whose share of the price is 100 makes that share 80. It works for both primary and secondary weapons. For missile units it scales the ranged part of the price, which the ranged weapon and the projectile share.",
    "Core Data → Projectiles: new \"Per-Projectile Cost\" column (default 1), the same for projectiles. For example, Stone bullet at 0.8 takes 20% off the ranged part of every slinger's price. Upkeep and custom-battle cost follow the price. The existing \"Cost\" columns are unchanged and still feed elephant/chariot/engine prices and weapon upgrade cost.",
  ] },
  { version: "0.41.0", notes: [
    "Core Data → Weapons: the vs horse / vs elephant / vs chariot / vs camel values now go into mount_effect exactly as typed. Previously they were scaled by MeleeFraction whenever the unit had a secondary weapon — a secondary weapon's value was multiplied by 0.25, so you had to type 12 to get +3. Now 3 gives +3, added on top of the specialty, dwelling, mount and special-mount values as before.",
    "New MeleeFractionImpactingTerrainEffect global (Mod Info → Globals). Set it to 0 and the terrain bonuses (scrub / sand / forest / snow) of a unit with a secondary weapon stop being blended by MeleeFraction: both weapons' values count in full, so a secondary spear's −4 forest is −4, not −1. Blank / 1 = on, the previous behaviour.",
  ] },
  { version: "0.40.0", notes: [
    "New ShipNonScaling global (Mod Info → Globals). Set it to 1 or Y and every ship entry gets the non_scaling attribute and a crew of 1 man, while still being priced and upkept on its real \"Men per ship\" crew (6 in stock data) — so ship costs do not move. Blank / 0 = off, the previous behaviour.",
    "New docs/GLOBALS.md documents every Mod Info global: what reads it, what changes in the EDU when you change it, and which ones are currently inert (including the ones Validate still demands a value for).",
  ] },
  { version: "0.39.0", notes: [
    "Units editor: the Specialty column now reads Specialty1, with a new Specialty2 column beside it. Specialty2 is blank by default and layers over Specialty1 — blank cells leave Specialty1's values alone (so the two combine, e.g. Very Hardy + Swim), filled cells override it where they contradict. Special abilities from both are combined rather than replaced.",
    "Every dropdown cell now has a \"Clear Cell\" entry pinned at the top of the list — one click empties the cell. Typing and pressing Enter still picks the first match, so nothing gets cleared by accident.",
    "New ArmorSoftCap / ArmorSoftCapMdf globals (Mod Info → Globals). With cap 15 and mdf 0.5, every armour point above 15 counts for half — a raw 19 becomes 17, and the unit is priced as a 17-armour unit because the taper is applied before costing. Both must carry a value; blank (the default) leaves armour untouched.",
  ] },
  { version: "0.38.0", notes: [
    "Core Data → Cultures: new \"Horde upk cost mdf\" column (after Cav upk cost mdf) multiplies the upkeep of horde units of that culture — both v0.7.0 Horde entries and units flagged \"horde unit\". Set it to 0 for free horde upkeep; blank leaves upkeep unchanged.",
    "Core Data → Cultures: new \"Inf CB cost mdf\" and \"Cav CB cost mdf\" columns multiply the custom-battle cost of that culture's infantry (foot / foot missile) and cavalry (mounted / mounted missile) respectively. Recruitment price and upkeep are untouched; blank = 1.",
    "The culture \"Secondary HP\" bonus no longer applies to elephant and chariot units (special mounts marked \"Is Elephant\" and the Chariot category) — it was inflating the animal/vehicle hit points rather than the crew's. Other land units are unchanged.",
  ] },
  { version: "0.37.0", notes: [
    "Recruitment cost is now tunable from Mod Info → Globals: UnitCostExponential (default 0.8) flattens the cost curve as units get pricier, and UnitCostModifier (default 1.98) offsets that reduction. Defaults reproduce the previous hardcoded values, so nothing changes until you tune them (Case 183).",
    "New CavBGSkirmish global (Mod Info → Globals) controls whether general / cavalry-bodyguard units emit \"class skirmish\". Default 0 keeps the prior behaviour; set non-zero to switch it on.",
    "Units editor: new \"Class Override\" dropdown next to Category (missile / light / heavy / spear) forces the EDU class line regardless of the auto-derived class — handy for steering AI behaviour. Blank = auto. \"spear\" emits the engine's spearmen class.",
    "Core Data → Cultures: new \"Secondary HP\" column adds a flat secondary-HP bonus to every land unit of that culture (e.g. Roman +2 turns a 7 into a 9). Ships are unaffected; blank leaves units unchanged.",
  ] },
  { version: "0.36.116", notes: [
    "AOR lines no longer double-gate when the unit carries an aor_tier_N alias. Those aliases already expand to the full gov/colony-tier cap in the EDB, so the tool now omits its own \"gov_tier_1 and not ... and not colony_tier_N\" suffix (and the gov_tier_1 clause) when one is present: aor_tier_1, aor_tier_2, or aor_tier_3. Lines without one of those aliases still get the cap as before.",
  ] },
  { version: "0.36.115", notes: [
    "Factional requires now has a \"Reforms excluded\" picker — emits \"not major_event\" on the factional player + AI lines, so a unit recruits until the reform fires and then gates out (the inverse of Reforms required).",
    "Fixed: the \"Custom requires / extras\" boxes wouldn't accept spaces — every keystroke was being normalized, stripping the trailing space before you could type the next word. They now hold your draft as-is while typing and only tidy up (trim + drop blank lines) when you click away.",
  ] },
  { version: "0.36.113", notes: [
    "AoR gov-tier cap now also caps colony tier, per canonical MIC tier: tier 1 → \"gov_tier_1 and not colony_tier_2\"; tier 2 → \"gov_tier_1 and not gov_tier_3 and not colony_tier_1\"; tier 3 or 4 → \"gov_tier_1 and not gov_tier_2 and not colony_tier_1\". (Tier 1 gets no gov_tier ceiling, only the colony cap.) Lines that already declare their own \"not gov_tier_N\" / \"not colony_tier_N\" ceiling are left untouched.",
  ] },
  { version: "0.36.112", notes: [
    "AoR gov-tier cap now scales with the unit's canonical MIC tier: tier 1 or 2 emit \"gov_tier_1 and not gov_tier_3\" (recruitable at gov tiers 1-2), tier 3 or 4 emit \"gov_tier_1 and not gov_tier_2\" (recruitable at gov tier 1 only). Previously every gov_tier_1 line capped at not gov_tier_3. Lines that already declare their own \"not gov_tier_N\" ceiling are still left untouched.",
  ] },
  { version: "0.36.111", notes: [
    "Units can now emit tattoo_color / hair_color / hair_style lines in the EDU. Fill the Tattoo Colour / Hair Colour / Hair Style boxes in the unit editor and they're written verbatim after the unit's ethnicity lines (vanilla ordering, e.g. barb naked fanatics). Useful for forcing a hair type on units with hair bands. Blank for the vast majority of units, which are unaffected.",
  ] },
  { version: "0.36.110", notes: [
    "AOR / regional recruit lines gated at gov_tier_1 now also emit \"not gov_tier_3\", so they stop being recruitable at the highest government tiers. Lines that already declare their own \"not gov_tier_N\" ceiling are left untouched.",
    "Fixed: typing into a \"Custom extras\" box hijacked each keystroke into the alias picker above it. Bare tokens are now only treated as aliases when they match a real alias name, so custom extras text stays put.",
  ] },
  { version: "0.36.109", notes: [
    "Fixed: EDB recruitment wasn't being read at all since 0.36.98 (a parser crash left every unit showing as \"not coded into EDB\" and the Current EDB panel empty). Recruitment editing works again.",
    "Import from EDB now refuses to run when zero recruit lines were parsed, so a failed EDB load can no longer wipe your project. If yours was wiped: the profiles _backups folder holds your last 8 units.json snapshots; the EDB itself was never touched.",
  ] },
  { version: "0.36.108", notes: [
    "VS-cavalry bonuses (vs horse / elephant / chariot / camel) are now clamped to ±50 instead of ±31, allowing stronger anti-cavalry stats in the EDU output.",
  ] },
  { version: "0.36.107", notes: [
    "Section header rows (the glowy yellow #FACTION dividers in Units / Armour tables) can now be selected with Ctrl/Shift+click and deleted via right-click → Delete, just like normal rows. Useful for cleaning up stale faction/culture markers without manually navigating around them.",
  ] },
  { version: "0.36.106", notes: [
    "Discipline calc was reading 'Training mdf' instead of 'Discipline mdf' from the unit's quality class — a copy-paste from the training formula directly below. Per RIS dev clarification: SoldierDiscipline = UnitDiscipline + QualClassDisciplineMdf + CultCategoryInf/CavDisciplineMdf. Some units may shift between low/normal/disciplined as a result.",
  ] },
  { version: "0.36.105", notes: [
    "Core Data tables (Recruitment Classes, Quality Classes, Cultures, etc.) now keep the first column pinned while you scroll right — no more losing the row anchor on wide tables. Errors / Warnings tables pin Unit too.",
    "New \"Hide empty cols\" toolbar button on tables where you can pick columns — one click drops every column where all rows are blank; click again to bring them back.",
    "Hardened cell-edit focus: the bug where you had to alt-tab out and back to type into a cell should be gone (or at least much rarer). Added OS-level window.focus(), extended retries to 160ms, and re-grabs the input when window focus returns.",
  ] },
  { version: "0.36.104", notes: [
    "Faction availability dropdown in the EDU Builder now offers M (mercenary) alongside Y — was Y-only before.",
  ] },
  { version: "0.36.103", notes: [
    "Watching for updates (double-click the version label) now truly auto-installs the update the moment it finishes downloading — no \"Restart and install\" click. If you have unsaved EDU edits it saves your project first so nothing is lost.",
  ] },
  { version: "0.36.97", notes: [
    "Roster Cost tab v2: per-faction average cost + best/worst value-for-money outliers.",
    "Units table now shows read-only computed columns: cost, upkeep, recruit priority, armour.",
    "New \"Sync rec priority from Quality\" button, plus a warning when a unit's rec priority diverges from its class.",
    "Added a test harness for the core ownership/parser logic.",
    "This \"What's new\" banner.",
  ] },
  { version: "0.36.96", notes: [
    "Roster Cost tab now actually appears in the EDU Builder.",
    "Factional recruit priority derives from the Quality class (all units of a class share it).",
  ] },
  { version: "0.36.95", notes: [
    "Double-click the version label to watch for updates every 5s until one appears (then it auto-installs).",
  ] },
  { version: "0.36.93", notes: [
    "Roster Cost tab: average/median unit cost + totals for six paste-in 20-unit armies.",
    "Startup pull reminder when the shared repo has commits you haven't pulled.",
  ] },
  { version: "0.36.91", notes: [
    "Detects missing models in the legacy bare-model coding pattern.",
  ] },
  { version: "0.36.90", notes: [
    "City-viewer civilian (peasant) models are no longer mis-flagged as orphan DMB types.",
  ] },
];

export default CHANGELOG;
export function changelogFor(version) {
  return CHANGELOG.find((e) => e.version === version) || null;
}
