import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        uia: '#FF0000',
        msaa: '#00FF00',
        win32: '#0000FF',
        wmhook: '#FFA500',
        render: '#800080',
        hid: '#FFFF00',
        memscan: '#00FFFF',
        kernel: '#FF00FF',
        vision: '#FFD700',
        comspy: '#C0C0C0',
        fusion: '#FF6B6B',
      },
    },
  },
  plugins: [],
}
export default config
