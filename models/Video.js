const mongoose = require('mongoose');

// This defines the structure of the documents in our 'videos' collection
const videoSchema = new mongoose.Schema({
  videoId: {
    type: String,
    required: true,
    unique: true
  }
});

// This creates a model, which is what we use to interact with the collection
const Video = mongoose.model('Video', videoSchema);

module.exports = Video;