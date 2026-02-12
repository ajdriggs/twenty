import { RGBA } from '@ui/theme/constants/Rgba';

// Octav CRM — Navy-tinted shadows on #091018 base
/* eslint-disable twenty/no-hardcoded-colors */
export const BOX_SHADOW_DARK = {
  color: RGBA('#091018', 0.6),
  light: `0px 2px 4px 0px ${RGBA(
    '#091018',
    0.08,
  )}, 0px 0px 4px 0px ${RGBA('#091018', 0.12)}`,
  strong: `2px 4px 16px 0px ${RGBA(
    '#091018',
    0.24,
  )}, 0px 2px 4px 0px ${RGBA('#091018', 0.12)}`,
  underline: `0px 1px 0px 0px ${RGBA('#091018', 0.32)}`,
  superHeavy: `2px 4px 16px 0px ${RGBA(
    '#091018',
    0.16,
  )}, 0px 2px 4px 0px ${RGBA('#091018', 0.06)}`,
};
