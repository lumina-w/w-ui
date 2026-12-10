import type { Meta, StoryObj } from '@storybook/react-vite';
import luminaWIcon from '@/assets/brands/lumina-w/icon-192.png';
import wavivalIcon from '@/assets/brands/wavival/icon-192.png';
import { NavLink } from '@/components/atoms/nav-link/nav-link';
import { Logo } from '@/components/molecules/logo/logo';
import { Modes } from '@/components/story-kit';

const meta = { title: 'Molecules/Logo', component: Logo } satisfies Meta;
export default meta;
type Story = StoryObj;

/** The wavival lockup alone and with its Docs product. */
export const Wavival: Story = {
  render: () => (
    <Modes>
      <Logo brand="wavival" src={wavivalIcon} />
      <Logo brand="wavival" product={<NavLink href="#docs">Docs</NavLink>} src={wavivalIcon} />
    </Modes>
  ),
};

/** The Lúmina W lockup alone and with its Docs and OS products. */
export const LuminaW: Story = {
  render: () => (
    <Modes>
      <Logo brand="lumina-w" src={luminaWIcon} />
      <Logo brand="lumina-w" product={<NavLink href="#docs">Docs</NavLink>} src={luminaWIcon} />
      <Logo brand="lumina-w" product={<NavLink href="#os">OS</NavLink>} src={luminaWIcon} />
    </Modes>
  ),
};
