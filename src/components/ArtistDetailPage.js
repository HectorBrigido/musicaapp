import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetchMusic';
import AlbumResult from './AlbumResult';
import {
  ArtistWrapper,
  ArtistBanner,
  ArtistHeader,
  ArtistInfo,
  AlbumsSection,
  AlbumGrid,
} from './ArtistDetailPage.styles';
import { API_BASE_URL } from '../api/constants';

function ArtistDetailPage() {
  const { artistId } = useParams();
  // 1. Fetch artist details and albums in parallel using the artist ID.
  // This avoids a request waterfall and improves performance.
  const { data: artistData, loading: artistLoading, error: artistError } = useFetch(
    artistId ? `${API_BASE_URL}/artist.php?i=${artistId}` : null
  );

  // The API endpoint 'album.php?i=' fetches all albums for a given artist ID.
  const { data: albumData, loading: albumLoading, error: albumError } = useFetch(
    artistId ? `${API_BASE_URL}/album.php?i=${artistId}` : null
  );

  const loading = artistLoading || albumLoading;
  const error = artistError || albumError;
  const artist = artistData?.artists?.[0];
  const albums = albumData?.album;

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!artist) return <p>No se encontró el artista.</p>;

  return (
    <ArtistWrapper>
      {artist.strArtistBanner && <ArtistBanner src={artist.strArtistBanner} alt={`Banner de ${artist.strArtist}`} />}
      <ArtistHeader>
        <h1>{artist.strArtist}</h1>
        <p><strong>Género:</strong> {artist.strGenre || 'N/A'} &bull; <strong>País:</strong> {artist.strCountry || 'N/A'}</p>
      </ArtistHeader>
      <ArtistInfo>{artist.strBiographyES || artist.strBiographyEN}</ArtistInfo>
      <AlbumsSection>
        <h2>Álbumes</h2>
        {albums && albums.length > 0 ? <AlbumGrid>{albums.map(album => <AlbumResult key={album.idAlbum} album={album} />)}</AlbumGrid> : <p>No se encontraron álbumes para este artista.</p>}
      </AlbumsSection>
    </ArtistWrapper>
  );
}

export default ArtistDetailPage;