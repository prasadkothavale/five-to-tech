import ExampleWidget from './ExampleWidget.astro';

export const widgetRegistry = {
  example: {
    label: 'Example interaction',
    component: ExampleWidget,
  },
} as const;
