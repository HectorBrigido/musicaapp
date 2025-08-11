import React from 'react';

const TrackList = ({ tracks }) => {
  if (!tracks || tracks.length === 0) {
    return <h4>No se encontraron canciones para este álbum.</h4>;
  }

  return (
    <div>
      <h2>Canciones</h2>
      <ol>
        {tracks.map(track => (
          <li key={track.idTrack}>
            {track.strTrack} ({track.intDuration ? `${Math.floor(track.intDuration / 60000)}:${((track.intDuration % 60000) / 1000).toFixed(0).padStart(2, '0')}` : 'N/A'})
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TrackList;