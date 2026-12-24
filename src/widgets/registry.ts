import ExampleWidget from './ExampleWidget.astro';
import ChessMoveCheckWidget from './ChessMoveCheckWidget.astro';

export const widgetRegistry = {
  example: {
    label: 'Example interaction',
    component: ExampleWidget,
  },
  'chess-move-check': {
    label: 'Chess move-shape checker',
    component: ChessMoveCheckWidget,
  },
} as const;
