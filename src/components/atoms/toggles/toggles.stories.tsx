import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modes } from '@/components/story-kit';
import * as A from '@/components/atoms/index';

const meta = { title: 'Atoms/Toggle' } satisfies Meta;
export default meta;
type Story = StoryObj;

function ThemeExample() {
  const [theme, setTheme] = useState<A.Theme>('light');
  return <A.ThemeToggle label="Dark theme" theme={theme} onThemeChange={setTheme} />;
}

const languages = {
  en: { code: 'EN', language: 'English' },
  es: { code: 'ES', language: 'Español' },
} as const;

function LanguageExample() {
  const [current, setCurrent] = useState<keyof typeof languages>('es');
  const next = current === 'es' ? 'en' : 'es';
  return <A.LanguageToggle {...languages[next]} lang={next} onClick={() => setCurrent(next)} />;
}

/** Moon while light, sun while dark; click to switch. */
export const Theme: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <ThemeExample />
      </div>
    </Modes>
  ),
};

/** Shows the code of the other version, EN or ES; click to switch. */
export const Language: Story = {
  render: () => (
    <Modes>
      <div className="flex flex-wrap items-center gap-4">
        <LanguageExample />
      </div>
    </Modes>
  ),
};
