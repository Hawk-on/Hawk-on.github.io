import { BLOGG_BASE } from './rutar';
import rss from '@astrojs/rss';
import { hentInnlegg, sistEndra } from './innlegg';
import type { APIContext } from 'astro';
import sanitizeHtml from 'sanitize-html';
import MarkdownIt from 'markdown-it';

// `html: true` fordi kjeldelista er skriven med <span>-element. Utan det vart
// dei escapa og viste som kode i feedlesaren. sanitizeHtml reinskar etterpå.
const parser = new MarkdownIt({ html: true });

/**
 * RSS-feeden. Ligg her og ikkje i ruta fordi to ruter serverer han: /blog/rss.xml
 * og den gamle /Blog/rss.xml. Stiane skil seg berre på bokstavstorleik, og
 * TypeScript nektar å importere den eine frå den andre.
 */
export async function GET(context: APIContext) {
  // Feeden er den nynorske. Engelske versjonar er omsetjingar av same tekst,
  // og ville berre dubla kvar oppføring for abonnenten.
  const innlegg = await hentInnlegg();

  return rss({
    title: 'hawk-on',
    description: 'Analysar av politikk, økonomi og teknologi.',
    site: context.site!.toString(),
    items: innlegg.map((post) => ({
      title: post.data.tittel,
      pubDate: sistEndra(post),
      description: post.data.ingress,
      link: `${BLOGG_BASE}/${post.id}/`,
      content: sanitizeHtml(parser.render(post.body || '')),
    })),
  });
}
