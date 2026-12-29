import React from 'react';
import TagLenkjer from '../ArtikkelKort/TagLenkjer';
import { bloggTekst, type Sprak } from '../../utils/i18n-blogg';

interface ArtikkelMetaProps {
  datoFormatert: string;
  oppdatertFormatert?: string;
  lesetid?: number;
  tags: string[];
  sprak?: Sprak;
}

const ArtikkelMeta: React.FC<ArtikkelMetaProps> = ({ datoFormatert, oppdatertFormatert, lesetid, tags, sprak = 'nn' }) => {
  const t = bloggTekst(sprak);
  return (
    <div className="artikkel-header__meta">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        <span>{t.publisert}: {datoFormatert}</span>
        {oppdatertFormatert && oppdatertFormatert !== datoFormatert && (
          <span style={{ fontSize: '0.9em', opacity: 0.8 }}>{t.oppdatert}: {oppdatertFormatert}</span>
        )}
      </div>
      <span>{lesetid ? t.lesetid(lesetid) : ''}</span>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <TagLenkjer tags={tags} />
      </div>
    </div>
  );
};

export default ArtikkelMeta;
