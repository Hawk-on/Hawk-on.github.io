/**
 * Er mørk modus i bruk? Eksplisitt val vinn over systemvalet.
 *
 * Skriptet i <head> i Grunnoppsett.astro har same regelen for seg sjølv. Det må
 * køyre inline før fyrste teikning, og kan difor ikkje importere herifrå.
 */
export function erMorktTema(): boolean {
  const valt = document.documentElement.getAttribute('data-theme');
  if (valt) return valt === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
