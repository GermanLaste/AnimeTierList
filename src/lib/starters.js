// Las seis ilustraciones del portfolio también funcionan sin conexión al catálogo.
const covers = [
  [20, 'Naruto', '#ffc177', 'M1 1h3v2h2v3h4V4h2V2h3v3h-2v2h-3v3h2v2h2v3h-3v-2H9v-3H6v2H4v2H1v-3h2V9h3V6H4V4H1ZM7 7v2h2V7Z'],
  [21, 'One Piece', '#ffe181', 'M5 3h6v1h1v2h1v2H3V6h1V4h1ZM3 9h10v1h2v1h1v1h-2v1H2v-1H0v-1h1v-1h2Z'],
  [1535, 'Death Note', '#b4c9e6', 'M3 1h11v13H3v-1H2V2h1ZM4 12v1h9v-1ZM7 3v2H5v1h2v4h1V6h2V5H8V3Z'],
  [530, 'Sailor Moon', '#ffafce', 'M6 1h3v1H7v2H6v4h1v1h1v1h5V9h2v2h-1v1h-1v1h-2v1H5v-1H3v-2H2V9H1V6h1V4h1V3h1V2h2Zm6 1h1v2h2v1h-2v2h-1V5h-2V4h2Z'],
  [223, 'Dragon Ball', '#ff9466', 'M5 1h6v1h2v2h1v2h1v5h-1v2h-2v1h-2v1H6v-1H4v-1H2v-2H1V6h1V4h1V2h2Zm2 3v2H4v2h2v3h1v-1h2v1h1V8h2V6H9V4Z'],
  [52991, 'Frieren', '#95eddb', 'M7 1h2v3h2v2h3v2h-3v2H9v4H7v-4H5V8H2V6h3V4h2ZM1 1h2v2H1zm11 11h3v3h-3Z'],
];

export const starters = covers.map(([mal_id, title, color, icon]) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="192" height="288" viewBox="0 0 96 144">
    <rect width="96" height="144" fill="#111827"/>
    <rect width="96" height="144" fill="${color}" opacity=".18"/>
    <path fill="${color}" d="M0 0h96v5H0z"/>
    <path transform="translate(24 34) scale(3)" fill="${color}" fill-rule="evenodd" d="${icon}"/>
    <text x="48" y="108" font-family="Arial,sans-serif" font-size="12" font-weight="bold" text-anchor="middle" fill="white">${title}</text>
  </svg>`;
  return {
    mal_id, title,
    url: 'https://myanimelist.net/anime/' + mal_id,
    images: { jpg: { image_url: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) } },
  };
});
