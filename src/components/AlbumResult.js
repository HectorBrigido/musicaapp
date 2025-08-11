import React from 'react';
import { AlbumCard, AlbumLink, AlbumImage, AlbumInfo } from './AlbumResult.styles';

const AlbumResult = ({ album }) => {
  return (
    <AlbumCard>
      <AlbumLink to={`/album/${album.idAlbum}`}>
        {album.strAlbumThumb && (
          <AlbumImage src={album.strAlbumThumb} alt={`Portada del álbum ${album.strAlbum}`} />
        )}
        <AlbumInfo>
          <h3>{album.strAlbum} ({album.intYearReleased})</h3>
        </AlbumInfo>
      </AlbumLink>
    </AlbumCard>
  );
};

export default AlbumResult;