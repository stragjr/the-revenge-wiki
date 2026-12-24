import type {ReactNode} from 'react';

// Original 8x8 pixel art. "#" is filled, "+" is the highlight colour.
const ICONS = {
  crown: ['........', '#..##..#', '##.##.##', '########', '#+#++#+#', '########', '########', '........'],
  members: ['.##..++.', '.##..++.', '........', '####++++', '####++++', '####++++', '#..#+..+', '........'],
  sword: ['......++', '.....+++', '....+++.', '#..+++..', '.#+++...', '..##....', '.#.##...', '#.......'],
  mace: ['....#.#.', '...####.', '..##++##', '...#++#.', '..#####.', '..#..#..', '.#......', '#.......'],
  circuit: ['#..#..#.', '########', '.#++++#.', '##+##+##', '.#+##+#.', '##++++##', '########', '.#..#..#'],
  book: ['.######.', '##++++#.', '##+##+#.', '##++++#.', '##++++#.', '#######.', '#++++++.', '.######.'],
} as const;

export type IconName = keyof typeof ICONS;

export default function PixelIcon({name, size = 40}: {name: IconName; size?: number}): ReactNode {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">
      {ICONS[name].flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === '.' ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1"
              fill={cell === '+' ? 'var(--rv-accent-2)' : 'var(--rv-accent)'} />
          ),
        ),
      )}
    </svg>
  );
}
