const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const { fetchAndTranslateSubtitle, getSubtitlePath } = require('../utils/subtitle');

router.post('/fetch', async (req, res) => {
  try {
    const { tmdbId, type, season, episode } = req.body;

    if (!tmdbId || !type) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    if ((type === 'tv' || type === 'anime') && (!season || !episode)) {
      return res.status(400).json({ error: 'Season and episode required for TV shows' });
    }

    const result = await fetchAndTranslateSubtitle(
      tmdbId,
      type === 'movie' ? 'movie' : 'tv',
      season ? parseInt(season) : null,
      episode ? parseInt(episode) : null
    );

    if (result.success) {
      const relativePath = result.path.replace(path.join(__dirname, '..'), '');
      return res.json({
        success: true,
        subtitleUrl: relativePath.replace(/\\/g, '/'),
        fromCache: result.fromCache
      });
    } else {
      return res.status(404).json({
        success: false,
        error: result.error || 'Could not find any subtitles'
      });
    }
  } catch (error) {
    console.error('Subtitle fetch error:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error while fetching subtitles'
    });
  }
});

router.get('/serve/:tmdbId/:type/:filename', (req, res) => {
  try {
    const { tmdbId, type, filename } = req.params;
    const { season, episode } = req.query;

    let filePath;

    if (type === 'movie') {
      filePath = path.join(__dirname, '..', 'subtitles', 'movies', tmdbId, filename);
    } else {
      if (!season || !episode) {
        return res.status(400).send('Season and episode required for TV shows');
      }
      filePath = path.join(__dirname, '..', 'subtitles', 'tvshows', tmdbId, `season${season}`, `episode${episode}`, filename);
    }

    if (!fs.existsSync(filePath)) {
      return res.status(404).send('Subtitle not found');
    }

    res.setHeader('Content-Type', 'text/vtt');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.sendFile(filePath);
  } catch (error) {
    console.error('Subtitle serve error:', error);
    res.status(500).send('Error serving subtitle');
  }
});

module.exports = router;
