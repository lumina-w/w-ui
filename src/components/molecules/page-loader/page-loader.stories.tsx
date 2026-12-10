import type { Meta } from '@storybook/react-vite';
import { PageLoader } from '@/components/molecules/page-loader/page-loader';
import { PageLoaderLuminaW, PageLoaderWavival } from '@/components/molecules/molecules-examples';

const meta = { title: 'Molecules/PageLoader', component: PageLoader } satisfies Meta;
export default meta;
/** The wavival mark breathing over the loading bar. */
export const Wavival = PageLoaderWavival;
/** The Lúmina W mark breathing over the loading bar. */
export const LuminaW = PageLoaderLuminaW;
