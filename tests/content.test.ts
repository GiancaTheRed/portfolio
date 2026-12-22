// CONTENT CHECKS: the texts and images of the site live in data files.
// These tests catch the mistakes that the type checker cannot see:
// missing image files, duplicated addresses, empty alternative texts, leftover drafts.
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import * as profileData from '../src/data/profile';
import { getProject, projects } from '../src/data/projects';
import { getTravel, travels } from '../src/data/travels';
import type { ImageData } from '../src/data/types';
import { videos } from '../src/data/videos';
import { decodeEmail } from '../src/email';

const images: ImageData[] = [
  ...projects.flatMap((p) => [...p.images, ...(p.video ? [p.video.poster] : [])]),
  ...travels.flatMap((t) => [t.cover, ...t.photos]),
  ...videos.map((v) => v.poster),
];

// Every string of a data structure, at any depth
const strings = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
const allTexts = strings([profileData, projects, travels, videos]);

describe('images', () => {
  it.each([...new Set(images.map((i) => i.base))])('%s exists in both sizes', (base) => {
    expect(existsSync(`public${base}-640.webp`)).toBe(true);
    expect(existsSync(`public${base}-1280.webp`)).toBe(true);
  });

  it('all have an alternative text', () => {
    expect(images.filter((i) => !i.alt.trim())).toEqual([]);
  });

  it('have valid proportions and focal points', () => {
    for (const { ratio, focus } of images) {
      if (ratio) expect(ratio).toMatch(/^\d+ \/ \d+$/);
      if (focus !== undefined) expect(focus >= 0 && focus <= 1).toBe(true);
    }
  });
});

describe('addresses', () => {
  it('project and trip slugs are unique and safe for a URL', () => {
    for (const list of [projects, travels]) {
      const slugs = list.map((item) => item.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('no project takes the address of the travel journal', () => {
    expect(getProject('travel')).toBeUndefined();
  });

  it('unknown slugs find nothing', () => {
    expect(getProject('nope')).toBeUndefined();
    expect(getTravel(undefined)).toBeUndefined();
  });

  it('all external links use https', () => {
    expect(allTexts.filter((t) => t.startsWith('http://'))).toEqual([]);
  });

  it('YouTube ids are well formed', () => {
    const ids = [...videos.map((v) => v.youtubeId), ...projects.flatMap((p) => (p.video ? [p.video.youtubeId] : []))];
    for (const id of ids) expect(id).toMatch(/^[\w-]{11}$/);
  });
});

describe('texts', () => {
  it('contain no email address in plain text, and the encoded one is valid', () => {
    const address = /[\w.+-]+@[\w-]+\.\w+/;
    expect(allTexts.filter((t) => address.test(t))).toEqual([]);
    expect(decodeEmail()).toMatch(address);
  });

  it('contain no drafts', () => {
    expect(allTexts.filter((t) => /TODO|PLACEHOLDER|lorem ipsum/i.test(t))).toEqual([]);
  });

  it('contain no em or en dashes', () => {
    expect(allTexts.filter((t) => /[\u2013\u2014]/.test(t))).toEqual([]);
  });
});
