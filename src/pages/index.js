// SPDX-FileCopyrightText: 2026 XboxEmulationHub Dev Team
// SPDX-License-Identifier: AGPL-3.0

import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import { faDiscord } from '@fortawesome/free-brands-svg-icons';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faBookOpen,
  faGamepad,
} from '@fortawesome/free-solid-svg-icons';
import Icon from '@site/src/components/Icon';

import styles from './index.module.css';

const discordServers = [
  { name: 'Xbox Emulation Hub', invite: 'WCmxvvxHqu' },
  { name: 'Xbox Development Hub', invite: '6JkNvWh8YV' },
  { name: 'Revives Community Server', invite: 'dcVzMaCJZ4' },
];

export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}
      wrapperClassName={styles.homeLayout}>
      <main className={`container ${styles.home}`}>
        <header className={styles.header}>
          <h1>{siteConfig.title}</h1>
          <p>For Xbox One and Xbox Series X|S.</p>
        </header>

        <div className={styles.cards}>
          <Link
            className={`${styles.card} ${styles.guideCard}`}
            to="/docs/intro">
            <h2>
              <Icon icon={faBookOpen} />
              Guides
            </h2>
            <p>Set up Dev Mode, configure emulators, or build Xbox apps.</p>
            <span className={styles.action}>
              <span className={styles.actionLabel}>Browse guides</span>
              <Icon icon={faArrowRight} />
            </span>
          </Link>

          <Link
            className={styles.card}
            href="https://emulationrevival.github.io/">
            <h2>
              <Icon icon={faGamepad} />
              Emulation Revival
            </h2>
            <p>Emulators, apps, and game ports.</p>
            <span className={styles.action}>
              <span className={styles.actionLabel}>Browse the library</span>
              <Icon icon={faArrowUpRightFromSquare} />
            </span>
          </Link>

          <section className={styles.card} aria-labelledby="discord-heading">
            <h2 id="discord-heading">
              <Icon icon={faDiscord} />
              Discord
            </h2>
            <ul className={styles.serverList} role="list">
              {discordServers.map(({ name, invite }) => (
                <li key={invite}>
                  <Link href={`https://discord.gg/${invite}`}>
                    {name} <Icon icon={faArrowUpRightFromSquare} size="0.875em" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </Layout>
  );
}
