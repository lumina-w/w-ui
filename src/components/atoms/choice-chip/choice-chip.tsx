import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { DisabledState } from '@/lib/disabled';
import { useDisabledHint } from '@/components/atoms/form/form';
import { DisabledReason } from '@/components/atoms/tooltip/tooltip';

export type ChoiceChipProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'disabled'> &
  DisabledState & {
    children: ReactNode;
    /** Visible counter (results per option); read after the label. */
    count?: number;
    /** `radio` picks one in a group (budget, service); `checkbox` picks several. */
    type?: 'radio' | 'checkbox';
  };

/** Form option shown as a chip; turns brand blue when chosen. Group it in a fieldset. */
export function ChoiceChip({
  children,
  count,
  type = 'radio',
  className,
  disabled,
  disabledReason,
  ...props
}: ChoiceChipProps) {
  const hint = useDisabledHint(disabled, disabledReason, props['aria-describedby']);
  return (
    <DisabledReason persistent id={hint.hint} reason={disabledReason}>
      <label className={cn('w-choice-chip', className)}>
        <input
          className="w-choice-chip__input"
          disabled={disabled}
          type={type}
          {...props}
          aria-describedby={hint.describedBy}
        />
        <span>{children}</span>
        {count !== undefined && (
          <>
            {' '}
            <span className="w-choice-chip__count">{count}</span>
          </>
        )}
      </label>
    </DisabledReason>
  );
}
