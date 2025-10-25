# Kurdish Subtitle System - Quick Setup Guide

## Installation Complete ✓

Your streaming platform now has automatic Kurdish subtitle support!

## What Was Added

### 1. Dependencies
- `wyzie-lib` - Fetches subtitles from multiple sources
- `googletrans` - Translates to Kurdish (Sorani)

### 2. New Files
- `utils/subtitle.js` - Core subtitle logic (fetch, translate, convert)
- `routes/subtitle.js` - API endpoints for subtitles
- `subtitles/movies/` - Storage for movie subtitles
- `subtitles/tvshows/` - Storage for TV show subtitles

### 3. Modified Files
- `app.js` - Added subtitle routes and static file serving
- `views/watch.ejs` - Added Watch button overlay with progress tracking
- `public/css/watch.css` - Styled the overlay and progress bar

## Configuration

Add to your `.env` file:
```bash
TMDB_API_KEY=your_actual_tmdb_api_key_here
```

## How It Works

1. **User Experience:**
   - User navigates to watch page
   - Sees "Watch" button overlay on player
   - Clicks Watch button
   - Progress bar shows: "Fetching subtitle..." → "Translating subtitle..." → "Translation complete!"
   - Player loads with Kurdish subtitle enabled

2. **For TV Shows:**
   - User selects season/episode
   - Watch button reappears for new episode
   - Process repeats for each episode

3. **Caching:**
   - Subtitles are saved locally after first fetch
   - Subsequent loads are instant (from cache)

## Testing

1. Start your server:
```bash
npm start
```

2. Navigate to any movie or TV show watch page

3. Click the "Watch" button

4. Observe the progress tracking

5. Player should load with Kurdish subtitle option

## Error Handling

If subtitle fetch fails:
- System retries 3 times automatically
- After 3 failed attempts, shows error message
- Player loads without subtitle after 2 seconds
- User can still watch content

## Performance Notes

- **New subtitle**: 30-60 seconds (download + translate + convert)
- **Cached subtitle**: Instant load
- **Translation**: 200 lines per batch
- **Average movie**: 1000-1500 subtitle lines

## File Storage

Subtitles are stored in:
```
subtitles/
├── movies/
│   └── [tmdb_id]/
│       └── kurdish.vtt
└── tvshows/
    └── [tmdb_id]/
        └── season[X]/
            └── episode[Y]/
                └── kurdish.vtt
```

## API Usage

### Fetch Subtitle
```javascript
POST /subtitle/fetch
Body: {
  "tmdbId": "550",
  "type": "movie"
}
```

### For TV Shows
```javascript
POST /subtitle/fetch
Body: {
  "tmdbId": "1399",
  "type": "tv",
  "season": 1,
  "episode": 1
}
```

## Player Integration

The subtitle is automatically added to the embed player URL:
```
https://vidlink.pro/movie/550?sub_file=http://yourdomain.com/subtitles/movies/550/kurdish.vtt&sub_label=Kurdish
```

## Troubleshooting

**Subtitle not found:**
- Check TMDB_API_KEY is set in .env
- Verify internet connection
- Some content may not have English subtitles available

**Translation slow:**
- Normal for first-time fetch
- Will be instant on subsequent loads (cached)

**Player not loading:**
- Check browser console for errors
- Verify subtitle route is accessible
- Check CORS headers are properly set

## Maintenance

**Clear cache:**
```bash
rm -rf subtitles/movies/*
rm -rf subtitles/tvshows/*
```

**Monitor storage:**
```bash
du -sh subtitles/
```

**Backup subtitles:**
```bash
tar -czf subtitles-backup.tar.gz subtitles/
```

## Support

For issues or questions, check:
- Browser console for JavaScript errors
- Server logs for API errors
- Network tab for failed requests

## Next Steps

Consider implementing:
- Multiple language support
- Subtitle quality selection
- Manual subtitle upload
- Subtitle timing adjustment
- User-submitted translations
