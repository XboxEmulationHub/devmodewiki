// SPDX-FileCopyrightText: 2026 XboxEmulationHub Dev Team
// SPDX-License-Identifier: AGPL-3.0

import clsx from 'clsx';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import Icon from '@site/src/components/Icon';

export default function IconEdit({ className, ...props }) {
  const classes = clsx('wiki-edit-icon', className);
  return <Icon icon={faPenToSquare} size={20} className={classes} {...props} />;
}
