import React from 'react';
import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetchMusic';
import TrackList from './TrackList';
import { API_BASE_URL } from '../api/constants';

function AlbumDetailPage() {
  const { albumId } = useParams();

  // Fetch album details using the album ID
  const { data: albumDetailsData, loading: albumLoading, error: albumError } = useFetch(
    albumId ? `${API_BASE_URL}/album.php?m=${albumId}` : null
  );

  // Fetch album tracks using the album ID
  const { data: trackData, loading: trackLoading, error: trackError } = useFetch(
    albumId ? `${API_BASE_URL}/track.php?m=${albumId}` : null
  );

  const loading = albumLoading || trackLoading;
  const error = albumError || trackError;
  const album = albumDetailsData?.album?.[0];
  const tracks = trackData?.track;

  if (loading) return <p>Cargando detalles del álbum...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!album) return <p>No se encontraron detalles para este álbum.</p>;

  return (
    <div>
      <Link to={`/artist/${album.idArtist}`}>Volver a {album.strArtist}</Link>
      <h1>{album.strAlbum}</h1>
      {album.strAlbumThumb && <img src={album.strAlbumThumb} alt={`Portada de ${album.strAlbum}`} style={{ width: '200px', height: 'auto' }} />}
      <p><strong>Artista:</strong> {album.strArtist}</p>
      <p><strong>Año:</strong> {album.intYearReleased}</p>
      {(album.strDescriptionES || album.strDescriptionEN) && (
         <p><strong>Descripción:</strong> {album.strDescriptionES || album.strDescriptionEN}</p>
      )}
      <TrackList tracks={tracks} />
    </div>
  );
}

export default AlbumDetailPage;