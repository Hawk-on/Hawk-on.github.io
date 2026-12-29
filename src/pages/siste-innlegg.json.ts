import { hentInnlegg } from '../utils/innlegg';

export async function GET() {
  const sorterteInnlegg = (await hentInnlegg())
    .slice(0, 3)
    .map(i => ({
      tittel: i.data.tittel,
      dato: i.data.publisertDato,
      oppdatertDato: i.data.oppdatertDato,
      ingress: i.data.ingress,
      url: `https://hawk-on.github.io/blog/${i.id}/`
    }));

  return new Response(JSON.stringify(sorterteInnlegg), {
    headers: {
      'content-type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
