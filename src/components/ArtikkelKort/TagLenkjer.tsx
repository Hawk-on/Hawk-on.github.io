import React from 'react';
import { BLOGG_BASE } from '../../utils/rutar';
import { visTag } from '../../utils/taggar';

/** Lenkjer til tag-sidene. Tek kanoniske taggar, ikkje rå frontmatter. */
const TagLenkjer: React.FC<{ tags: string[] }> = ({ tags }) => (
  <>
    {tags.map(tag => (
      <a
        key={tag}
        href={`${BLOGG_BASE}/tag/${tag}/`}
        className="tag"
        data-umami-event="tagg-klikk"
        data-umami-event-tag={tag}
      >
        {visTag(tag)}
      </a>
    ))}
  </>
);

export default TagLenkjer;
