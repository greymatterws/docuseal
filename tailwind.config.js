module.exports = {
  future: {
    hoverOnlyWhenSupported: true
  },
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif']
      }
    }
  },
  plugins: [
    require('daisyui')
  ],
  daisyui: {
    themes: [
      {
        // GMWS look: the navy and light grays of greymatterws.com
        docuseal: {
          'color-scheme': 'light',
          primary: '#0F161F',
          'primary-content': '#F8FAFC',
          secondary: '#5B6573',
          'secondary-content': '#F8FAFC',
          accent: '#1E2A38',
          'accent-content': '#F8FAFC',
          neutral: '#0F161F',
          'neutral-content': '#F8FAFC',
          'base-100': '#F8FAFC',
          'base-200': '#EDF1F4',
          'base-300': '#D9DEE3',
          'base-content': '#0F161F',
          '--rounded-btn': '1.9rem',
          '--tab-border': '2px',
          '--tab-radius': '.5rem'
        }
      }
    ]
  }
}
