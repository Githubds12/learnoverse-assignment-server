require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const axios = require('axios'); // <-- Import axios
const Video = require('./models/Video');

const app = express();
const PORT = 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully.'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/videos', async (req, res) => {
  try {
    // 1. Get the list of videoId's from our database
    const videosFromDB = await Video.find({});
    if (videosFromDB.length === 0) {
      return res.json([]);
    }

    // 2. Create a comma-separated string of all video IDs for the API call
    const videoIdsString = videosFromDB.map(video => video.videoId).join(',');

    // 3. Call the YouTube Data API to get the metadata for all videos at once
    const youtubeResponse = await axios.get('https://www.googleapis.com/youtube/v3/videos', {
      params: {
        part: 'snippet,contentDetails', // We want title, thumbnails, channel, duration, etc.
        id: videoIdsString,
        key: process.env.YOUTUBE_API_KEY
      }
    });

    // 4. Send the enriched data from YouTube back to the client
    res.json(youtubeResponse.data.items);

  } catch (error) {
    console.error('Error fetching videos:', error.message);
    res.status(500).json({ message: 'Error fetching videos' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});