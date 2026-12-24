import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import type {Member} from '@site/src/data/members';
import Portrait from './Portrait';
import styles from './MemberCard.module.css';

export default function MemberCard({member}: {member: Member}): ReactNode {
  return (
    <article className={member.leadership ? `${styles.card} ${styles.leader}` : styles.card}>
      {member.leadership && <span className={styles.badge}>★ Leadership</span>}
      <Portrait member={member} />
      <Heading as="h2" id={member.slug} className={styles.name}>{member.username}</Heading>
      <p className={styles.role}>{member.role}</p>
      <p className={styles.speciality}>{member.combatSpecialities[0] ?? 'Speciality not yet documented'}</p>
      <p>{member.description}</p>
      <Link className="button button--primary button--block" to={`/wiki/members/${member.slug}`}>
        View Profile
      </Link>
    </article>
  );
}
