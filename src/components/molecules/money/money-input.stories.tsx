import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MoneyInput } from '@/components/molecules/money/money-input';
import { Modes, WithError } from '@/components/story-kit';

const meta = { title: 'Molecules/MoneyInput', component: MoneyInput } satisfies Meta;
export default meta;
type Story = StoryObj;

/** A `disabledReason` turns the example disabled. */
function Example({
  initial,
  invalid,
  disabledReason,
  placeholder,
  describedBy,
}: {
  initial?: number;
  invalid?: boolean;
  disabledReason?: string;
  placeholder?: string;
  describedBy?: string;
}) {
  const [value, setValue] = useState(initial);
  const [currency, setCurrency] = useState('COP');
  const state = disabledReason
    ? { disabled: true, disabledReason }
    : { disabled: false, disabledReason: '' };
  return (
    <MoneyInput
      aria-describedby={describedBy}
      aria-label="Amount"
      currencies={['COP', 'USD']}
      currency={currency}
      currencyLabel="Currency"
      onCurrencyChange={setCurrency}
      invalid={invalid}
      locale="es-CO"
      placeholder={placeholder}
      value={value}
      onValueChange={setValue}
      {...state}
    />
  );
}

export const Default: Story = {
  render: () => (
    <Modes>
      <Example placeholder="0" />
    </Modes>
  ),
};
export const Filled: Story = {
  render: () => (
    <Modes>
      <Example initial={1250000} />
    </Modes>
  ),
};
export const Invalid: Story = {
  render: () => (
    <Modes>
      <WithError message="Enter an amount greater than zero.">
        {(error) => <Example describedBy={error} initial={0} invalid />}
      </WithError>
    </Modes>
  ),
};
export const Disabled: Story = {
  render: () => (
    <Modes>
      <Example initial={1250000} disabledReason="The budget is approved" />
    </Modes>
  ),
};
