import { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomeView } from './components/home/HomeView';
import { PosterRoulette } from './components/picker/PosterRoulette';
import { SpotlightReveal } from './components/picker/SpotlightReveal';
import { MovieResult } from './components/picker/MovieResult';
import { SettingsView } from './components/settings/SettingsView';
import { HistoryView } from './components/history/HistoryView';
import { JournalModal } from './components/journal/JournalModal';
import { useMoviePicker } from './hooks/useMoviePicker';
import { usePreferences } from './hooks/usePreferences';
import { useWatchHistory } from './hooks/useWatchHistory';
import type { AppView } from './types/app';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [journalOpen, setJournalOpen] = useState(false);

  const { preferences, setPreferences } = usePreferences();
  const { history, watchedIds, addHistoryEntry, removeHistoryEntry } =
    useWatchHistory();
  const {
    pickerState,
    loading,
    error,
    watchedConfirmed,
    pickMovie,
    pickAnother,
    completeRoulette,
    completeReveal,
    markWatchedConfirmed,
    clearError,
    resetPicker,
  } = useMoviePicker(preferences, watchedIds);

  const handlePickMovie = () => {
    setJournalOpen(false);
    setView('picker');
    pickMovie();
  };

  const handlePickAnother = () => {
    setJournalOpen(false);
    pickAnother();
  };

  const handleSaveJournal = (rating: number | null, review: string) => {
    if (pickerState.status !== 'result') return;
    addHistoryEntry(pickerState.selectedMovie, rating, review);
    markWatchedConfirmed();
    setJournalOpen(false);
  };

  const handleNavigate = (nextView: AppView) => {
    setJournalOpen(false);
    if (nextView === 'home') {
      clearError();
      resetPicker();
    }
    setView(nextView);
  };

  const showingHome =
    view === 'home' || (view === 'picker' && pickerState.status === 'idle');

  return (
    <div className="min-h-screen flex flex-col bg-cinema-bg text-cinema-text">
      <Header currentView={view} onNavigate={handleNavigate} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 flex flex-col justify-center">
        {showingHome && (
          <div className="flex flex-col items-center">
            <HomeView loading={loading} onPickMovie={handlePickMovie} />
            {loading && (
              <p className="text-sm text-cinema-muted -mt-6">
                Finding a movie from TMDB...
              </p>
            )}
            {error && (
              <p
                role="alert"
                className="text-sm text-red-400/90 -mt-6 max-w-md text-center"
              >
                {error}
              </p>
            )}
          </div>
        )}

        {view === 'picker' && pickerState.status === 'selecting' && (
          <PosterRoulette
            candidates={pickerState.candidates}
            selectedMovie={pickerState.selectedSummary}
            onComplete={completeRoulette}
          />
        )}

        {view === 'picker' && pickerState.status === 'revealing' && (
          <SpotlightReveal
            movie={pickerState.selectedMovie}
            onComplete={completeReveal}
          />
        )}

        {view === 'picker' && pickerState.status === 'result' && (
          <MovieResult
            movie={pickerState.selectedMovie}
            watchedConfirmed={watchedConfirmed}
            loadingAnother={loading}
            error={error}
            onWatchThis={() => setJournalOpen(true)}
            onPickAnother={handlePickAnother}
          />
        )}

        {view === 'history' && (
          <HistoryView entries={history} onRemove={removeHistoryEntry} />
        )}

        {view === 'settings' && (
          <SettingsView
            preferences={preferences}
            onChange={setPreferences}
            onDone={() => handleNavigate('home')}
          />
        )}
      </main>

      {journalOpen && pickerState.status === 'result' && (
        <JournalModal
          movie={pickerState.selectedMovie}
          onSave={handleSaveJournal}
          onClose={() => setJournalOpen(false)}
        />
      )}

      <Footer />
    </div>
  );
}
