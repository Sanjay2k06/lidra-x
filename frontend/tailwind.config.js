/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ["class"],
	content: [
	"./src/**/*.{js,jsx,ts,tsx}",
	"./public/index.html"
  ],
  theme: {
	extend: {
		fontFamily: {
			sans: ['Inter', 'system-ui', 'sans-serif'],
			display: ['Space Grotesk', 'system-ui', 'sans-serif'],
		},
		borderRadius: {
			lg: 'var(--radius)',
			md: 'calc(var(--radius) - 2px)',
			sm: 'calc(var(--radius) - 4px)'
		},
		colors: {
			background: 'hsl(var(--background))',
			foreground: 'hsl(var(--foreground))',
			card: {
				DEFAULT: 'hsl(var(--card))',
				foreground: 'hsl(var(--card-foreground))'
			},
			popover: {
				DEFAULT: 'hsl(var(--popover))',
				foreground: 'hsl(var(--popover-foreground))'
			},
			primary: {
				DEFAULT: 'hsl(var(--primary))',
				foreground: 'hsl(var(--primary-foreground))'
			},
			secondary: {
				DEFAULT: 'hsl(var(--secondary))',
				foreground: 'hsl(var(--secondary-foreground))'
			},
			muted: {
				DEFAULT: 'hsl(var(--muted))',
				foreground: 'hsl(var(--muted-foreground))'
			},
			accent: {
				DEFAULT: 'hsl(var(--accent))',
				foreground: 'hsl(var(--accent-foreground))'
			},
			destructive: {
				DEFAULT: 'hsl(var(--destructive))',
				foreground: 'hsl(var(--destructive-foreground))'
			},
			border: 'hsl(var(--border))',
			input: 'hsl(var(--input))',
			ring: 'hsl(var(--ring))',
			neon: {
				cyan: 'hsl(var(--neon-cyan))',
				blue: 'hsl(var(--neon-blue))',
				purple: 'hsl(var(--neon-purple))',
			},
			pastel: {
				peach: 'hsl(var(--pastel-peach))',
				cream: 'hsl(var(--pastel-cream))',
				sage: 'hsl(var(--pastel-sage))',
				teal: 'hsl(var(--pastel-teal))',
			},
			chart: {
				'1': 'hsl(var(--chart-1))',
				'2': 'hsl(var(--chart-2))',
				'3': 'hsl(var(--chart-3))',
				'4': 'hsl(var(--chart-4))',
				'5': 'hsl(var(--chart-5))'
			}
		},
		boxShadow: {
			'glow': 'var(--shadow-glow)',
			'elegant': 'var(--shadow-elegant)',
		},
		backgroundImage: {
			'gradient-forensic': 'var(--gradient-forensic)',
			'gradient-subtle': 'var(--gradient-subtle)',
		},
		keyframes: {
			'accordion-down': {
				from: { height: '0' },
				to: { height: 'var(--radix-accordion-content-height)' }
			},
			'accordion-up': {
				from: { height: 'var(--radix-accordion-content-height)' },
				to: { height: '0' }
			},
			'pulse-glow': {
				'0%, 100%': { opacity: '1' },
				'50%': { opacity: '0.6' }
			},
			'slide-in': {
				'0%': { transform: 'translateX(-100%)', opacity: '0' },
				'100%': { transform: 'translateX(0)', opacity: '1' }
			},
			'fade-in': {
				'0%': { opacity: '0' },
				'100%': { opacity: '1' }
			}
		},
		animation: {
			'accordion-down': 'accordion-down 0.2s ease-out',
			'accordion-up': 'accordion-up 0.2s ease-out',
			'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
			'slide-in': 'slide-in 0.5s ease-out',
			'fade-in': 'fade-in 0.3s ease-in'
		}
	}
  },
  plugins: [require("tailwindcss-animate")],
};