
# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# ONEFILM — One Day, One Movie

**Version:** 1.0
**Product Type:** Personal Web Application
**Status:** Initial MVP
**Primary Goal:** Discover one movie worth watching every day.

---

## 1. Product Overview

### 1.1 Product Concept

ONEFILM is a personal movie picker designed to eliminate the difficulty of choosing what movie to watch.

Instead of endlessly browsing movie catalogs, users can simply press one button and let the application select a movie for them.

The application combines:

- Random movie selection.
- Personalized movie preferences.
- Cinematic selection animations.
- Watch history and personal ratings.

The experience should feel like having a personal movie curator.

### 1.2 Product Philosophy

**One day. One movie. No overthinking.**

The application should prioritize simplicity, discovery, and enjoyment.

The interface must not overwhelm users with too many buttons, filters, menus, or information.

Features should appear progressively, only when they are relevant.

---

## 2. Target Users

Primary target:

- Individual movie enthusiasts.
- People who struggle to decide what to watch.
- Users who want to discover movies outside their usual preferences.
- People interested in maintaining a daily movie-watching habit.

Initial release is designed for personal use, without user authentication or multi-user functionality.

---

## 3. Design Direction

### 3.1 Visual Identity

Design style: **Minimalist Cinematic**

Visual characteristics:

- Dark charcoal or near-black background.
- Warm white typography.
- Subtle warm gold accents.
- Large movie posters.
- Generous negative space.
- Smooth transitions and subtle animations.
- Minimal visual distractions.

The application should feel like a premium independent cinema experience, not a traditional movie database dashboard.

### 3.2 UI Principles

1. Keep the homepage clean and uncluttered.
2. Show only the primary action by default.
3. Hide secondary features behind contextual menus or icons.
4. Avoid unnecessary buttons.
5. Use smooth transitions between application states.
6. Prioritize movie artwork and typography.
7. Make the interface responsive on desktop and mobile.

### 3.3 Typography and Layout

Use modern, readable typography.

Recommended direction:

- Elegant display typography for movie titles and headlines.
- Clean sans-serif typography for descriptions and interface elements.
- Consistent spacing and alignment.
- Centered primary content.

---

## 4. Core Features

### 4.1 Homepage

The homepage is the application's primary screen.

It should contain:

**Header**

- ONEFILM logo or wordmark.
- Small History icon.
- Small Settings icon.

**Main Content**

- Current date.
- Main headline: "One day. One movie."
- Supporting text: "Let us find something worth watching."
- Primary CTA: "Pick my movie."

No movie grid, extensive filtering panel, or multiple recommendation cards should appear on the initial screen.

### 4.2 Movie Picker

The primary functionality of the application.

When the user clicks "Pick my movie":

1. Retrieve eligible movies based on user preferences.
2. Exclude movies already watched.
3. Use the recommendation logic to determine a movie.
4. Start the selection animation.
5. Reveal the selected movie.

The selection should feel random and surprising while respecting user preferences.

### 4.3 Cinematic Selection Animation

The animation combines two concepts:

**Phase 1 — Poster Roulette**

- Multiple movie posters appear in a horizontal carousel.
- Posters move rapidly from right to left.
- The animation gradually slows down.
- Movement should feel natural, not mechanical.

**Phase 2 — Cinematic Reveal**

- The carousel stops on the selected movie.
- The background gradually darkens.
- A subtle spotlight or glow appears.
- The selected poster scales up smoothly.
- The movie title appears with a fade-in transition.

**Phase 3 — Movie Result**

Display:

- Movie poster.
- Movie title.
- Release year.
- Genre.
- Runtime.
- TMDB rating.
- Short synopsis.

Available actions:

- "I'll watch this"
- "Pick another"

Secondary actions should only appear after the movie has been revealed.

Animation requirements:

- Smooth easing.
- No sudden jumps.
- No excessive flashing.
- Avoid unnecessary animation delays.
- Provide a reduced-motion alternative.
- Ensure the selected movie matches the actual result, not just the visual animation.

### 4.4 Movie Preferences

Preferences should be hidden behind the Settings icon.

Users can configure:

**Genres**

- Action
- Adventure
- Animation
- Comedy
- Crime
- Documentary
- Drama
- Fantasy
- Horror
- Mystery
- Romance
- Sci-Fi
- Thriller

**Additional Preferences**

- Preferred release year range.
- Maximum movie duration.
- Preferred language or country.
- Minimum rating.
- Excluded genres.

Preferences should be optional. The application must work even when users have not configured anything.

### 4.5 Movie Details

After the selection animation, display the movie information.

Required information:

- Movie title.
- Original title when relevant.
- Release year.
- Poster.
- Genres.
- Runtime.
- Rating.
- Overview.

Use real movie information from TMDB.

Do not generate fictional movie information.

### 4.6 Watch History

Accessible through the History icon.

Display a simple chronological list of movies the user has watched.

Each entry contains:

- Movie poster.
- Movie title.
- Date watched.
- Personal rating.

Users should be able to open a movie entry to see its details.

Allow users to remove an incorrect history entry.

### 4.7 Movie Journal

After watching a movie, users can:

- Mark it as watched.
- Give a personal rating from 1–10.
- Write an optional short review.

The journal should remain simple and unobtrusive.

---

## 5. Selection & Filtering System

Movie selection is powered directly by TMDB discovery, user-defined filters, and random curation—without external AI models.

### 5.1 Selection Responsibilities

- Respect user preferences (genres, excluded genres, release year range, max runtime, minimum rating, and original language).
- Exclude watched movies by default.
- Avoid repeating recently skipped recommendations when possible.
- Select a random eligible candidate from valid TMDB results.

### 5.2 Selection Rules

