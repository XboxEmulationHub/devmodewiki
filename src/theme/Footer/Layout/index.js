// SPDX-FileCopyrightText: 2026 XboxEmulationHub Dev Team
// SPDX-License-Identifier: AGPL-3.0

import Layout from '@theme-original/Footer/Layout';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import Icon from '@site/src/components/Icon';
import styles from './styles.module.css';

export default function FooterLayout({ style, links, copyright }) {
  const content = (links || copyright) && (
    <div className={styles.bar}>
      {links && (
        <details className={styles.links}>
          <summary>
            Site links
            <Icon icon={faChevronDown} className={styles.chevron} />
          </summary>
          {links}
        </details>
      )}
      {copyright && <div className={styles.credit}>{copyright}</div>}
    </div>
  );

  return <Layout style={style} copyright={content} />;
}
