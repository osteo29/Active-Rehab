// @vitest-environment jsdom

import {Suspense} from 'react';
import {cleanup, render, screen, waitFor} from '@testing-library/react';
import {MemoryRouter, useLocation} from 'react-router-dom';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

vi.mock('../services/languagePreference', () => ({
  getPreferredLanguage: vi.fn(() => 'ar'),
}));

vi.mock('../pages/HomeRoute', () => ({
  default: () => {
    const location = useLocation();
    return <div data-testid="home-route">{location.pathname}</div>;
  },
}));

vi.mock('../pages/CalculatorsPage', () => ({
  default: ({initialCalculatorId}: {initialCalculatorId?: string | null}) => {
    const location = useLocation();
    return (
      <div data-testid="calculators-page">
        <span>{location.pathname}</span>
        <span>{initialCalculatorId ?? 'no-calculator'}</span>
      </div>
    );
  },
}));

vi.mock('../pages/NutritionToolsPage', () => ({
  default: () => {
    const location = useLocation();
    return <div data-testid="nutrition-tools-page">{location.pathname}</div>;
  },
}));

vi.mock('../pages/PrivacyPolicy', () => ({
  default: () => {
    const location = useLocation();
    return <div data-testid="privacy-page">{location.pathname}</div>;
  },
}));

vi.mock('../pages/ExerciseRegionPage', () => ({
  default: () => {
    const location = useLocation();
    return <div data-testid="exercise-page">{location.pathname}</div>;
  },
}));

vi.mock('../pages/NotFound', () => ({
  default: () => <div data-testid="not-found">not-found</div>,
}));

import AppRoutes from './AppRoutes';

function renderRoutes(initialEntry: string) {
  return render(
    <Suspense fallback={<div>loading</div>}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <AppRoutes theme="light" onToggleTheme={() => {}} />
      </MemoryRouter>
    </Suspense>,
  );
}

describe('AppRoutes smoke tests', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('redirects the root route to the preferred language home', async () => {
    renderRoutes('/');

    await waitFor(() => {
      expect(screen.getByTestId('home-route')).toHaveTextContent('/ar/');
    });
  });

  it('redirects legacy non-prefixed routes to the language-prefixed equivalent', async () => {
    renderRoutes('/privacy');

    await waitFor(() => {
      expect(screen.getByTestId('privacy-page')).toHaveTextContent('/ar/privacy');
    });
  });

  it('renders the calculators page on its own route', async () => {
    renderRoutes('/en/calculators');

    await waitFor(() => {
      expect(screen.getByTestId('calculators-page')).toHaveTextContent('/en/calculators');
    });
  });

  it('opens a calculator detail route with the calculator preselected', async () => {
    renderRoutes('/en/calculators/bmi');

    await waitFor(() => {
      expect(screen.getByTestId('calculators-page')).toHaveTextContent('/en/calculators/bmi');
      expect(screen.getByTestId('calculators-page')).toHaveTextContent('BMI');
    });
  });

  it('renders the nutrition tools page', async () => {
    renderRoutes('/en/tools/nutrition');

    await waitFor(() => {
      expect(screen.getByTestId('nutrition-tools-page')).toHaveTextContent('/en/tools/nutrition');
    });
  });

  it('falls back to the calculators index when the calculator slug is unknown', async () => {
    renderRoutes('/en/calculators/not-a-real-calculator');

    await waitFor(() => {
      expect(screen.getByTestId('calculators-page')).toHaveTextContent('/en/calculators');
      expect(screen.getByTestId('calculators-page')).toHaveTextContent('no-calculator');
    });
  });
});