- Only recommend movies retrieved from TMDB.
- Exclude watched movies by default.
- Respect user-defined restrictions.
- Avoid repeating recently rejected recommendations when possible.
- Never fabricate movie ratings, release dates, or runtime.

### 5.3 Architecture

1. Client sends active preference filters to the server-side API.
2. Backend queries TMDB `/discover/movie` with `TMDB_API_KEY`.
3. Application filters out watched and recently skipped movie IDs.
4. A random eligible movie is selected and its full details are fetched from `/movie/{id}`.
5. The selected movie is presented through the roulette and spotlight animations.

---

## 6. Application Navigation

Keep navigation minimal.

Primary navigation:

- Home.
- History.
- Settings.

These should not appear as a large navigation menu.

Use small icons in the header.

Additional functionality should be contextual.

---

## 7. Technical Requirements

### 7.1 Recommended Technology Stack

Frontend:

- React.
- Vite.
- TypeScript.
- Tailwind CSS.

Animation:

- Framer Motion.

Movie Database:

- TMDB API.

Storage:

- LocalStorage for initial user preferences and watch history.

Backend:

- A lightweight server-side API or serverless functions to protect API keys.

### 7.2 External API

**TMDB API**

Used for:

- Movie discovery.
- Movie metadata.
- Movie posters.
- Movie genres.
- Movie ratings.
- Movie details.

Official documentation:
https://developer.themoviedb.org/docs

TMDB attribution requirements must be followed.

### 7.3 Security

- Never expose private API keys in frontend code.
- Store secrets in environment variables.
- Keep external API requests behind a server-side endpoint.
- Do not commit API keys to Git.

### 7.4 Data Persistence

For the initial MVP, LocalStorage is sufficient.

Store:

- User preferences.
- Watched movies.
- Personal ratings.
- Reviews.
- Previously selected movies where needed.

No account system or cloud database is required in version 1.

---

## 8. Application Pages and States

The application should have the following main states:

1. Home — default landing screen.
2. Selecting — poster roulette animation.
3. Revealing — cinematic spotlight animation.
4. Movie Result — selected movie details.
5. History — watched movies.
6. Settings — preferences.
7. Journal — personal movie review.

Use state-based rendering instead of navigating to unnecessary separate pages for every interaction.

---

## 9. Error Handling

The application must handle:

- TMDB API unavailable.
- No movies matching the current filters.
- Missing movie posters.
- Invalid API responses.
- Network errors.
- Empty watch history.
- LocalStorage unavailable or corrupted.

Provide simple, understandable error messages.

---

## 10. MVP Scope

### Must Have

- Clean cinematic homepage.
- TMDB integration.
- Random movie selection.
- Poster Roulette animation.
- Spotlight Reveal animation.
- Movie details.
- Basic preferences.
- Watch history.
- LocalStorage persistence.

### Should Have

- Personal movie ratings.
- Short movie reviews.
- Responsive mobile layout.

### Not Included in Version 1

- User authentication.
- Social features.
- Multiple user profiles.
- Public movie reviews.
- Streaming integration.
- Subscription functionality.
- Complex recommendation analytics.
- Advanced machine learning model training.

Keep the first version focused.

---

## 11. Development Roadmap

Build the application incrementally.

**Phase 1 — Foundation**

- Initialize project.
- Configure dependencies.
- Establish folder structure.
- Build basic application layout.

**Phase 2 — Visual Design**

- Implement homepage.
- Create header and navigation.
- Implement dark cinematic design.
- Make responsive layouts.

**Phase 3 — Movie Database**

- Connect TMDB.
- Retrieve movie lists.
- Display movie posters and metadata.
- Implement basic filtering.

**Phase 4 — Movie Picker**

- Implement random selection logic.
- Build Poster Roulette.
- Build Spotlight Reveal.
- Implement result screen.

**Phase 5 — Personalization**

- Implement preferences.
- Add watch history.
- Add movie journal.
- Implement LocalStorage.

**Phase 6 — Testing and Polish**

- Test application states.
- Fix bugs.
- Optimize animations.
- Check responsiveness.
- Improve accessibility.

---

## 12. Acceptance Criteria

The MVP is considered functional when:

1. The homepage loads with a clean, minimal layout.
2. Users can select a movie using one primary button.
3. Movie posters animate through the roulette sequence.
4. The animation transitions smoothly into the cinematic reveal.
5. The revealed movie matches the actual selected movie.
6. Movie details come from TMDB.
7. Users can change their preferences.
8. Watched movies are excluded from future recommendations by default.
9. Watch history persists after refreshing the browser.
10. The interface works on desktop and mobile.
11. API keys are not exposed in client-side code.

---

## 13. Instructions for AI Development Agent (Antigravity)

Treat this PRD as the main product specification.

Important development instructions:

1. Do not attempt to build the entire application in one step.
2. Work incrementally according to the development roadmap.
3. Before implementing each phase, briefly explain the intended changes.
4. Maintain clean, reusable, and understandable code.
5. Avoid unnecessary dependencies.
6. Do not introduce features outside the MVP without approval.
7. Prioritize functionality before decorative details.
8. Test each major feature before proceeding.
9. Do not hardcode movie information when it should come from TMDB.
10. Never expose API secrets in frontend code.
11. Keep the interface minimal and avoid unnecessary buttons.
12. Preserve the established visual identity throughout development.

**Most importantly: Build a working product, not just a beautiful mockup.**

The first task should be Phase 1: project initialization and basic structure. Do not proceed to later phases until the foundation is working.

---

## 14. Final Product Vision

ONEFILM should make choosing a movie effortless.

The user opens the application, sees a simple interface, presses one button, watches an entertaining selection animation, and discovers a movie worth watching.

No endless scrolling. No decision fatigue.

**One day. One movie. Just press play.**
