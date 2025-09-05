import { Provider } from '@angular/core';
import { THEME_CONFIG, ThemeConfigService, ThemeConfig } from '../services/theme-config.service';
import { PartialDesignTokens } from '../tokens/iebem-design-tokens';

/**
 * Configuración predefinida para temas comunes
 */
export const PRESET_THEMES = {
  /**
   * Tema IEBEM por defecto (sin cambios)
   */
  iebem: {},

  /**
   * Tema claro genérico
   */
  light: {
    tokens: {
      colors: {
        primary: '#3B82F6',
        secondary: '#64748B',
        accent: '#8B5CF6',
      }
    }
  } as ThemeConfig,

  /**
   * Tema oscuro
   */
  dark: {
    tokens: {
      colors: {
        bgPrimary: '#1F2937',
        bgSecondary: '#111827',
        textPrimary: '#F9FAFB',
        textSecondary: '#D1D5DB',
        gray50: '#374151',
        gray100: '#4B5563',
        gray200: '#6B7280',
      }
    }
  } as ThemeConfig,
};

/**
 * Proporciona configuración de tema para la aplicación
 * 
 * @example
 * // Usar tema IEBEM por defecto
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideIebemTheme()
 *   ]
 * });
 * 
 * @example
 * // Personalizar colores específicos
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideIebemTheme({
 *       tokens: {
 *         colors: {
 *           primary: '#custom-color',
 *           secondary: '#another-color'
 *         }
 *       }
 *     })
 *   ]
 * });
 * 
 * @example
 * // Usar tema predefinido
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideIebemTheme('dark')
 *   ]
 * });
 */
export function provideIebemTheme(
  config?: ThemeConfig | keyof typeof PRESET_THEMES
): Provider[] {
  let finalConfig: ThemeConfig;

  if (typeof config === 'string') {
    // Es un preset
    finalConfig = PRESET_THEMES[config] || {};
  } else {
    // Es una configuración personalizada
    finalConfig = config || {};
  }

  // Aplicar automáticamente por defecto
  if (finalConfig.autoApply === undefined) {
    finalConfig.autoApply = true;
  }

  return [
    {
      provide: THEME_CONFIG,
      useValue: finalConfig
    },
    ThemeConfigService
  ];
}

/**
 * Helper para crear configuración de tema personalizada
 * 
 * @example
 * const myCustomTheme = createThemeConfig({
 *   colors: {
 *     primary: '#FF5733',
 *     secondary: '#33C7FF'
 *   }
 * });
 * 
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     provideIebemTheme(myCustomTheme)
 *   ]
 * });
 */
export function createThemeConfig(
  tokenOverrides: PartialDesignTokens,
  options: Omit<ThemeConfig, 'tokens'> = {}
): ThemeConfig {
  return {
    tokens: tokenOverrides,
    cssPrefix: '--iui',
    autoApply: true,
    rootSelector: ':root',
    ...options
  };
}

/**
 * Configuración rápida para desarrollo/testing sin aplicar estilos
 */
export function provideIebemThemeDevMode(): Provider[] {
  return provideIebemTheme({
    autoApply: false, // No aplicar automáticamente
    cssPrefix: '--iui-dev'
  });
}