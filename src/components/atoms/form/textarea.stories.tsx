import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modes, WithError } from '@/components/story-kit';
import * as A from '@/components/atoms/index';

const meta = { title: 'Atoms/Textarea', component: A.Textarea } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Default: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <A.Textarea aria-label="Message" placeholder="Message" />
      </div>
    </Modes>
  ),
};
export const Filled: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <A.Textarea
          aria-label="Message"
          defaultValue="We need a landing page for the March launch, in English and Spanish."
        />
      </div>
    </Modes>
  ),
};
export const Invalid: Story = {
  render: () => (
    <Modes>
      <WithError message="Write at least 20 characters.">
        {(error) => (
          <A.Textarea aria-describedby={error} aria-label="Message" defaultValue="Hi" invalid />
        )}
      </WithError>
    </Modes>
  ),
};
export const Disabled: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <A.Textarea
          aria-label="Message"
          defaultValue="Sent on March 3."
          disabled
          disabledReason="Locked after sending"
        />
      </div>
    </Modes>
  ),
};
