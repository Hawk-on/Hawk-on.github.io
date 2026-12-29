import type { Sprak } from './i18n-blogg';

/**
 * Datoen fylgjer sidespråket, ikkje nettstaden.
 *
 * Locale var hardkoda til nn-NO, så den engelske artikkelen fekk «18. oktober
 * 2026» under `lang="en"`. Nynorsk er framleis standard; berre sider som seier
 * frå om noko anna, får noko anna.
 */
export function formaterDato(
  dato: string | Date | undefined,
  format: 'lang' | 'kort' = 'kort',
  sprak: Sprak = 'nn',
): string {
  if (!dato) return '';

  // Ein streng kan vere ein full ISO-tidspunkt, ikkje berre YYYY-MM-DD: datoar
  // som går som prop til ein island eller gjennom JSON, kjem slik. Utan kuttet
  // vart datoen ugyldig, og CV-en viste råstrengen til lesaren.
  const datoStr = dato instanceof Date ? dato.toISOString() : String(dato);

  const d = new Date(datoStr.slice(0, 10) + 'T12:00:00');
  if (isNaN(d.getTime())) return datoStr;

  return d.toLocaleDateString(sprak === 'en' ? 'en-GB' : 'nn-NO', format === 'lang'
    ? { year: 'numeric', month: 'long', day: 'numeric' }
    : { year: 'numeric', month: 'short', day: 'numeric' }
  );
}
