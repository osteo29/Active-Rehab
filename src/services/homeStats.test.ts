import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {describe, expect, it} from 'vitest';
import {PLAN_PHASE_COUNT} from './homeStats';

type SourceProtocol = {name?: string; phases?: unknown[]};

describe('home hero phase stat', () => {
  it('matches the phase count the protocol source data actually uses', () => {
    const raw = readFileSync(resolve(process.cwd(), 'physiorehab-protocols-database/full_protocols.json'), 'utf8');
    const protocols = JSON.parse(raw) as SourceProtocol[];
    expect(protocols.length).toBe(100);

    const counts = new Map<number, number>();
    protocols.forEach((protocol) => {
      const phases = protocol.phases?.length ?? 0;
      counts.set(phases, (counts.get(phases) ?? 0) + 1);
    });

    const modal = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
    expect(modal).toBe(PLAN_PHASE_COUNT);

    const matching = counts.get(PLAN_PHASE_COUNT) ?? 0;
    // The hero states one number, so it has to hold for the large majority of the library.
    expect(matching / protocols.length).toBeGreaterThan(0.9);
  });
});
