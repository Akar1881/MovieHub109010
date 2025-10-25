# Kurdish Subtitle System

## Overview
This system automatically fetches English subtitles from external sources, translates them to Kurdish (Sorani), converts them to VTT format, and injects them into the video player.

## Features
- Automatic subtitle fetching for movies and TV shows
- Batch translation (200 lines at a time) for fast processing
- SRT to VTT conversion for web player compatibility
- Caching system to avoid re-fetching subtitles
- Progress tracking with visual feedback
- 3 retry attempts for failed subtitle fetches
- Graceful error handling with fallback to no subtitles

## File Structure
```
project/
├── subtitles/
│   ├── movies/
│   │   └── [tmdb_id]/
│   │       └── kurdish.vtt
│   └── tvshows/
│       └── [tmdb_id]/
│           └── season[num]/
│               └── episode[num]/
│                   └── kurdish.vtt
├── utils/
│   └── subtitle.js           # Core subtitle logic
└── routes/
    └── subtitle.js           # Subtitle API routes
```

## API Endpoints

### POST /subtitle/fetch
Fetches and translates subtitle for a movie or TV show episode.

**Request Body:**
```json
{
  "tmdbId": "550",
  "type": "movie",
  "season": null,
  "episode": null
}
```

**Response:**
```json
{
  "success": true,
  "subtitleUrl": "/subtitles/movies/550/kurdish.vtt",
  "fromCache": false
}
```

### GET /subtitle/serve/:tmdbId/:type/:filename
Serves the subtitle file with proper CORS headers.

**Query Parameters (for TV shows):**
- `season`: Season number
- `episode`: Episode number

## How It Works

1. User clicks "Watch" button on watch.ejs
2. JavaScript fetches subtitle via POST /subtitle/fetch
3. Backend checks if subtitle exists (cache)
4. If not cached:
   - Fetches English subtitle using wyzie-lib
   - Translates to Kurdish using googletrans (200 line batches)
   - Converts SRT to VTT format
   - Saves to disk
5. Returns subtitle URL to frontend
6. Frontend builds player URL with subtitle parameter
7. Player loads with Kurdish subtitle enabled

## Environment Variables
Add to your `.env` file:
```
TMDB_API_KEY=your_tmdb_api_key_here
```

## Dependencies
- `wyzie-lib` - Subtitle search library
- `googletrans` - Google Translate API wrapper
- `node-fetch` - HTTP requests

## Usage Example

### For Movies
```javascript
const result = await fetchAndTranslateSubtitle(tmdbId, 'movie');
```

### For TV Shows
```javascript
const result = await fetchAndTranslateSubtitle(tmdbId, 'tv', seasonNum, episodeNum);
```

## Error Handling
- If subtitle not found after 3 attempts, shows error message
- After 2 seconds, loads player without subtitle
- Error messages are user-friendly in Kurdish/English

## Performance
- Translation speed: ~200 lines per batch
- Average movie subtitle: 1000-1500 lines
- Total processing time: 30-60 seconds for new subtitles
- Cached subtitles: Instant load

## Maintenance
- Old subtitles are kept indefinitely for caching
- To clear cache, delete files in `subtitles/movies` or `subtitles/tvshows`
- Monitor disk space usage as subtitle files accumulate

## Future Improvements
- Add subtitle quality selection
- Support multiple languages
- Implement subtitle synchronization
- Add manual subtitle upload feature
