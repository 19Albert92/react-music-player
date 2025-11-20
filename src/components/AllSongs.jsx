import { useMusic } from "../context/usePlayer.js";

export const AllSongs = () => {
    const { allSongs, handlePlaySong, currentTrackIndex, play } = useMusic();

    const playTrackHandler = (song, key) => {
        handlePlaySong(song, key);

        setTimeout(() => {
            play();
        }, 200)
    }

    return (
        <div className="all-songs">
            <h2>All Songs ({allSongs.length})</h2>
            <div className="songs-grid">
                {allSongs.map((song, key) => (
                    <div
                        key={key}
                        className={`song-card ${currentTrackIndex === key ? "active" : ""}`}
                        onClick={() => playTrackHandler(song, key)}
                    >
                        <div className="song-info">
                            <h3 className="song-title">{song.title}</h3>
                            <p className="song-artist">{song.artist}</p>
                            <span className="song-duration">{song.duration}</span>
                        </div>
                        <div className="play-button">
                            {currentTrackIndex === key ? "♪" : "▶"}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};