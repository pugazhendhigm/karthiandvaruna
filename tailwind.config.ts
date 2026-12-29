import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { paper: '#f3f0e9', ink: '#292b23', olive: '#646b53', muted: '#8b897e' }, fontFamily: { display: ['var(--font-display)'], sans: ['var(--font-sans)'] } } }, plugins: [] };
export default config;
