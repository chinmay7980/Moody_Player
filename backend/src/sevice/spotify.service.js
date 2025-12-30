const axios = require('axios');
const querystring = require('querystring');

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

let accessToken = null;
let tokenExpiry = null;

const getAccessToken = async () => {
    if (accessToken && tokenExpiry && Date.now() < tokenExpiry) {
        return accessToken;
    }

    try {
        const response = await axios.post('https://accounts.spotify.com/api/token', 
            querystring.stringify({
                grant_type: 'client_credentials'
            }), {
            headers: {
                'Authorization': 'Basic ' + (Buffer.from(CLIENT_ID + ':' + CLIENT_SECRET).toString('base64')),
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        accessToken = response.data.access_token;
        tokenExpiry = Date.now() + (response.data.expires_in * 1000) - 60000;
        return accessToken;
    } catch (error) {
        console.error('Auth error:', error.message);
        throw new Error('Failed to authenticate with Spotify');
    }
};

const MOOD_SEARCH_TERMS = {
    happy: 'hot hits hindi',
    sad: 'sad songs hindi',
    angry: 'angry songs hindi',
    neutral: 'bollywood hits',
    surprised: 'energetic pop',
    disgusted: 'grunge alternative',
    fearful: 'dark ambient'
};

const searchTracks = async (mood) => {
    try {
        const token = await getAccessToken();
        const query = MOOD_SEARCH_TERMS[mood] || 'Top Hits';
        
        const response = await axios.get(`https://api.spotify.com/v1/search`, {
            headers: { 'Authorization': `Bearer ${token}` },
            params: {
                q: query,
                type: 'track',
                limit: 25
            }
        });

        if (!response.data?.tracks?.items) {
             return [];
        }

        return response.data.tracks.items
            .filter(item => item)
            .map(formatTrack);

    } catch (error) {
        console.error('Search error:', error.message);
        return [];
    }
};

const formatTrack = (track) => ({
    title: track.name,
    artist: track.artists.map(a => a.name).join(', '),
    audio: track.preview_url,
    spotifyId: track.id,
    image: track.album.images[0]?.url,
    externalUrl: track.external_urls.spotify,
    type: 'track'
});

module.exports = { searchTracks };
