/**
 * MIT License
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

// TODO: When we add translations, move the Back label to the locale files
// and render the arrow in CSS so we can use Docusaurus's built-in menu.

import Translate from '@docusaurus/Translate';
import { useThemeConfig } from '@docusaurus/theme-common';
import { useNavbarSecondaryMenu } from '@docusaurus/theme-common/internal';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import Icon from '@site/src/components/Icon';

export default function NavbarMobileSidebarSecondaryMenu() {
  const { navbar } = useThemeConfig();
  const { hide, content } = useNavbarSecondaryMenu();

  return (
    <>
      {navbar.items.length > 0 && (
        <button className="clean-btn navbar-sidebar__back" type="button" onClick={hide}>
          <Icon icon={faArrowLeft} size="0.875em" />{' '}
          <Translate id="theme.navbar.mobileSidebarSecondaryMenu.backButtonLabel">
            Back to main menu
          </Translate>
        </button>
      )}
      {content}
    </>
  );
}
