import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {members} from './src/data/members';

// To add an article: create the Markdown file, then list its id (path without .md) here.
const category = (label: string, items: string[]) => ({
  type: 'category' as const,
  label,
  collapsed: false,
  items,
});

const sidebars: SidebarsConfig = {
  wiki: [
    category('Getting Started', ['getting-started/introduction', 'getting-started/about']),
    category('Faction', [
      'faction/leadership', 'faction/structure', 'faction/history', 'faction/alliances-and-rivalries',
    ]),
    {
      ...category('Members', [
      ...members.map((m) => `members/${m.slug}`),
      'members/Vodey',
    ]),
      link: {type: 'doc' as const, id: 'members/index'},
    },
    category('PvP Combat', [
      'combat/orbital-lancing', 'combat/wind-burst-macing', 'combat/mace-pvp', 'combat/general-techniques',
    ]),
    category('Weapons', [
      'weapons/legendary-arsenal', 'weapons/kebab-stick', 'weapons/minecraft-pvp-master',
      'weapons/command-block', 'weapons/tridents',
    ]),
    category('Technology', ['technology/orbitalstrikes']),
    category('Reference', ['reference/terminology', 'reference/glossary', 'reference/changelog']),
  ],
};

export default sidebars;
