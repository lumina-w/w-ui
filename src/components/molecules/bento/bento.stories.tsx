import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modes } from '@/components/story-kit';
import * as A from '@/components/atoms/index';
import { Bento } from '@/components/molecules/bento/bento';

const meta = { title: 'Molecules/Bento', component: Bento } satisfies Meta<typeof Bento>;
export default meta;
type Story = StoryObj;

const items = [
  ['Strategy', 'Research and a plan before the first screen.'],
  ['Design', 'Interfaces built on the shared tokens.'],
  ['Development', 'Fast, accessible pages.'],
];

/** Separate cells with a gap. */
export const Default: Story = {
  render: () => (
    <Modes>
      <Bento className="w-full">
        {items.map(([title, body]) => (
          <div key={title} className="grid gap-2 p-4">
            <A.Heading level={3} variant="heading-sm">
              {title}
            </A.Heading>
            <A.Text tone="secondary">{body}</A.Text>
          </div>
        ))}
      </Bento>
    </Modes>
  ),
};

/** Cells edge to edge, split by light dividers. */
export const Cells: Story = {
  render: () => (
    <Modes>
      <Bento cells className="w-full">
        {items.map(([title, body]) => (
          <div key={title} className="grid gap-2 p-4">
            <A.Heading level={3} variant="heading-sm">
              {title}
            </A.Heading>
            <A.Text tone="secondary">{body}</A.Text>
          </div>
        ))}
      </Bento>
    </Modes>
  ),
};
