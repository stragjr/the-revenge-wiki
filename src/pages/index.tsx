import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import PixelIcon, {type IconName} from '@site/src/components/PixelIcon';
import styles from './index.module.css';

const SECTIONS: {icon: IconName; title: string; text: string; to: string}[] = [
  {icon: 'crown', title: 'Faction & Leadership', text: 'Who we are and who leads us.', to: '/wiki/faction/leadership'},
  {icon: 'members', title: 'Members', text: 'The roster of The Revenge.', to: '/wiki/members/iampeakmc'},
  {icon: 'sword', title: 'PvP Combat Styles', text: 'The techniques we fight with.', to: '/wiki/combat/orbital-lancing'},
  {icon: 'mace', title: 'Legendary Weapons', text: 'The arsenal and its stories.', to: '/wiki/weapons/legendary-arsenal'},
  {icon: 'circuit', title: 'Technology', text: 'The systems behind the faction.', to: '/wiki/technology/orbitalstrikes'},
  {icon: 'book', title: 'Faction History', text: 'The archive of what happened.', to: '/wiki/faction/history'},
];

const FEATURED = [
  {tag: 'Combat Style', title: 'Orbital Lancing', to: '/wiki/combat/orbital-lancing'},
  {tag: 'Combat Style', title: 'Wind Burst Macing', to: '/wiki/combat/wind-burst-macing'},
  {tag: 'Technology', title: 'Orbitalstrikes', to: '/wiki/technology/orbitalstrikes'},
  {tag: 'Weapon', title: 'Kebab Stick', to: '/wiki/weapons/kebab-stick'},
];

export default function Home(): ReactNode {
  return (
    <Layout title="Home" description="The Official Paradox SMP Faction Encyclopedia.">
      <header className={styles.hero}>
        <div className={styles.stars} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.stamp}>Faction Archive · Paradox SMP</p>
          <Heading as="h1" className={styles.title}>THE REVENGE</Heading>
          <p className={styles.subtitle}>The Official Paradox SMP Faction Encyclopedia.</p>
          <p className={styles.description}>
            Explore The Revenge's members, combat styles, legendary weapons, technology and history.
          </p>
          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/wiki">Wiki Explorer</Link>
            <Link className="button button--secondary button--outline button--lg" to="/wiki/combat/orbital-lancing">Combat Styles</Link>
          </div>
        </div>
        <div className={styles.terrain} aria-hidden="true" />
      </header>

      <main>
        <section className="container margin-vert--xl">
          <Heading as="h2" className={styles.sectionTitle}>Explore the archive</Heading>
          <div className={styles.grid}>
            {SECTIONS.map((s) => (
              <Link key={s.to} to={s.to} className={styles.card}>
                <PixelIcon name={s.icon} />
                <Heading as="h3">{s.title}</Heading>
                <p>{s.text}</p>
                <span className={styles.more}>Open file →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="container margin-bottom--xl">
          <Heading as="h2" className={styles.sectionTitle}>Featured articles</Heading>
          <div className={styles.featured}>
            {FEATURED.map((f) => (
              <Link key={f.to} to={f.to} className={styles.article}>
                <span>{f.tag}</span>
                <Heading as="h3">{f.title}</Heading>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
