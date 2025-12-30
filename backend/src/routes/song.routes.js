const express = require('express')
const multer = require('multer')
const uploadFile = require('../sevice/storage.service')
const songModel = require('../models/song.model.js')
const router = express.Router()
const { searchTracks } = require('../sevice/spotify.service');

router.get('/spotify/recommendations', async (req, res) => {
    try {
        const { mood } = req.query;
        const tracks = await searchTracks(mood);
        res.status(200).json({ 
            message: 'Spotify tracks fetched', 
            songs: tracks 
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching from Spotify', error: error.message });
    }
});

const upload = multer({storage:multer.memoryStorage()})

router.post('/songs', upload.single('audio'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No audio file uploaded' });
      }
  
      const fileData = await uploadFile(req.file);
  
      const song = await songModel.create({
        title: req.body.title,
        artist: req.body.artist,
        audio: fileData.url,
        mood: req.body.mood
      });
  
      res.status(201).json({
        message: 'Song created successfully',
        song
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Error creating song', error: err.message });
    }
  });
  
router.get('/songs',async(req,res)=>{
    const {mood} = req.query

    const songs = await songModel.find({
        mood
    })

    res.status(200).json({
        message:'song fecthed sucessfully',
        songs
    })
})


module.exports = router

