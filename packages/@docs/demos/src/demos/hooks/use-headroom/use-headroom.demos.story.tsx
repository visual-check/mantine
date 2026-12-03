import { visualCheck } from '../../../../../../../.storybook/visual-check';
import { renderDemo } from '../../../render-demo';
import * as demos from './index';

export default { title: 'useHeadroom' };

export const Demo_usage = {
  name: '⭐ Demo: usage',
  render: renderDemo(demos.usage),
};

export const Demo_callbacks = {
  parameters: { ...visualCheck({ disable: true }) },
  name: '⭐ Demo: callbacks',
  render: renderDemo(demos.callbacks),
};

export const Demo_scrollProgress = {
  name: '⭐ Demo: scrollProgress',
  render: renderDemo(demos.scrollProgress),
};
