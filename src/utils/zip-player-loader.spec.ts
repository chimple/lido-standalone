import { describe, expect, it } from '@jest/globals';
import { canReuseRegisteredZipRuntime, getExistingRegistrationNames } from './zip-player-loader';

const registry = (registered: string[]) => ({
  get: (name: string): CustomElementConstructor | undefined =>
    registered.includes(name) ? (class {} as unknown as CustomElementConstructor) : undefined,
});

describe('ZIP player runtime compatibility guard', () => {
  it('recognizes registered player elements', () => {
    expect(getExistingRegistrationNames(registry([]))).toEqual([]);
    expect(getExistingRegistrationNames(registry(['lido-home', 'lido-root']))).toEqual([
      'lido-home',
      'lido-root',
    ]);
  });

  it('reuses only a matching registered runtime', () => {
    expect(canReuseRegisteredZipRuntime(['lido-home'], 'same', 'same')).toBe(true);
    expect(canReuseRegisteredZipRuntime(['lido-home'], 'old', 'new')).toBe(false);
    expect(canReuseRegisteredZipRuntime([], 'same', 'same')).toBe(false);
  });
});
