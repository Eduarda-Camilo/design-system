/**
 * Build script para tokens do Design System SENAI BR
 * 
 * Processa Light Mode e Dark Mode separadamente para evitar colisões,
 * já que ambos têm os mesmos nomes de tokens mas valores diferentes.
 */

import StyleDictionary from 'style-dictionary';

// Pasta de saída (padrão dist/). `DS_OUT=/tmp/x/ node build-tokens.js` gera em outro lugar (usado por sync:check).
const OUT = process.env.DS_OUT ?? 'dist/';

// Transformador para cores do Figma → HEX
StyleDictionary.registerTransform({
  name: 'color/figmaToHex',
  type: 'value',
  filter: (token) => token.$type === 'color',
  transform: (token) => {
    const value = token.$value;
    
    if (typeof value === 'string' && value.startsWith('#')) {
      return value;
    }
    
    if (value && value.hex) {
      if (value.alpha !== undefined && value.alpha < 1) {
        const alpha = Math.round(value.alpha * 255).toString(16).padStart(2, '0');
        return `${value.hex}${alpha}`;
      }
      return value.hex;
    }
    
    if (value && value.components) {
      const [r, g, b] = value.components.map(c => Math.round(c * 255));
      const hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
      
      if (value.alpha !== undefined && value.alpha < 1) {
        const alpha = Math.round(value.alpha * 255).toString(16).padStart(2, '0');
        return `${hex}${alpha}`;
      }
      return hex;
    }
    
    return value;
  }
});

// Transformador para números → px (exceto font-weight)
StyleDictionary.registerTransform({
  name: 'size/figmaToPx',
  type: 'value',
  filter: (token) => token.$type === 'number',
  transform: (token) => {
    const value = token.$value;
    if (typeof value === 'number') {
      const path = token.path.join('/').toLowerCase();
      if (path.includes('weight')) {
        return value;
      }
      return `${value}px`;
    }
    return value;
  }
});

// Transformador de nome - mantém case original do Figma
StyleDictionary.registerTransform({
  name: 'name/figmaCSS',
  type: 'name',
  transform: (token) => {
    return token.path.join('-')
      .replace(/\s+/g, '-')
      .replace(/•/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
});

// ============================================
// BUILD 1: Color Primitives (base, não muda)
// ============================================
console.log('\n📦 Building Color Primitives...');
const sdPrimitives = new StyleDictionary({
  source: ['variables/Color Primitives/**/*.json'],
  platforms: {
    css: {
      transforms: ['color/figmaToHex', 'name/figmaCSS'],
      buildPath: `${OUT}css/`,
      files: [{
        destination: 'primitives.css',
        format: 'css/variables',
        options: { selector: ':root' }
      }]
    },
    scss: {
      transforms: ['color/figmaToHex', 'name/figmaCSS'],
      buildPath: `${OUT}scss/`,
      files: [{
        destination: '_primitives.scss',
        format: 'scss/variables'
      }]
    },
    json: {
      transforms: ['color/figmaToHex'],
      buildPath: `${OUT}json/`,
      files: [{
        destination: 'primitives.json',
        format: 'json/nested'
      }]
    }
  }
});
await sdPrimitives.buildAllPlatforms();

// ============================================
// BUILD 2: Light Mode (tokens semânticos)
// ============================================
console.log('\n🌞 Building Light Mode...');
const sdLight = new StyleDictionary({
  source: ['variables/Color/Light Mode.tokens.json'],
  platforms: {
    css: {
      transforms: ['color/figmaToHex', 'name/figmaCSS'],
      buildPath: `${OUT}css/`,
      files: [{
        destination: 'tokens-light.css',
        format: 'css/variables',
        options: { selector: ':root, [data-theme="light"]' }
      }]
    },
    scss: {
      transforms: ['color/figmaToHex', 'name/figmaCSS'],
      buildPath: `${OUT}scss/`,
      files: [{
        destination: '_tokens-light.scss',
        format: 'scss/variables'
      }]
    },
    json: {
      transforms: ['color/figmaToHex'],
      buildPath: `${OUT}json/`,
      files: [{
        destination: 'tokens-light.json',
        format: 'json/nested'
      }]
    }
  }
});
await sdLight.buildAllPlatforms();

// ============================================
// BUILD 3: Dark Mode (tokens semânticos)
// ============================================
console.log('\n🌙 Building Dark Mode...');
const sdDark = new StyleDictionary({
  source: ['variables/Color/Dark Mode.tokens.json'],
  platforms: {
    css: {
      transforms: ['color/figmaToHex', 'name/figmaCSS'],
      buildPath: `${OUT}css/`,
      files: [{
        destination: 'tokens-dark.css',
        format: 'css/variables',
        options: { selector: '[data-theme="dark"]' }
      }]
    },
    scss: {
      transforms: ['color/figmaToHex', 'name/figmaCSS'],
      buildPath: `${OUT}scss/`,
      files: [{
        destination: '_tokens-dark.scss',
        format: 'scss/variables'
      }]
    },
    json: {
      transforms: ['color/figmaToHex'],
      buildPath: `${OUT}json/`,
      files: [{
        destination: 'tokens-dark.json',
        format: 'json/nested'
      }]
    }
  }
});
await sdDark.buildAllPlatforms();

// ============================================
// BUILD 4: Size (Corner e Spacing)
// ============================================
console.log('\n📐 Building Size tokens...');
const sdSize = new StyleDictionary({
  source: ['variables/Size/**/*.json'],
  platforms: {
    css: {
      transforms: ['size/figmaToPx', 'name/figmaCSS'],
      buildPath: `${OUT}css/`,
      files: [{
        destination: 'size.css',
        format: 'css/variables',
        options: { selector: ':root' }
      }]
    },
    scss: {
      transforms: ['size/figmaToPx', 'name/figmaCSS'],
      buildPath: `${OUT}scss/`,
      files: [{
        destination: '_size.scss',
        format: 'scss/variables'
      }]
    },
    json: {
      transforms: ['size/figmaToPx'],
      buildPath: `${OUT}json/`,
      files: [{
        destination: 'size.json',
        format: 'json/nested'
      }]
    }
  }
});
await sdSize.buildAllPlatforms();

// ============================================
// BUILD 5: Typography (Typeface e Typescale)
// ============================================
console.log('\n🔤 Building Typography tokens...');
const sdTypography = new StyleDictionary({
  source: [
    'variables/Typeface/**/*.json',
    'variables/Typescale/**/*.json'
  ],
  platforms: {
    css: {
      transforms: ['size/figmaToPx', 'name/figmaCSS'],
      buildPath: `${OUT}css/`,
      files: [{
        destination: 'typography.css',
        format: 'css/variables',
        options: { selector: ':root' }
      }]
    },
    scss: {
      transforms: ['size/figmaToPx', 'name/figmaCSS'],
      buildPath: `${OUT}scss/`,
      files: [{
        destination: '_typography.scss',
        format: 'scss/variables'
      }]
    },
    json: {
      transforms: ['size/figmaToPx'],
      buildPath: `${OUT}json/`,
      files: [{
        destination: 'typography.json',
        format: 'json/nested'
      }]
    }
  }
});
await sdTypography.buildAllPlatforms();

console.log('\n✅ Build complete!\n');
console.log('Files generated:');
console.log('  dist/css/primitives.css     - Color Primitives (base)');
console.log('  dist/css/tokens-light.css   - Light Mode');
console.log('  dist/css/tokens-dark.css    - Dark Mode');
console.log('  dist/css/size.css           - Corner & Spacing');
console.log('  dist/css/typography.css     - Typeface & Typescale');
