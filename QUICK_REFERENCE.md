# Kurdish Subtitle System - Quick Reference

## 🚀 Quick Start

1. Add to `.env`:
   ```
   TMDB_API_KEY=your_key_here
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start server:
   ```bash
   npm start
   ```

4. Test: Navigate to any movie/TV show watch page

## 📁 Key Files

| File | Purpose |
|------|---------|
| `utils/subtitle.js` | Core subtitle logic (127 lines) |
| `routes/subtitle.js` | API endpoints (77 lines) |
| `views/watch.ejs` | Modified with watch button overlay |
| `public/css/watch.css` | Overlay and progress styling |

## 🔧 API Endpoints

### Fetch Subtitle
```bash
POST /subtitle/fetch
{
  "tmdbId": "550",
  "type": "movie",
  "season": 1,      # For TV only
  "episode": 1      # For TV only
}
```

### Serve Subtitle
```bash
GET /subtitle/serve/:tmdbId/:type/kurdish.vtt
?season=1&episode=1  # For TV only
```

## 📂 File Structure

```
subtitles/
├── movies/
│   └── [tmdb_id]/kurdish.vtt
└── tvshows/
    └── [tmdb_id]/season[X]/episode[Y]/kurdish.vtt
```

## ⚙️ Key Functions

### Backend
- `fetchAndTranslateSubtitle(tmdbId, type, season, episode)` - Main function
- `translateSubtitle(content)` - Translates in 200-line batches
- `srtToVtt(content)` - Converts format

### Frontend
- `fetchSubtitle(tmdbId, type, season, episode)` - API call
- `buildPlayerUrl(subtitleUrl)` - Constructs embed URL
- `startWatching()` - Orchestrates the process

## 🎨 CSS Classes

- `.watch-overlay` - Full overlay container
- `.watch-btn` - Watch button styling
- `.subtitle-progress` - Progress container
- `.progress-bar` - Progress bar background
- `.progress-fill` - Animated fill
- `.progress-text` - Status text

## 📊 Performance

| Metric | Value |
|--------|-------|
| New subtitle | 30-60 sec |
| Cached subtitle | < 1 sec |
| Batch size | 200 lines |
| Retry attempts | 3 |
| Retry delay | 3 sec |

## 🛠️ Troubleshooting

### No subtitle found
- Check TMDB_API_KEY
- Verify internet connection
- Some content lacks English subs

### Slow translation
- Normal for first fetch
- Will be instant next time (cached)

### Player not loading
- Check browser console
- Verify CORS headers
- Test subtitle URL directly

## 🔍 Debugging

### Check cache
```bash
ls -R subtitles/
```

### Test API
```bash
curl -X POST http://localhost:3000/subtitle/fetch \
  -H "Content-Type: application/json" \
  -d '{"tmdbId":"550","type":"movie"}'
```

### View subtitle
```bash
curl http://localhost:3000/subtitles/movies/550/kurdish.vtt
```

### Clear cache
```bash
rm -rf subtitles/movies/*
rm -rf subtitles/tvshows/*
```

## 📈 Monitoring

### Check storage
```bash
du -sh subtitles/
```

### Watch logs
```bash
npm start | grep -i subtitle
```

### Count cached files
```bash
find subtitles/ -name "*.vtt" | wc -l
```

## 🎯 User Flow

1. Click "Watch" button
2. See progress: "Fetching..."
3. See progress: "Translating..."
4. See progress: "Complete!"
5. Player loads with Kurdish subtitle

## ⚠️ Important Notes

- First load: Slow (translation required)
- Cached load: Instant
- Subtitles saved forever (until manual cleanup)
- TMDB_API_KEY required
- Error = 3 retries then load without subtitle
- TV shows: Button reappears on episode change

## 📚 Documentation

- `SUBTITLE_SYSTEM.md` - Technical details
- `SETUP_SUBTITLES.md` - Setup guide
- `SUBTITLE_TEST_CHECKLIST.md` - Testing
- `IMPLEMENTATION_SUMMARY.md` - Full overview
- `QUICK_REFERENCE.md` - This file

## 💡 Quick Tips

1. **Test with popular movie first** (e.g., Fight Club - ID 550)
2. **Wait patiently on first load** (translation takes time)
3. **Second load should be instant** (cached)
4. **Check browser console** if issues occur
5. **Verify .env has TMDB_API_KEY** before starting

## 🆘 Emergency Commands

### Restart server
```bash
pkill node && npm start
```

### Reset everything
```bash
rm -rf subtitles/* node_modules/
npm install
npm start
```

### Check dependencies
```bash
npm list wyzie-lib googletrans
```

## ✅ Success Indicators

- ✅ Watch button appears centered
- ✅ Progress bar animates smoothly
- ✅ Status text updates clearly
- ✅ Player loads with subtitle
- ✅ Second load is instant
- ✅ No console errors
- ✅ Files created in subtitles/

## 🚫 Common Mistakes

1. ❌ Forgetting TMDB_API_KEY in .env
2. ❌ Not running npm install
3. ❌ Expecting instant first load
4. ❌ Not checking browser console
5. ❌ Testing with obscure content (no subs available)

## 📞 Getting Help

1. Check browser console
2. Check server logs
3. Verify .env configuration
4. Test API endpoints directly
5. Review documentation files
6. Check network tab in DevTools

---

**Quick Status Check**
```bash
# Dependencies installed?
npm list | grep -E "wyzie-lib|googletrans"

# Directories exist?
ls -la subtitles/

# Server running?
curl http://localhost:3000

# TMDB key set?
grep TMDB_API_KEY .env
```

**All green?** → Ready to test! 🎉
