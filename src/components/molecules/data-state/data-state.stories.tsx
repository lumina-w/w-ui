import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/components/atoms/button/button';
import { Skeleton } from '@/components/atoms/skeleton/skeleton';
import { DataState } from '@/components/molecules/data-state/data-state';
import { Row } from '@/components/molecules/row/row';
import { Modes } from '@/components/story-kit';

const messages = {
  loadingLabel: 'Cargando prospectos',
  error: {
    title: 'No se pudieron cargar los prospectos',
    description: 'Revisa la conexión e inténtalo de nuevo.',
    action: (
      <Button variant="secondary" size="compact" icon="arrows-clockwise">
        Reintentar
      </Button>
    ),
  },
  empty: {
    title: 'Aún no hay prospectos',
    description: 'Crea el primero o impórtalos.',
    action: <Button icon="plus">Crear prospecto</Button>,
  },
};

const meta = {
  title: 'Molecules/DataState',
  component: DataState,
  args: { status: 'loading', ...messages },
} satisfies Meta<typeof DataState>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Waiting for the list, with the default spinner. */
export const Loading: Story = {
  render: () => (
    <Modes>
      <DataState status="loading" {...messages} />
    </Modes>
  ),
};
/** Waiting for the list, with a skeleton in its shape. */
export const LoadingSkeleton: Story = {
  render: () => (
    <Modes>
      <DataState status="loading" {...messages} loading={<Skeleton lines={3} />} />
    </Modes>
  ),
};
/** The list could not load; the action retries. */
export const Error: Story = {
  render: () => (
    <Modes>
      <DataState status="error" {...messages} />
    </Modes>
  ),
};
/** Loaded with no items; the action creates the first one. */
export const Empty: Story = {
  render: () => (
    <Modes>
      <DataState status="empty" {...messages} />
    </Modes>
  ),
};
/** Loaded with items. */
export const Ready: Story = {
  render: () => (
    <Modes>
      <DataState status="ready" {...messages}>
        <Row label="Creador A">En conversación</Row>
      </DataState>
    </Modes>
  ),
};
