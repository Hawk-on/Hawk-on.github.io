import { useState } from 'react';

/** Det kortet og filteret treng. Heile innlegget skal ikkje serialiserast til islanden. */
export interface ListeInnlegg {
  tittel: string;
  slug: string;
  datoFormatert: string;
  ingress: string;
  tags: string[];
}

export const useArtikkelListe = (alleInnlegg: ListeInnlegg[]) => {
  const [aktivTag, setAktivTag] = useState('alle');

  const filtrerteInnlegg = aktivTag === 'alle' 
    ? alleInnlegg 
    : alleInnlegg.filter(i => i.tags.includes(aktivTag));

  const totalt = alleInnlegg.length;
  const synlege = filtrerteInnlegg.length;

  return {
    aktivTag,
    setAktivTag,
    filtrerteInnlegg,
    totalt,
    synlege
  };
};
