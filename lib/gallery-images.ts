// Bundled copies keep library previews independent of the image host.
export const galleryImages = [
  { name: 'White architecture', file: 'architecture', photo: '1487958449943-2429e8be8625' },
  { name: 'Mountain at dusk', file: 'mountain', photo: '1519681393784-d120267933ba' },
  { name: 'Alpine lake', file: 'lake', photo: '1470770841072-f978cf4d019e' },
  { name: 'Ocean waves', file: 'coast', photo: '1518837695005-2083093ee35b' },
  { name: 'Quiet interior', file: 'interior', photo: '1494438639946-1ebd1d20bf85' },
  { name: 'Sculptural facade', file: 'facade', photo: '1511818966892-d7d671e672a2' },
].map(image => ({
  ...image,
  src: `https://images.unsplash.com/photo-${image.photo}?auto=format&fit=crop&w=720&q=80`,
  local: `/gallery-focus/${image.file}.jpg`,
}));

export const galleryTiles = [0, 1, 4, 3, 5, 2, 4, 0, 3];
