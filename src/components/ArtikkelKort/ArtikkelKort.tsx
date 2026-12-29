import React from 'react';
import { BLOGG_BASE } from '../../utils/rutar';
import TagLenkjer from './TagLenkjer';

export interface ArtikkelKortProps {
  tittel: string;
  slug: string;
  datoFormatert: string;
  ingress?: string;
  /** Kanoniske taggar. */
  tags?: string[];
  /** Liten variant, for «Les meir om emnet» under ein artikkel. */
  liten?: boolean;
}

/**
 * Eitt kort i `.artikkel-liste`. Brukt av innleggslista, tag-sidene og
 * relaterte artiklar. Stilen ligg i global.css, sidan han gjeld alle tre.
 */
const ArtikkelKort: React.FC<ArtikkelKortProps> = ({ tittel, slug, datoFormatert, ingress, tags = [], liten = false }) => {
  // Den vesle varianten står under ein seksjonstittel som alt er h2.
  const Overskrift = liten ? 'h3' : 'h2';
  return (
    <li className={liten ? 'artikkel-kort artikkel-kort--sm' : 'artikkel-kort'}>
      <div className="artikkel-kort__dato">{datoFormatert}</div>
      <div>
        <Overskrift className="artikkel-kort__tittel">
          <a href={`${BLOGG_BASE}/${slug}/`}>{tittel}</a>
        </Overskrift>
        {ingress && <p className="artikkel-kort__ingress">{ingress}</p>}
        {tags.length > 0 && (
          <div className="artikkel-kort__tags">
            <TagLenkjer tags={tags} />
          </div>
        )}
      </div>
    </li>
  );
};

export default ArtikkelKort;
