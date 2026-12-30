// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts
/*
If you want to add custom formats, create a file in this folder named: "custom-formats.ts"

Paste the following code into the file and add your desired formats and their sections between the brackets:
--------------------------------------------------------------------------------
// Note: This is the list of formats
// The rules that formats use are stored in data/rulesets.ts

export const Formats: FormatList = [
];
--------------------------------------------------------------------------------

If you specify a section that already exists, your format will be added to the bottom of that section.
New sections will be added to the bottom of the specified column.
The column value will be ignored for repeat sections.
*/

export const Formats: import('../sim/dex-formats').FormatList = [
	{
		section: "S/V Singles",
	},
	{
		name: "[Gen 9] Random Battle",
		desc: `Randomized teams of Pok&eacute;mon with sets that are generated to be competitively viable.`,
		mod: 'gen9',
		team: 'random',
		bestOfDefault: true,
		ruleset: ['PotD', 'Obtainable', 'Species Clause', 'HP Percentage Mod', 'Cancel Mod', 'Sleep Clause Mod', 'Illusion Level Mod'],
	},
	{
		section: "Gen 6 Legacy Formats"
	},
	{
		name: "[Gen 6] XYL BSS",
		desc: "Battle Spot Singles-style battles using the regional dex from the X & Y Legacy changes (pick 6, bring 3)",
		mod: 'gen6legacy',
		gameType: 'singles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Kalos Pokedex', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 6] XYL VGC",
		desc: "VGC-style double battles using the regional dex from the  X & Y Legacy changes (pick 6, bring 4)",
		mod: 'gen6legacy',
		gameType: 'doubles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Kalos Pokedex', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 6] XYL National BSS",
		desc: "Battle Spot Singles-style battles using the national dex from the X & Y Legacy changes (pick 6, bring 3)",
		mod: 'gen6legacy',
		gameType: 'singles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 6] XYL National VGC",
		desc: "VGC-style double battles using the national dex from the  X & Y Legacy changes (pick 6, bring 4)",
		mod: 'gen6legacy',
		gameType: 'doubles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	// TODO: check with Aero on the exact banlists here
	// obviously, in a tournament format this is fine, but for ladder it's a no-go
	{
		name: "[Gen 6] XYL National Unrestricted BSS",
		desc: "Battle Spot Singles-style battles using the national dex from the X & Y Legacy changes (pick 6, bring 3)",
		mod: 'gen6legacy',
		gameType: 'singles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: [],
	},
	{
		name: "[Gen 6] XYL National Unrestricted VGC",
		desc: "VGC-style double battles using the national dex from the  X & Y Legacy changes (pick 6, bring 4)",
		mod: 'gen6legacy',
		gameType: 'doubles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: [],
	},
	{
		section: "Gen 4 Legacy Formats"
	},
	{
		name: "[Gen 4] PtL BSS",
		desc: "Battle Spot Singles-style battles using the Platinum Legacy changes (pick 6, bring 3)",
		mod: 'gen4legacy',
		gameType: 'singles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 4] PtL VGC",
		desc: "VGC-style double battles using the Platinum Legacy changes (pick 6, bring 4)",
		mod: 'gen4legacy',
		gameType: 'doubles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 4] PtL Sinnoh BSS",
		desc: "Battle Spot Singles-style battles using the Platinum Legacy changes (pick 6, bring 3)",
		mod: 'gen4legacy',
		gameType: 'singles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Sinnoh Pokedex', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 4] PtL Sinnoh VGC",
		desc: "VGC-style double battles using the Platinum Legacy changes (pick 6, bring 4)",
		mod: 'gen4legacy',
		gameType: 'doubles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Sinnoh Pokedex', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 4] HGSSL BSS",
		desc: "Battle Spot Singles-style battles using Johto dex with the Platinum Legacy changes (pick 6, bring 3)",
		mod: 'gen4legacy',
		gameType: 'singles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Johto Pokedex', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 4] HGSSL VGC",
		desc: "VGC-style double battles using the Johto dex with the Platinum Legacy changes (pick 6, bring 4)",
		mod: 'gen4legacy',
		gameType: 'doubles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Johto Pokedex', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: ['Restricted Legendary'],
	},
	{
		name: "[Gen 4] PtL Unrestricted BSS",
		desc: "Battle Spot Singles-style battles using the Platinum Legacy changes (pick 6, bring 3)",
		mod: 'gen4legacy',
		gameType: 'singles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: [],
	},
	{
		name: "[Gen 4] PtL Unrestricted VGC",
		desc: "VGC-style double battles using the Platinum Legacy changes (pick 6, bring 4)",
		mod: 'gen4legacy',
		gameType: 'doubles',
		searchShow: true,
		bestOfDefault: true,
		rated: false,
		ruleset: ['Obtainable', 'Team Preview', 'Species Clause', 'Nickname Clause', 'Item Clause = 1', 'Adjust Level Down = 50', 'Picked Team Size = Auto', 'Cancel Mod'],
		banlist: [],
	},
];
