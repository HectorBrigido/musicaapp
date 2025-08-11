import React from 'react';
import { ResultItem, ResultLink, ResultImage, ResultInfo } from './ArtistResult.styles';

const ArtistResult = ({ artist }) => {
  return (
    <ResultItem>
      <ResultLink to={`/artist/${artist.idArtist}`}>
        {artist.strArtistThumb && (
          <ResultImage src={artist.strArtistThumb} alt={`Foto de ${artist.strArtist}`} />
        )}
        <ResultInfo>
          <h3>{artist.strArtist}</h3>
          <p>Género: {artist.strGenre || 'N/A'}</p>
          <p>País: {artist.strCountry || 'N/A'}</p>
        </ResultInfo>
      </ResultLink>
    </ResultItem>
  );
};

export default ArtistResult;