/** The themes a visitor can pick. Colours and skins live in app/palettes.css; the four swatch colours are only the preview dots. `mode` is the light or dark setting a theme looks best in. */
export const PALETTES = [
  {
    id: 'paper',
    name: 'Paper & Lime',
    mode: '',
    swatch: [
      '#f3efe6',
      '#1b1a17',
      '#0b6e4d',
      '#c8f560'
    ]
  },
  {
    id: 'bauhaus',
    name: 'Bauhaus',
    mode: 'light',
    swatch: [
      '#f3ede1',
      '#121212',
      '#1040c0',
      '#f0c020'
    ]
  },
  {
    id: 'news',
    name: 'Newspaper',
    mode: 'light',
    swatch: [
      '#f7f4ec',
      '#141414',
      '#a3120f',
      '#ffe680'
    ]
  },
  {
    id: 'frost',
    name: 'Frost',
    mode: 'light',
    swatch: [
      '#e3eef6',
      '#0d2233',
      '#0068a3',
      '#b5e6ff'
    ]
  },
  {
    id: 'noir',
    name: 'Gold Noir',
    mode: 'dark',
    swatch: [
      '#0b0b0c',
      '#f0e6d0',
      '#d9b84a',
      '#d4af37'
    ]
  }
] as const;
