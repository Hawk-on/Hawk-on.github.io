import { getCollection, type CollectionEntry } from 'astro:content';
import type { Sprak } from './i18n-blogg';

export type Innlegg = CollectionEntry<'blog'>;

/** Datoen eit innlegg blir sortert på: sist oppdatert, elles publisert. */
export function sistEndra(innlegg: Innlegg): Date {
  return innlegg.data.oppdatertDato ?? innlegg.data.publisertDato;
}

/** Samanlikning til `sort`: nyaste fyrst. */
export function nyastFyrst(a: Innlegg, b: Innlegg): number {
  return sistEndra(b).valueOf() - sistEndra(a).valueOf();
}

/** Alle synlege innlegg på begge språk. Utkast er berre med i dev. */
export function hentAlleInnlegg(): Promise<Innlegg[]> {
  return getCollection('blog', ({ data }) => import.meta.env.DEV || !data.utkast);
}

/**
 * Synlege innlegg på eitt språk, nyaste fyrst.
 *
 * Nynorsk er standard, og det er med vilje: lista, tag-sidene, feeden og
 * stubbane skal ikkje ha dei engelske omsetjingane. Elles ville kvar omsett
 * artikkel stått to gonger.
 */
export async function hentInnlegg(sprak: Sprak = 'nn'): Promise<Innlegg[]> {
  const alle = await hentAlleInnlegg();
  return alle.filter(i => i.data.sprak === sprak).sort(nyastFyrst);
}
