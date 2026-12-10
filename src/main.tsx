import {migrateLegacyStorageKeys} from './services/storageMigration';
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import RouterApp from './RouterApp';
import {applyThemePreference, getStoredThemePreference} from './hooks/useStoredTheme';
import {initConsentGatedScripts} from './services/consentLoader';
import {isChunkLoadError, recoverFromStaleChunk} from './services/staleChunkRecovery';
import './index.css';

// A tab left open across a deploy asks for chunk files the new build removed. One guarded
// reload picks up the current build instead of showing the visitor an error card.
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  recoverFromStaleChunk();
});

window.addEventListener('unhandledrejection', (event) => {
  if (isChunkLoadError(event.reason)) {
    recoverFromStaleChunk();
  }
});

migrateLegacyStorageKeys();
applyThemePreference(getStoredThemePreference());
initConsentGatedScripts();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <RouterApp />
    </BrowserRouter>
  </StrictMode>,
);

window.requestAnimationFrame(() => {
  const splash = document.getElementById('boot-splash');
  splash?.classList.add('is-hidden');
  window.setTimeout(() => splash?.remove(), 450);
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Ignore registration errors in unsupported environments.
    });
  });
}
