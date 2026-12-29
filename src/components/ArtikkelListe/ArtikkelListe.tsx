import React from 'react';
import { useArtikkelListe, type ListeInnlegg } from './useArtikkelListe';
import ArtikkelKort from '../ArtikkelKort/ArtikkelKort';
import './ArtikkelListe.css';
import { visTag } from '../../utils/taggar';

interface ArtikkelListeProps {
  alleInnlegg: ListeInnlegg[];
  sorterteTags: string[];
}

const ArtikkelListe: React.FC<ArtikkelListeProps> = ({ alleInnlegg, sorterteTags }) => {
  const { aktivTag, setAktivTag, filtrerteInnlegg, totalt, synlege } = useArtikkelListe(alleInnlegg);

  return (
    <>
      <div className="tag-strip">
        <button 
          className={`tag tag--filter ${aktivTag === 'alle' ? 'aktiv' : ''}`} 
          onClick={() => setAktivTag('alle')}
        >
          Alle
        </button>
        {sorterteTags.map(tag => (
          <button 
            key={tag}
            className={`tag tag--filter ${aktivTag === tag ? 'aktiv' : ''}`} 
            onClick={() => setAktivTag(tag)}
          >
            #{visTag(tag)}
          </button>
        ))}
      </div>

      <p className="tag-teljing">
        {synlege === totalt ? '' : `Viser ${synlege} av ${totalt} innlegg`}
      </p>

      <section>
        <p className="seksjon-tittel">Alle innlegg</p>
        <ul className="artikkel-liste">
          {filtrerteInnlegg.map(innlegg => <ArtikkelKort key={innlegg.slug} {...innlegg} />)}
        </ul>
      </section>
    </>
  );
};

export default ArtikkelListe;
