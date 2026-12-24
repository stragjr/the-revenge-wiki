import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import MinecraftSkinViewer from '@site/src/components/MinecraftSkinViewer/MinecraftSkinViewer';
import {members, type Link as ArticleLink} from '@site/src/data/members';
import {memberSkins} from '@site/src/data/skins';
import styles from './MemberProfile.module.css';

const EMPTY = <p className={styles.empty}>Not yet documented.</p>;

function Links({links}: {links: ArticleLink[]}): ReactNode {
  return <ul>{links.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>;
}

export default function MemberProfile({slug}: {slug: string}): ReactNode {
  const m = members.find((x) => x.slug === slug);
  if (!m) throw new Error(`No member "${slug}" in src/data/members.ts`);
  const [primary, ...secondary] = m.combatSpecialities;

  return (
    <>
      <header className={styles.header}>
        <MinecraftSkinViewer key={m.slug} username={m.username} skin={memberSkins[m.username]} />
        <div className={styles.info}>
          <Heading as="h1" className={styles.name}>{m.username}</Heading>
          <p className={styles.chips}>
            <span className={styles.role}>{m.role}</span>
            {m.extraRole && <span>{m.extraRole}</span>}
            <span>{m.status}</span>
          </p>
          <Heading as="h2" id="biography">Biography</Heading>
          <p>{m.biography}</p>
        </div>
      </header>

      <Heading as="h2" id="combat">Combat</Heading>
      <dl className={styles.facts}>
        <div><dt>Primary speciality</dt><dd>{primary ?? 'Not yet documented'}</dd></div>
        <div><dt>Signature style</dt><dd>{m.signatureStyle ?? 'Not yet documented'}</dd></div>
      </dl>
      {secondary.length > 0 && (
        <>
          <Heading as="h3" id="secondary">Secondary specialities</Heading>
          <ul>{secondary.map((s) => <li key={s}>{s}</li>)}</ul>
        </>
      )}
      <Heading as="h3" id="combat-articles">Combat articles</Heading>
      <Links links={m.combatArticles} />

      <Heading as="h2" id="equipment">Equipment</Heading>
      <Heading as="h3" id="weapons">Weapons and enchantments</Heading>
      {m.weapons.length === 0 ? EMPTY : (
        <ul className={styles.weapons}>
          {m.weapons.map((w, i) => (
            <li key={i}>
              <span>{w.type}</span>
              <strong>{w.to ? <Link to={w.to}>{w.name ?? 'View entry'}</Link> : (w.name ?? 'Unnamed')}</strong>
              <small>{w.enchantments ?? 'Enchantments not yet documented'}</small>
            </li>
          ))}
        </ul>
      )}
      <Heading as="h3" id="armour">Armour</Heading>
      {m.armour.length === 0 ? EMPTY : <ul>{m.armour.map((a) => <li key={a}>{a}</li>)}</ul>}

      <Heading as="h2" id="achievements">Achievements and records</Heading>
      {m.achievements.length === 0 ? EMPTY : (
        <ul>
          {m.achievements.map((a) => (
            <li key={a.text}>{a.text} {a.reported && <span className={styles.reported}>Owner-reported</span>}</li>
          ))}
        </ul>
      )}
      {m.achievements.some((a) => a.reported) && (
        <p className={styles.empty}>Owner-reported figures have not been independently verified.</p>
      )}

      <Heading as="h2" id="related">Related articles</Heading>
      <Links links={[...m.related, {label: 'Members directory', to: '/wiki/members'}]} />
    </>
  );
}
