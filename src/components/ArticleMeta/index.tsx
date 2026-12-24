import type {ReactNode} from 'react';
import styles from './styles.module.css';

type Status = 'owner' | 'reported' | 'pending';

const STATUS: Record<Status, string> = {
  owner: 'Provided by the faction owner',
  reported: 'Includes player-reported figures',
  pending: 'Information pending',
};

/** The metadata strip under every article title. */
export default function ArticleMeta({category, status, specialist}: {
  category: string;
  status: Status;
  specialist?: string;
}): ReactNode {
  return (
    <dl className={styles.meta}>
      <div><dt>Category</dt><dd>{category}</dd></div>
      {specialist && <div><dt>Specialist</dt><dd>{specialist}</dd></div>}
      <div className={styles[status]}><dt>Status</dt><dd>{STATUS[status]}</dd></div>
    </dl>
  );
}
