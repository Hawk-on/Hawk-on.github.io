import { BLOGG_BASE } from '../../utils/rutar';
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import sanitizeHtml from 'sanitize-html';
import MarkdownIt from 'markdown-it';

// `html: true` fordi kjeldelista er skriven med <span>-element. Utan det vart
// dei escapa og viste som kode i feedlesaren. sanitizeHtml reinskar etterpå.
const parser = new MarkdownIt({ html: true });

export async function GET(context: APIContext) {
  const base = BLOGG_BASE;
  // Feeden er den nynorske. Engelske versjonar er omsetjingar av same tekst,
  // og ville berre dubla kvar oppføring for abonnenten.
  const innlegg = await getCollection('blog', ({ data }) => {
    return (import.meta.env.DEV || !data.utkast) && data.sprak !== 'en';
  });
  
  const sorterteInnlegg = innlegg
    .sort((a, b) => {
      const datoA = a.data.oppdatertDato ?? a.data.publisertDato;
      const datoB = b.data.oppdatertDato ?? b.data.publisertDato;
      return datoB.valueOf() - datoA.valueOf();
    });

  return rss({
    title: 'hawk-on',
    description: 'Analysar av politikk, økonomi og teknologi.',
    site: context.site!.toString(),
    items: sorterteInnlegg.map((post) => ({
      title: post.data.tittel,
      pubDate: post.data.oppdatertDato ?? post.data.publisertDato,
      description: post.data.ingress || '',
      link: `${base}/${post.id}/`,
      content: sanitizeHtml(parser.render(post.body || '')),
    })),
  });
}
