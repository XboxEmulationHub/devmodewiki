// SPDX-FileCopyrightText: 2026 XboxEmulationHub Dev Team
// SPDX-License-Identifier: AGPL-3.0

import { translate } from '@docusaurus/Translate';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import Icon from '@site/src/components/Icon';

export default function IconExternalLink({ width = 13.5, height = 13.5 }) {
  return (
    <Icon
      icon={faArrowUpRightFromSquare}
      width={width}
      height={height}
      className="wiki-external-link-icon"
      role="img"
      aria-hidden={false}
      aria-label={translate({
        id: 'theme.IconExternalLink.ariaLabel',
        message: '(opens in new tab)',
        description: 'The ARIA label for the external link icon',
      })}
    />
  );
}
