import type { Component } from 'svelte';

// Color Studio
export type PaletteColor = {
  hex: string;
  name: string;
};

export type Palette = {
  id: string;
  name: string;
  occasion: string[];
  colors: PaletteColor[];
  description?: string;
};

// Design Library
export type ThemeSlot = 'bg' | 'surface' | 'primary' | 'accent' | 'text';
export type ThemeColors = Record<ThemeSlot, string>;

export type Template = {
  id: string;
  name: string;
  description: string;
  level: 'Basic' | 'Mid';
  tags: string[];
  defaults: ThemeColors; 
  component: Component;
};