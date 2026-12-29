/**
 * Kjeldekritikk i artikkelteksten: fargekoda merke på kvar inline-referanse,
 * og ei førehandsvising av kjelda ved hover og fokus.
 *
 * Koden blir lesen frå `data-kvalitet` og `data-habilitet` på spanen
 * `[\[N\]](#ref-N)` peikar på. Ankerforma er difor berande.
 */
import { KVALITET_FARGE } from '../utils/kjeldefargar';

interface Kode {
  kvalitet: string | null;
  habilitet: string | null;
}

function lagMerke(type: keyof Kode, verdi: string): HTMLSpanElement {
  const merke = document.createElement('span');
  merke.className = type === 'habilitet' ? 'kjelde-badge kjelde-badge--habilitet' : 'kjelde-badge';
  if (type === 'kvalitet') merke.style.backgroundColor = KVALITET_FARGE[verdi] ?? '';
  merke.textContent = verdi;
  return merke;
}

/** Merket i teksten. Klikk opnar forklaringa i staden for å fylgje lenkja. */
function leggTilMerke(ref: HTMLAnchorElement, type: keyof Kode, verdi: string) {
  const merke = lagMerke(type, verdi);
  merke.onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent('opne-kjeldeinfo'));
  };
  ref.appendChild(merke);
}

/**
 * Bygd med DOM-nodar, ikkje innerHTML. Kjeldeteksten kjem frå textContent i
 * artikkelen, og ein kjeldetekst som inneheld HTML-escapa markup vil då koma
 * attende med ekte vinkelparentesar. Sett inn via innerHTML ville nettlesaren
 * tolka han som markup på nytt.
 */
function lagPreview(tekst: string, kode: Kode): HTMLDivElement {
  const preview = document.createElement('div');
  preview.className = 'fotnote-preview';

  if (kode.kvalitet || kode.habilitet) {
    const header = document.createElement('div');
    header.className = 'fotnote-preview__kode';
    for (const type of ['kvalitet', 'habilitet'] as const) {
      const verdi = kode[type];
      if (verdi) header.appendChild(lagMerke(type, verdi));
    }
    preview.appendChild(header);
  }

  const kropp = document.createElement('div');
  kropp.className = 'fotnote-preview__tekst';
  kropp.textContent = tekst;
  preview.appendChild(kropp);
  return preview;
}

function initReferanse(ref: HTMLAnchorElement) {
  if (ref.dataset.kjeldeInit === 'true') return;
  ref.dataset.kjeldeInit = 'true';

  const span = document.getElementById(ref.getAttribute('href')?.substring(1) ?? '');
  if (!span) return;

  const kode: Kode = {
    kvalitet: span.getAttribute('data-kvalitet'),
    habilitet: span.getAttribute('data-habilitet'),
  };

  if (kode.kvalitet && KVALITET_FARGE[kode.kvalitet]) leggTilMerke(ref, 'kvalitet', kode.kvalitet);
  if (kode.habilitet) leggTilMerke(ref, 'habilitet', kode.habilitet);

  const visPreview = () => {
    const tekst = (span.nextSibling?.textContent || span.parentElement?.textContent?.split(']')[1] || '').trim();
    if (!tekst) return;

    document.querySelectorAll('.fotnote-preview').forEach(p => p.remove());

    const preview = lagPreview(tekst, kode);
    const rect = ref.getBoundingClientRect();
    preview.style.top = `${rect.top + window.scrollY - 10}px`;
    preview.style.left = `${rect.left + window.scrollX}px`;
    document.body.appendChild(preview);

    const fjern = () => {
      preview.remove();
      ref.removeEventListener('mouseleave', fjern);
      ref.removeEventListener('blur', fjern);
    };
    ref.addEventListener('mouseleave', fjern);
    ref.addEventListener('blur', fjern);
  };

  ref.addEventListener('mouseenter', visPreview);
  ref.addEventListener('focus', visPreview);
}

export function initKjeldesystem() {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#ref-"]').forEach(initReferanse);
}
