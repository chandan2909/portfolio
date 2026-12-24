/** @type {import('tailwindcss').Config} */
// Colours are CSS variables (src/index.css) so light and dark share one set of class names.
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                page: 'var(--page)',
                field: 'var(--field)',
                ink: 'var(--ink)',
                body: 'var(--body)',
                muted: 'var(--muted)',
                faint: 'var(--faint)',
                line: 'var(--line)',
                'line-strong': 'var(--line-strong)',
                link: 'var(--link)',
                'link-hover': 'var(--link-hover)',
                ok: 'var(--ok)',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
            },
            maxWidth: {
                site: '1160px',
            },
        },
    },
    plugins: [],
};
