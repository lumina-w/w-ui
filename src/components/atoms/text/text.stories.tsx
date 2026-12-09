import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modes } from '@/components/story-kit';
import * as A from '@/components/atoms/index';

// Every text style is shown in Foundations/Tokens (Typography); these stories cover the tones.
const meta = { title: 'Atoms/Text', component: A.Text } satisfies Meta;
export default meta;
type Story = StoryObj;
export const Default: Story = {
  render: () => (
    <Modes>
      <A.Text>Primary: default copy and headings.</A.Text>
    </Modes>
  ),
};
export const Secondary: Story = {
  render: () => (
    <Modes>
      <A.Text tone="secondary">Supporting copy and metadata.</A.Text>
    </Modes>
  ),
};
export const Link: Story = {
  render: () => (
    <Modes>
      <A.Text tone="link">Highlighted words.</A.Text>
    </Modes>
  ),
};
export const Accent: Story = {
  render: () => (
    <Modes>
      <A.Text tone="accent">Emphasis that is not interactive.</A.Text>
    </Modes>
  ),
};
export const Success: Story = {
  render: () => (
    <Modes>
      <A.Text tone="success">Changes saved.</A.Text>
    </Modes>
  ),
};
export const Warning: Story = {
  render: () => (
    <Modes>
      <A.Text tone="warning">Your session ends in 5 minutes.</A.Text>
    </Modes>
  ),
};
export const Danger: Story = {
  render: () => (
    <Modes>
      <A.Text tone="danger">The payment failed.</A.Text>
    </Modes>
  ),
};
export const Info: Story = {
  render: () => (
    <Modes>
      <A.Text tone="info">A new version is available.</A.Text>
    </Modes>
  ),
};
