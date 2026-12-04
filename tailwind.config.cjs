/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter Variable', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                display: ['Lora Variable', 'serif'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
            colors: {
                background: 'hsl(var(--background))',
                'alert-ink': 'hsl(var(--alert-ink))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))',
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))',
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))',
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))',
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))',
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))',
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))',
                    soft: 'hsl(var(--destructive-soft))',
                },
                gold: {
                    DEFAULT: 'hsl(var(--gold))',
                    strong: 'hsl(var(--gold-strong))',
                    soft: 'hsl(var(--gold-soft))',
                    foreground: 'hsl(var(--gold-foreground))',
                },
                brand: {
                    DEFAULT: 'hsl(var(--brand))',
                    hover: 'hsl(var(--brand-hover))',
                    soft: 'hsl(var(--brand-soft))',
                },
                nav: {
                    idle: 'hsl(var(--nav-idle))',
                },
                success: {
                    DEFAULT: 'hsl(var(--success))',
                    soft: 'hsl(var(--success-soft))',
                },
                warning: {
                    DEFAULT: 'hsl(var(--warning))',
                    soft: 'hsl(var(--warning-soft))',
                },
                info: {
                    DEFAULT: 'hsl(var(--info))',
                    soft: 'hsl(var(--info-soft))',
                },
                clean: {
                    DEFAULT: 'hsl(var(--clean))',
                    soft: 'hsl(var(--clean-soft))',
                },
                sidebar: {
                    DEFAULT: 'hsl(var(--sidebar))',
                    hover: 'hsl(var(--sidebar-hover))',
                    foreground: 'hsl(var(--sidebar-foreground))',
                    active: 'hsl(var(--sidebar-active))',
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                chart: {
                    1: 'hsl(var(--chart-1))',
                    2: 'hsl(var(--chart-2))',
                    3: 'hsl(var(--chart-3))',
                    4: 'hsl(var(--chart-4))',
                    5: 'hsl(var(--chart-5))',
                },
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' },
                },
                'fade-up': {
                    from: { opacity: '0', transform: 'translateY(8px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'fade-up': 'fade-up 0.4s ease-out both',
            },
        },
    },
    plugins: [require('tailwindcss-animate')],
};
