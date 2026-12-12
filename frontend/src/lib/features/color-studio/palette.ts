import type { Palette } from '../../types';

// palettes = variabel, Palette = tipe
export const palettes: Palette[] = [
    {
        id: 'quiet-luxury',
        name: 'Quiet Luxury',
        occasion: ['Wedding'],
        colors: [
            { hex: '#F4EFE6', name: 'Ivory' },
            { hex: '#D3BE9E', name: 'Champagne' },
            { hex: '#7F6E60', name: 'Taupe' },
            { hex: '#323639', name: 'Charcoal' },
            { hex: '#2B211E', name: 'Espresso' }
        ],
        description: 'Understated elegance with earthy warmth, ideal for timeless, intimate, or editorial wedding designs'
    },
    {
        id: 'crimson-rose-casade',
        name: 'Crimson Rose Cascade',
        occasion: ['Valentine', 'Beauty', 'Romantic Event'],
        colors: [
            { hex: '#FFE4D8', name: 'Merlot' },
            { hex: '#FF69B4', name: 'Mulberry' },
            { hex: '#C24366', name: 'Crimson' },
            { hex: '#C3195B', name: 'Rose' },
            { hex: '#881144', name: 'Petal' },
            { hex: '#800021', name: 'Blush' },
        ],
        description: 'Dramatic depth with gentle warmth, making it well-suited for romantic themes, beauty, or valentine design'
    },
    {
        id: 'peachy-coastal',
        name: 'Peachy Coastal',
        occasion: ['Creative Branding', 'Lifestyle', 'Summer'],
        colors: [
            { hex: '#fdeddf', name: 'Apricot' },
            { hex: '#4f668e', name: 'Denim' },
            { hex: '#F4721E', name: 'Tangerine' },
        ],
        description: 'A playful blend of soft warmth and cool sophistication, balanced with a vibrant orange accent'
    },
    {
        id: 'golden-dusk-sunset',
        name: 'Golden Dusk Sunset',
        occasion: ['Sunset', 'Evening Gathering', 'Golden Hour'],
        colors: [
            { hex: '#FFBB94', name: 'Apricot' },
            { hex: '#FB9590', name: 'Coral' },
            { hex: '#DC586D', name: 'Rose' },
            { hex: '#A33757', name: 'Berry' },
            { hex: '#852E4E', name: 'Plum' },
            { hex: '#4C1D3D', name: 'Aubergine' },
        ],
        description: 'Inspired by a sunset scene, captures the gradual shift from warm late-afternoon light to the deep.'
    },
    {
        id: 'arctic-frost',
        name: 'Arctic Frost',
        occasion: ['Winter', 'Baby Shower', 'Business'],
        colors: [
            { hex: '#D5E3EE', name: 'Frost' },
            { hex: '#7C95B6', name: 'Glacier' },
            { hex: '#3A557D', name: 'Twilight' },
            { hex: '#05213B', name: 'Dark Blue' },
        ],
        description: 'A cool, serene palette inspired by frozen winter tones and icy glaciers'
    },
    {
        id: 'oceanic-depths',
        name: 'Oceanic Depths',
        occasion: ['Beach', 'Eco-Friendly Branding', 'Seasonal Event'],
        colors: [
            { hex: '#A7EBF2', name: 'Mist' },
            { hex: '#54ACBF', name: 'Lagoon' },
            { hex: '#26658C', name: 'Marine' },
            { hex: '#023859', name: 'Depths' },
            { hex: '#011C40', name: 'Abyss' },
        ],
        description: 'A tranquil, refreshing gradient inspired by coastal tides, and the mysterious depths of the open sea'
    },
    {
        id: 'golden-noir',
        name: 'Golden Noir',
        occasion: ['Luxury Retail', 'Modern Branding', 'Award Nights'],
        colors: [
            { hex: '#FFF8E6', name: 'Cream' },
            { hex: '#F5B700', name: 'Marigold' },
            { hex: '#1C1C1C', name: 'Obsidian' },
        ],
        description: 'A striking, modern palette pairing soft cream and gold with deep black'
    },
    {
        id: 'emerald-heritage',
        name: 'Emerald Heritage',
        occasion: ['Luxury Retail', 'Modern Branding', 'Award Nights'],
        colors: [
            { hex: '#F2EBDD', name: 'Ivory' },
            { hex: '#78947F', name: 'Sage' },
            { hex: '#185844', name: 'Emerald' },
            { hex: '#102F27', name: 'Forest' },
            { hex: '#B08A4F', name: 'Antique Gold' },
        ],
        description: 'A timeless blend of lush forest greens, warm ivory, and antique gold'
    },
    {
        id: 'pastel-bloom',
        name: 'Pastel Bloom',
        occasion: ['Dreamy', 'Soft', 'Playful'],
        colors: [
            { hex: '#75bbb7', name: 'Seafoam' },
            { hex: '#b9d1d2', name: 'Sage Mist' },
            { hex: '#f6f5be', name: 'Buttercream' },
            { hex: '#eeb1b1', name: 'Dusty Rose' },
            { hex: '#ee7ac5', name: 'Orchid Pink' },
        ],
        description: 'Perfect for beauty branding, lifestyle designs, and cheerful creative projects that embrace a soft and romantic aesthetic'
    },
]