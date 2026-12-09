// SPDX-FileCopyrightText: 2026 XboxEmulationHub Dev Team
// SPDX-License-Identifier: AGPL-3.0

import { config } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

config.autoAddCss = false;

export default function Icon({ icon, size, width, height, style, ...props }) {
  const iconStyle = { width: width ?? size, height: height ?? size, ...style };
  return <FontAwesomeIcon icon={icon} style={iconStyle} {...props} />;
}

export function createThemeIcon(icon, size) {
  return function ThemeIcon(props) {
    return <Icon icon={icon} size={size} {...props} />;
  };
}
