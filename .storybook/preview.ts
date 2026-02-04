import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#FAFAFA' },
        { name: 'dark', value: '#212121' },
        { name: 'white', value: '#FFFFFF' },
      ],
    },
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default preview;
