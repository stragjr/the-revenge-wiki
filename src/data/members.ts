// The single source of member information. Edit this file to change the directory and profiles.
// Only add confirmed facts: leave a list empty and the site shows "Not yet documented".

export interface Link {
  label: string;
  to: string;
}

export interface Weapon {
  type: string;
  name?: string;
  enchantments?: string;
  to?: string;
}

export interface Achievement {
  text: string;
  /** Shows an "Owner-reported" label. */
  reported?: boolean;
}

export interface Member {
  username: string;
  /** File name in docs/members/ and the page address. */
  slug: string;
  role: string;
  extraRole?: string;
  /** Adds the leadership marker. */
  leadership: boolean;
  status: string;
  description: string;
  biography: string;
  /** The first entry is the primary speciality. */
  combatSpecialities: string[];
  signatureStyle?: string;
  combatArticles: Link[];
  weapons: Weapon[];
  armour: string[];
  achievements: Achievement[];
  related: Link[];
  /** Path under static/, for example "img/members/iampeakmc.png". */
  profileImage?: string;
}

const LEADERSHIP: Link = {label: 'Faction leadership', to: '/wiki/faction/leadership'};
const LANCING: Link = {label: 'Orbital Lancing', to: '/wiki/combat/orbital-lancing'};
const MACE: Link = {label: 'Mace PvP', to: '/wiki/combat/mace-pvp'};
const WIND: Link = {label: 'Wind Burst Macing', to: '/wiki/combat/wind-burst-macing'};

export const members: Member[] = [
  {
    username: 'iampeakmc',
    slug: 'iampeakmc',
    profileImage: 'img/members/iampeakmc.png',
    role: 'Faction Leader',
    extraRole: 'Paradox SMP Server Owner',
    leadership: true,
    status: 'Current member',
    description: 'Leader of The Revenge and the player behind Orbital Lancing.',
    biography:
      'iampeakmc leads The Revenge and owns the Paradox SMP server. Their signature style is Orbital Lancing, fought with the Netherite spear Kebab Stick.',
    combatSpecialities: [
      'Orbital Lancing', 'Spear combat', 'Elytra combat', 'Firework propulsion', 'Weapon switching', 'Sword PvP',
    ],
    signatureStyle: 'Orbital Lancing',
    combatArticles: [LANCING],
    weapons: [
      {type: 'Netherite Spear', name: 'Kebab Stick', enchantments: 'Maximum desirable enchantments', to: '/wiki/weapons/kebab-stick'},
      {type: 'God Sword', name: 'i am a minecraft pvp master', to: '/wiki/weapons/minecraft-pvp-master'},
      {type: 'God Axe', name: 'Command Block', to: '/wiki/weapons/command-block'},
      {type: 'God Mace', name: 'i am a minecraft pvp master', enchantments: 'Wind Burst III', to: '/wiki/weapons/minecraft-pvp-master'},
      {type: 'Trident', name: 'Trident 1', enchantments: 'Mending + Riptide III', to: '/wiki/weapons/tridents'},
      {type: 'Trident', name: 'Trident 2', enchantments: 'All good enchantments except Riptide', to: '/wiki/weapons/tridents'},
    ],
    armour: ['Full Netherite armour', "Exact visual copy of Spoke's Commander design"],
    achievements: [
      {text: 'Kebab Stick: 5 player kills', reported: true},
      {text: 'Kebab Stick: approximately 150 Endermen killed', reported: true},
    ],
    related: [LEADERSHIP, {label: 'Legendary Arsenal', to: '/wiki/weapons/legendary-arsenal'}, LANCING,
      {label: 'Orbitalstrikes', to: '/wiki/technology/orbitalstrikes'}],
  },
  {
    username: 'Kujo_Alisa',
    slug: 'kujo-alisa',
    profileImage: 'img/members/kujo-alisa.png',
    role: 'Co-leader',
    leadership: true,
    status: 'Temporarily away',
    description: 'Co-leader of The Revenge, specialising in Mace PvP.',
    biography: 'Kujo_Alisa is co-leader of The Revenge. Their combat speciality is Mace PvP.',
    combatSpecialities: ['Mace PvP'],
    combatArticles: [MACE],
    weapons: [],
    armour: [],
    achievements: [],
    related: [LEADERSHIP, MACE],
  },
  {
    username: 'wangatang_',
    slug: 'wangatang',
    profileImage: 'img/members/wangatang.png',
    role: 'Second-in-command',
    leadership: true,
    status: 'Current member',
    description: 'Second-in-command, known for advanced Elytra Mace combat.',
    biography:
      'wangatang_ is second-in-command of The Revenge, particularly skilled at Elytra Mace combat and known within the faction for advanced mace PvP ability.',
    combatSpecialities: ['Elytra Mace PvP', 'Wind Burst III'],
    combatArticles: [WIND, MACE],
    weapons: [],
    armour: [],
    achievements: [],
    related: [LEADERSHIP, WIND],
  },
];
