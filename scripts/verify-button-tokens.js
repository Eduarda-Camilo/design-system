/**
 * Script de verificação de tokens do Button
 * Executa no navegador via console ou Playwright
 * 
 * Uso: Abrir Button.html e colar no console do navegador
 * Ou executar via Playwright: page.evaluate(script)
 */

(function verifyButtonTokens() {
  const results = {
    timestamp: new Date().toISOString(),
    theme: document.body.getAttribute('data-theme') || 'light',
    tokens: {
      found: [],
      missing: [],
      incorrect: []
    },
    dimensions: {
      correct: [],
      incorrect: []
    },
    summary: {}
  };

  // Tokens esperados por tamanho
  const expectedBySize = {
    'btn--lg': {
      'height': '56px',
      'padding-top': '16px',
      'padding-bottom': '16px',
      'padding-left': '32px',
      'padding-right': '32px',
      'border-radius': '12px',
      'font-size': '18px',
      'line-height': '28px'
    },
    'btn--md': {
      'height': '48px',
      'padding-top': '12px',
      'padding-bottom': '12px',
      'padding-left': '24px',
      'padding-right': '24px',
      'border-radius': '12px',
      'font-size': '16px',
      'line-height': '24px'
    },
    'btn--sm': {
      'height': '40px',
      'padding-top': '8px',
      'padding-bottom': '8px',
      'padding-left': '16px',
      'padding-right': '16px',
      'border-radius': '8px',
      'font-size': '14px',
      'line-height': '20px'
    },
    'btn--xs': {
      'height': '32px',
      'padding-top': '8px',
      'padding-bottom': '8px',
      'padding-left': '12px',
      'padding-right': '12px',
      'border-radius': '8px',
      'font-size': '12px',
      'line-height': '18px'
    }
  };

  // Cores esperadas por variante (Light Mode)
  const expectedColorsByVariant = {
    'btn--filled': {
      'background-color': 'rgb(191, 52, 15)', // #BF340F
      'color': 'rgb(255, 255, 255)'           // #FFFFFF
    },
    'btn--outline': {
      'background-color': 'rgba(0, 0, 0, 0)', // transparent
      'color': 'rgb(191, 52, 15)',            // #BF340F
      'box-shadow': 'rgb(191, 52, 15) 0px 0px 0px 1.5px inset' // stroke interno #BF340F 1.5px
    },
    'btn--subtle': {
      'background-color': 'rgba(0, 0, 0, 0)', // transparent
      'color': 'rgb(191, 52, 15)'             // #BF340F
    },
    'btn--light': {
      'background-color': 'rgba(255, 255, 255, 0.898)', // ~90% white
      'color': 'rgb(191, 52, 15)'                        // #BF340F
    }
  };

  // Verificar cada tamanho
  for (const [sizeClass, expected] of Object.entries(expectedBySize)) {
    const btn = document.querySelector(`.btn.btn--filled.${sizeClass}`);
    if (!btn) {
      results.tokens.missing.push(`Botão não encontrado: .btn.btn--filled.${sizeClass}`);
      continue;
    }

    const computed = getComputedStyle(btn);
    
    for (const [prop, expectedValue] of Object.entries(expected)) {
      const actual = computed.getPropertyValue(prop);
      if (actual === expectedValue) {
        results.dimensions.correct.push({
          selector: `.btn.btn--filled.${sizeClass}`,
          property: prop,
          expected: expectedValue,
          actual
        });
      } else {
        results.dimensions.incorrect.push({
          selector: `.btn.btn--filled.${sizeClass}`,
          property: prop,
          expected: expectedValue,
          actual
        });
      }
    }
  }

  // Verificar cores por variante
  for (const [variantClass, expected] of Object.entries(expectedColorsByVariant)) {
    const btn = document.querySelector(`.btn.${variantClass}.btn--sm`);
    if (!btn) {
      results.tokens.missing.push(`Botão não encontrado: .btn.${variantClass}.btn--sm`);
      continue;
    }

    const computed = getComputedStyle(btn);
    
    for (const [prop, expectedValue] of Object.entries(expected)) {
      const actual = computed.getPropertyValue(prop);
      // Normalizar valores de cor para comparação
      const normalizedActual = actual.replace(/\s/g, '');
      const normalizedExpected = expectedValue.replace(/\s/g, '');
      
      if (normalizedActual === normalizedExpected) {
        results.tokens.found.push({
          selector: `.btn.${variantClass}.btn--sm`,
          property: prop,
          expected: expectedValue,
          actual
        });
      } else {
        results.tokens.incorrect.push({
          selector: `.btn.${variantClass}.btn--sm`,
          property: prop,
          expected: expectedValue,
          actual
        });
      }
    }
  }

  // Verificar se tokens CSS estão definidos
  const rootStyles = getComputedStyle(document.documentElement);
  const requiredTokens = [
    '--Background-Primary-Primary-700',
    '--Background-Primary-Primary-600',
    '--Background-Primary-Primary-800',
    '--Background-Primary-Overlay-Primary-Overlay-50',
    '--Background-Primary-Overlay-Primary-Overlay-100',
    '--Background-Primary-Overlay-Primary-Overlay-300',
    '--Text-Primary-Primary-700',
    '--Text-Neutral-Light',
    '--Text-Neutral-Neutral-500',
    '--Stroke-Primary-Primary-700',
    '--Stroke-Primary-Primary-600',
    '--Stroke-Primary-Primary-800',
    '--Stroke-Neutral-Neutral-500',
    '--Spacing-S',
    '--Spacing-M',
    '--Spacing-L',
    '--Spacing-XS',
    '--Spacing-XXS',
    '--Spacing-XXXS',
    '--Corner-XS',
    '--Corner-XXS',
    '--Body-M-Size',
    '--Body-S-Size',
    '--Body-XS-Size',
    '--Body-XXS-Size'
  ];

  for (const token of requiredTokens) {
    const value = rootStyles.getPropertyValue(token);
    if (value && value.trim()) {
      results.tokens.found.push({ token, value: value.trim() });
    } else {
      results.tokens.missing.push({ token, value: 'NOT DEFINED' });
    }
  }

  // Resumo
  results.summary = {
    totalDimensionsChecked: results.dimensions.correct.length + results.dimensions.incorrect.length,
    dimensionsCorrect: results.dimensions.correct.length,
    dimensionsIncorrect: results.dimensions.incorrect.length,
    tokensFound: results.tokens.found.length,
    tokensMissing: results.tokens.missing.length,
    tokensIncorrect: results.tokens.incorrect.length,
    // CORREÇÃO: status deve considerar tokens.incorrect também
    status: (
      results.dimensions.incorrect.length === 0 && 
      results.tokens.missing.length === 0 &&
      results.tokens.incorrect.length === 0
    ) ? 'PASS' : 'FAIL'
  };

  console.log('=== VERIFICAÇÃO DE TOKENS DO BUTTON ===');
  console.log('Tema:', results.theme);
  console.log('Status:', results.summary.status);
  console.log('');
  console.log('Dimensões:', results.summary.dimensionsCorrect, '/', results.summary.totalDimensionsChecked, 'corretas');
  console.log('Tokens:', results.tokens.found.length, 'encontrados,', results.tokens.missing.length, 'faltando');
  
  if (results.dimensions.incorrect.length > 0) {
    console.log('');
    console.log('⚠️ DIMENSÕES INCORRETAS:');
    results.dimensions.incorrect.forEach(item => {
      console.log(`  ${item.selector} → ${item.property}: esperado ${item.expected}, atual ${item.actual}`);
    });
  }

  if (results.tokens.incorrect.length > 0) {
    console.log('');
    console.log('⚠️ CORES/TOKENS INCORRETOS:');
    results.tokens.incorrect.forEach(item => {
      console.log(`  ${item.selector} → ${item.property}: esperado ${item.expected}, atual ${item.actual}`);
    });
  }

  if (results.tokens.missing.length > 0) {
    console.log('');
    console.log('❌ TOKENS FALTANDO:');
    results.tokens.missing.forEach(item => {
      if (typeof item === 'string') {
        console.log(`  ${item}`);
      } else {
        console.log(`  ${item.token}`);
      }
    });
  }

  return results;
})();
