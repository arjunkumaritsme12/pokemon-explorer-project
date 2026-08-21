import type { PokemonType } from '../types/pokemon';

interface TypeStyle {
  bg: string;
  text: string;
  glyph: string;
}

export const TYPE_STYLES: Record<PokemonType, TypeStyle> = {
  normal: { bg: '#A8A995', text: '#3A3A2E', glyph: '●' },
  fire: { bg: '#F2A93B', text: '#4A2400', glyph: '▲' },
  water: { bg: '#4FA3E3', text: '#04263F', glyph: '≈' },
  electric: { bg: '#F5D033', text: '#463800', glyph: '⚡' },
  grass: { bg: '#6FB35A', text: '#0F2A08', glyph: '✦' },
  ice: { bg: '#7ED0D0', text: '#0A3838', glyph: '❄' },
  fighting: { bg: '#C4553E', text: '#2A0A03', glyph: '✊' },
  poison: { bg: '#A25FBD', text: '#26082F', glyph: '☠' },
  ground: { bg: '#C79A56', text: '#3A2707', glyph: '◆' },
  flying: { bg: '#93AEE0', text: '#1B2540', glyph: '≽' },
  psychic: { bg: '#E36F97', text: '#3A0A1C', glyph: '◉' },
  bug: { bg: '#8DAA3B', text: '#1F2A05', glyph: '❋' },
  rock: { bg: '#B3A25B', text: '#2E2607', glyph: '▲' },
  ghost: { bg: '#6C5A9C', text: '#150E29', glyph: '◐' },
  dragon: { bg: '#5A5FCF', text: '#0E0F33', glyph: '◈' },
  dark: { bg: '#6B6459', text: '#F5F1E6', glyph: '●' },
  steel: { bg: '#9AAAB8', text: '#1B242B', glyph: '⬡' },
  fairy: { bg: '#E39AC4', text: '#3A1128', glyph: '✿' },
};

export function typeStyle(type: string): TypeStyle {
  return TYPE_STYLES[type as PokemonType] ?? { bg: '#A8A995', text: '#3A3A2E', glyph: '●' };
}

export function formatDexId(id: number): string {
  return `#${String(id).padStart(3, '0')}`;
}

export function toTitleCase(value: string): string {
  return value
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function formatHeight(decimeters: number): string {
  return `${(decimeters / 10).toFixed(1)} m`;
}

export function formatWeight(hectograms: number): string {
  return `${(hectograms / 10).toFixed(1)} kg`;
}

export const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

export const STAT_MAX = 180;
