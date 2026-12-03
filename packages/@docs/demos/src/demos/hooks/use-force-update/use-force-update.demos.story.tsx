import { visualCheck } from '../../../../../../../.storybook/visual-check';
import { renderDemo } from '../../../render-demo';
import * as demos from './index';

export default { title: 'useForceUpdate' };

export const Demo_usage = {
  parameters: { ...visualCheck({ disable: true }) },
  name: '⭐ Demo: usage',
  render: renderDemo(demos.usage),
};
