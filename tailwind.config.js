/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary:  '#4EC9B0',   // teal / cyan  — keywords
        accent:   '#DCDCAA',   // yellow        — functions
        string:   '#CE9178',   // orange        — strings
        comment:  '#6A9955',   // green         — comments
        keyword:  '#569CD6',   // blue          — types
        purple:   '#C586C0',   // purple        — control flow
        dark:     '#1E1E1E',   // VS Code bg
        surface:  '#252526',   // sidebar bg
        card:     '#2D2D30',   // editor panel
        border:   '#3E3E42',   // border
        line:     '#858585',   // line numbers
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}

