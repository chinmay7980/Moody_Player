import React, { useState } from 'react'
import './Moodsongs.css'

const Moodsongs = ({ songs }) => {
    const [isPlaying, setIsPlaying] = useState(null)

    const handlePlayPause = (index) => {
        if (isPlaying === index) {
            setIsPlaying(null)
        } else {
            setIsPlaying(index)
        }
    }
    return (
        <div className="mood-songs">
            <h2>Recommended Songs</h2>
            {songs.map((song, index) => (
                <div className='song-card' key={index} style={{ marginBottom: '1.5rem' }}>
                    {song.spotifyId ? (
                        <iframe
                            style={{ borderRadius: '12px' }}
                            src={`https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator`}
                            width="100%"
                            height="152"
                            frameBorder="0"
                            allowFullScreen=""
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy">
                        </iframe>
                    ) : (
                        <div className='song' key={index}>
                            <div className="title">
                                <h3>{song.title}</h3>
                                <p>{song.artist}</p>
                            </div>
                            <div className="play-pause-button">
                                {
                                    isPlaying === index &&
                                    <audio src={song.audio} style={{
                                        display: 'none'
                                    }}
                                        autoPlay={isPlaying === index}
                                    ></audio>
                                }
                                <button onClick={() => handlePlayPause(index)}>
                                    {isPlaying === index ? <i className="ri-pause-fill"></i> : <i className="ri-play-circle-fill"></i>}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}

export default Moodsongs
