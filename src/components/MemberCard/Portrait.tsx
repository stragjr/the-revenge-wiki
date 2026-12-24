import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type {Member} from '@site/src/data/members';
import styles from './MemberCard.module.css';

/** The member's image, or a neutral block placeholder (never an invented skin). */
export default function Portrait({member}: {member: Member}): ReactNode {
  const src = useBaseUrl(member.profileImage ?? '');
  return (
    <div className={styles.portrait}>
      {member.profileImage ? (
        <img src={src} alt={`Minecraft skin of ${member.username}`} />
      ) : (
        <svg viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label={`No skin image yet for ${member.username}`}>
          <path fill="currentColor" d="M4 1h8v7H4zM4 9h8v7H9v-3H7v3H4zM1 9h2v6H1zM13 9h2v6h-2z" />
          <text x="8" y="6.4" textAnchor="middle">{member.username[0].toUpperCase()}</text>
        </svg>
      )}
    </div>
  );
}
