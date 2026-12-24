import type {ReactNode} from 'react';
import MemberCard from '@site/src/components/MemberCard/MemberCard';
import {members} from '@site/src/data/members';
import styles from './MemberDirectory.module.css';

export default function MemberDirectory(): ReactNode {
  return (
    <div className={styles.grid}>
      {members.map((member) => <MemberCard key={member.slug} member={member} />)}
    </div>
  );
}
