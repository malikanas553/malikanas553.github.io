import { describe, expect, it } from 'vitest';
import { briefText, buildStage, displayName, flyTransform, mailtoBrief, slugFor, wordsShown } from './logic';

describe('slugFor', () => {
  it('keeps lowercase letters and digits only', () => expect(slugFor("Layla's Bakery")).toBe('laylasbakery.com'));
  it('falls back for blank input', () => expect(slugFor('  ')).toBe('yourbusiness.com'));
  it('falls back for emoji-only input', () => expect(slugFor('☕☕')).toBe('yourbusiness.com'));
});

describe('displayName', () => {
  it('falls back when empty', () => expect(displayName('')).toBe('Your Business'));
  it('caps at 28 characters', () => expect(displayName('x'.repeat(40))).toHaveLength(28));
});

describe('buildStage', () => {
  it('clamps below 0', () => expect(buildStage(-1)).toBe(0));
  it('maps .2 to stage 1', () => expect(buildStage(0.2)).toBe(1));
  it('maps .95 to stage 5', () => expect(buildStage(0.95)).toBe(5));
  it('clamps above 1', () => expect(buildStage(2)).toBe(5));
});

describe('wordsShown', () => {
  it('shows none before the words stage', () => expect(wordsShown(0.2, 4)).toBe(0));
  it('shows all by the end of the words stage', () => expect(wordsShown(0.47, 4)).toBe(4));
});

describe('flyTransform', () => {
  it('starts at scale 1', () => expect(flyTransform(0, 1280, 800, 620).laptop.s).toBe(1));
  it('fills the screen while holding on eTech', () => {
    const t = flyTransform(0.4, 1280, 800, 620);
    expect(t.laptop.s).toBeGreaterThan(1.9);
    expect(t.cap).toBe(1);
  });
  it('ends with the phone fully in and upright', () => {
    const t = flyTransform(1, 1280, 800, 620);
    expect(t.phone.o).toBe(1);
    expect(t.phone.rot).toBe(0);
    expect(t.cap).toBe(2);
  });
  it('recomputes the fill scale for a narrow phone viewport', () => {
    expect(flyTransform(0.4, 375, 812, 300).laptop.s).toBeGreaterThan(flyTransform(0.4, 1280, 800, 620).laptop.s);
  });
});

const answers = { needs: ['A new website'], kind: 'Shop', extras: [], when: 'No rush', name: 'Sara', note: '' };

describe('briefText', () => {
  it('lists the answers', () => {
    const t = briefText(answers);
    expect(t).toContain('• What I need: A new website');
    expect(t).toContain('• Must-haves: -');
    expect(t.trim().endsWith('Sara')).toBe(true);
  });
  it('adds no empty notes block when the note is blank', () => expect(briefText(answers)).not.toMatch(/\n\n\n/));
  it('includes the note when given', () => expect(briefText({ ...answers, note: 'Cakes too' })).toContain('Cakes too'));
});

describe('mailtoBrief', () => {
  it('addresses Malik with a named subject', () => {
    const m = mailtoBrief(answers);
    expect(m.startsWith('mailto:malikanas553@gmail.com?subject=')).toBe(true);
    expect(decodeURIComponent(m)).toContain('Website project from Sara');
  });
  it('uses a plain subject without a name', () => expect(decodeURIComponent(mailtoBrief({ ...answers, name: '' }))).toContain('subject=Website project&'));
});
