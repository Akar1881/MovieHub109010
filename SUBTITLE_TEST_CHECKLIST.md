# Kurdish Subtitle System - Test Checklist

## Pre-Test Setup

- [ ] Ensure `.env` has `TMDB_API_KEY=your_actual_key`
- [ ] Run `npm install` to ensure all dependencies installed
- [ ] Start server with `npm start`
- [ ] Verify server starts without errors

## Test 1: Movie Subtitle - First Time

1. [ ] Navigate to any movie watch page (e.g., /watch/movie/550)
2. [ ] Verify "Watch" button appears in center of player area
3. [ ] Click "Watch" button
4. [ ] Verify button disappears
5. [ ] Verify progress bar appears
6. [ ] Verify text shows: "Fetching subtitle..."
7. [ ] Wait for progress to show: "Translating subtitle..."
8. [ ] Wait for progress to show: "Translation complete!"
9. [ ] Verify player loads after completion
10. [ ] Verify player has Kurdish subtitle option
11. [ ] Check subtitle works during playback

## Test 2: Movie Subtitle - Cached

1. [ ] Navigate to same movie again
2. [ ] Click "Watch" button
3. [ ] Verify process completes much faster (should be instant)
4. [ ] Verify text shows: "Subtitle loaded from cache!"
5. [ ] Verify player loads with subtitle

## Test 3: TV Show Subtitle - Season 1 Episode 1

1. [ ] Navigate to any TV show watch page (e.g., /watch/tv/1399)
2. [ ] Verify Season 1, Episode 1 is selected by default
3. [ ] Click "Watch" button
4. [ ] Verify progress tracking works
5. [ ] Verify player loads with subtitle
6. [ ] Verify subtitle is specific to S01E01

## Test 4: TV Show - Episode Change

1. [ ] While on TV show watch page
2. [ ] Change episode dropdown to Episode 2
3. [ ] Verify "Watch" button reappears
4. [ ] Click "Watch" button
5. [ ] Verify fetches NEW subtitle for Episode 2
6. [ ] Verify player loads with correct episode

## Test 5: TV Show - Season Change

1. [ ] While on TV show watch page
2. [ ] Change season dropdown to Season 2
3. [ ] Verify episode dropdown updates
4. [ ] Verify "Watch" button reappears
5. [ ] Select Episode 1 of Season 2
6. [ ] Click "Watch" button
7. [ ] Verify fetches subtitle for S02E01
8. [ ] Verify player loads correctly

## Test 6: Error Handling - No Subtitle Available

1. [ ] Navigate to an obscure/old movie (likely no subtitles)
2. [ ] Click "Watch" button
3. [ ] Wait for 3 retry attempts
4. [ ] Verify error message appears: "Sorry, couldn't find any subtitles"
5. [ ] Verify progress bar turns red
6. [ ] Wait 2 seconds
7. [ ] Verify player loads WITHOUT subtitle
8. [ ] Verify content still playable

## Test 7: File System Check

1. [ ] Navigate to `subtitles/movies/` directory
2. [ ] Verify folders created for tested movies (e.g., 550/)
3. [ ] Verify `kurdish.vtt` file exists in each folder
4. [ ] Open a .vtt file and verify format:
   ```
   WEBVTT

   1
   00:00:01.000 --> 00:00:04.000
   [Kurdish text here]
   ```

5. [ ] Navigate to `subtitles/tvshows/` directory
6. [ ] Verify structure: `[tmdb_id]/season1/episode1/kurdish.vtt`
7. [ ] Verify .vtt files exist for tested episodes

## Test 8: API Endpoints

1. [ ] Test POST `/subtitle/fetch` with curl or Postman:
   ```bash
   curl -X POST http://localhost:3000/subtitle/fetch \
   -H "Content-Type: application/json" \
   -d '{"tmdbId": "550", "type": "movie"}'
   ```
2. [ ] Verify response contains `success: true` and `subtitleUrl`
3. [ ] Test serve endpoint:
   ```bash
   curl http://localhost:3000/subtitles/movies/550/kurdish.vtt
   ```
4. [ ] Verify VTT content returned with proper headers

## Test 9: Performance Check

1. [ ] Test new subtitle fetch time (should be 30-60 seconds)
2. [ ] Test cached subtitle load time (should be < 1 second)
3. [ ] Monitor CPU during translation (may spike temporarily)
4. [ ] Check disk space usage in `subtitles/` folder

## Test 10: Browser Compatibility

Test on multiple browsers:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

## Test 11: Network Issues Simulation

1. [ ] Disconnect internet during subtitle fetch
2. [ ] Verify retry attempts occur
3. [ ] Verify error message appears
4. [ ] Reconnect internet
5. [ ] Try again, verify works

## Test 12: Multiple Users

1. [ ] Open watch page in multiple browser tabs
2. [ ] Click "Watch" in different tabs simultaneously
3. [ ] Verify all load correctly
4. [ ] Verify no file conflicts

## Expected Results Summary

✅ Watch button appears before player loads
✅ Progress tracking shows each step clearly
✅ Subtitles fetch and translate successfully
✅ Subtitles are cached for fast re-loading
✅ Player loads with Kurdish subtitle option
✅ Error handling works gracefully
✅ TV show episode/season changes trigger new fetches
✅ Files are organized correctly in filesystem
✅ No crashes or server errors

## Common Issues & Solutions

**Issue**: "Module not found" error
- Solution: Run `npm install`

**Issue**: Subtitle fetch times out
- Solution: Check TMDB_API_KEY in .env, verify internet connection

**Issue**: Translation fails
- Solution: Check googletrans package version, may need to update

**Issue**: Player not loading
- Solution: Check browser console, verify iframe not blocked

**Issue**: Subtitle not appearing in player
- Solution: Verify subtitle URL is accessible, check CORS headers

## Post-Test Cleanup

- [ ] Remove test subtitle files if needed:
  ```bash
  rm -rf subtitles/movies/*
  rm -rf subtitles/tvshows/*
  ```
- [ ] Verify gitignore prevents committing subtitle files
- [ ] Check server logs for any warnings

## Performance Metrics to Track

- Average subtitle fetch time: _____ seconds
- Average translation time: _____ seconds
- Cache hit rate: _____%
- Error rate: _____%
- Disk space used: _____ MB

## Sign-off

- [ ] All tests passed
- [ ] Documentation reviewed
- [ ] Ready for production

**Tested by**: _______________
**Date**: _______________
**Notes**: _______________
