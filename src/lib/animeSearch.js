// Una instalación propia de Jikan puede seguir usando su endpoint v4.
const jikan = import.meta.env.VITE_JIKAN_URL?.trim().replace(/\/+$/, '');
export const catalog = jikan ? 'Jikan' : 'Kitsu';

export async function searchAnime(term, signal) {
  const url = jikan ? new URL(jikan + '/anime') : new URL('https://kitsu.io/api/edge/anime');
  url.search = new URLSearchParams(jikan
    ? { q: term, limit: '12', sfw: 'true' }
    : { 'filter[text]': term, 'page[limit]': '12', include: 'mappings' });

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${catalog} HTTP ${res.status}`);
  const { data, included = [] } = await res.json();
  if (jikan) return data;

  // Conservamos los identificadores de las listas antiguas y las plantillas.
  const ids = new Map(included
    .filter(item => item.attributes.externalSite === 'myanimelist/anime')
    .map(item => [item.id, Number(item.attributes.externalId)]));
  const results = new Map();
  for (const { id, attributes: anime, relationships } of data) {
    const poster = anime.posterImage;
    if (anime.nsfw || !poster?.medium) continue;
    const mal = relationships?.mappings?.data?.find(item => ids.has(item.id));
    // Los IDs de Kitsu sin equivalencia usan el rango negativo.
    const mal_id = ids.get(mal?.id) || -Number(id);
    results.set(mal_id, {
      mal_id,
      title: anime.titles?.en || anime.canonicalTitle,
      url: 'https://kitsu.app/anime/' + anime.slug,
      images: { jpg: { image_url: poster.medium, large_image_url: poster.large } },
      type: anime.subtype,
      year: anime.startDate?.slice(0, 4),
      score: anime.averageRating ? (Number(anime.averageRating) / 10).toFixed(1) : null,
      synopsis: anime.synopsis?.slice(0, 600),
    });
  }
  return [...results.values()];
}
