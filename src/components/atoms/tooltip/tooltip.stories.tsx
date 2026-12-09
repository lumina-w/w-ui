import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modes } from '@/components/story-kit';
import * as A from '@/components/atoms/index';

const meta = { title: 'Atoms/Tooltip', component: A.Tooltip } satisfies Meta;
export default meta;
type Story = StoryObj;
// `kind` changes only what screen readers hear (`label` hides a bubble that repeats an icon-only
// control's name), so the stories differ by placement.
/** On the right, the default; above the trigger when the viewport has no room. */
export const Default: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4 pr-48">
        <A.Tooltip content="Takes about two minutes" visible>
          <A.Button icon="calculator" size="md" variant="secondary">
            Quote
          </A.Button>
        </A.Tooltip>
      </div>
    </Modes>
  ),
};
export const Top: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4 pt-10">
        <A.Tooltip content="Share" kind="label" placement="top" visible>
          <A.IconButton icon="share-network" label="Share" />
        </A.Tooltip>
      </div>
    </Modes>
  ),
};
export const Bottom: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4 pb-10">
        <A.Tooltip content="Copy link" kind="label" placement="bottom" visible>
          <A.IconButton icon="link" label="Copy link" />
        </A.Tooltip>
      </div>
    </Modes>
  ),
};
