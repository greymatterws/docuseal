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
        // GMWS eSign look (colors of greymatterws.com/ts/)
        docuseal: {
          'color-scheme': 'light',
          primary: '#C7C7C5',
          'primary-content': '#0F161F',
          secondary: '#5B6573',
          accent: '#565B62',
          neutral: '#0F161F',
          'neutral-content': '#ECEAE7',
          'base-100': '#E4E3E0',
          'base-200': '#D7D6D3',
          'base-300': '#CBCAC6',
          'base-content': '#0F161F',
          '--rounded-btn': '1.9rem',
          '--tab-border': '2px',
          '--tab-radius': '.5rem'
        }
      }
    ]
  }
}
