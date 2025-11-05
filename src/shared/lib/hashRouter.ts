export type Route =
  | { name: 'home' }
  | { name: 'venue'; id: string };

export function parseHash(): Route {
  const hash = (location.hash || '').replace(/^#\/?/, '');
  const [first, second] = hash.split('/');
  if (first === 'venue' && second) return { name: 'venue', id: decodeURIComponent(second) };
  return { name: 'home' };
}
