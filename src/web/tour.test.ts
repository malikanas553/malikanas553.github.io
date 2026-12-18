import { describe, expect, it } from 'vitest';
import { SITES, framesFor } from './tour';

describe('device lab', () => {
  it('has three tour stops per site', () => {
    for (const s of SITES) expect(s.stops).toHaveLength(3);
  });
  it('loads the phone frame only when Phone or Both is chosen', () => {
    expect(framesFor('laptop', false)).toEqual({ laptop: true, phone: false });
    expect(framesFor('both', false)).toEqual({ laptop: true, phone: true });
    expect(framesFor('phone', false)).toEqual({ laptop: false, phone: true });
  });
  it('shows a single phone device on mobile', () => {
    expect(framesFor('both', true)).toEqual({ laptop: false, phone: true });
  });
});
