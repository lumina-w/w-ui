import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modes, WithError } from '@/components/story-kit';
import * as A from '@/components/atoms/index';

const meta = { title: 'Atoms/PasswordInput', component: A.PasswordInput } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Default: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <A.PasswordInput aria-label="Password" placeholder="Password" revealLabel="Show password" />
      </div>
    </Modes>
  ),
};
export const Filled: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <A.PasswordInput
          aria-label="Password"
          defaultValue="correct-horse-battery"
          revealLabel="Show password"
        />
      </div>
    </Modes>
  ),
};
export const Invalid: Story = {
  render: () => (
    <Modes>
      <WithError message="Use at least 12 characters.">
        {(error) => (
          <A.PasswordInput
            aria-describedby={error}
            aria-label="Password"
            defaultValue="1234"
            invalid
            revealLabel="Show password"
          />
        )}
      </WithError>
    </Modes>
  ),
};
export const Disabled: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <A.PasswordInput
          aria-label="Password"
          defaultValue="correct-horse-battery"
          disabled
          disabledReason="Managed by your company sign-in"
          revealLabel="Show password"
        />
      </div>
    </Modes>
  ),
};
