import { Injectable, Inject, Optional } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { DesignTokens, IebemDesignTokens, generateCSSVariables, createCustomTheme, PartialDesignTokens } from '../tokens/iebem-design-tokens';

/**
 * Token de inyección para configuración personalizada de tema
 */
export const THEME_CONFIG = 'THEME_CONFIG';

/**
 * Interfaz para configuración de tema personalizado
 */
export interface ThemeConfig {
  /**
   * Tokens de diseño personalizados (override de IEBEM por defecto)
   */
  tokens?: PartialDesignTokens;
  
  /**
   * Prefijo para variables CSS (por defecto: --iui)
   */
  cssPrefix?: string;
  
  /**
   * Si debe aplicar automáticamente las variables CSS al documento
   */
  autoApply?: boolean;
  
  /**
   * Selector donde aplicar las variables CSS (por defecto: :root)
   */
  rootSelector?: string;
}

/**
 * Servicio para gestión de temas y tokens de diseño
 */
@Injectable({
  providedIn: 'root'
})
export class ThemeConfigService {
  private _currentTokens: DesignTokens;
  private _cssPrefix: string;
  private _rootSelector: string;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Optional() @Inject(THEME_CONFIG) private themeConfig?: ThemeConfig
  ) {
    // Configuración por defecto
    this._cssPrefix = this.themeConfig?.cssPrefix || '--iui';
    this._rootSelector = this.themeConfig?.rootSelector || ':root';
    
    // Crear tokens combinando IEBEM por defecto + personalización
    this._currentTokens = createCustomTheme(
      IebemDesignTokens,
      this.themeConfig?.tokens
    );
    
    // Aplicar automáticamente si está habilitado
    if (this.themeConfig?.autoApply !== false) {
      this.applyThemeToDocument();
    }
  }

  /**
   * Obtiene los tokens de diseño actuales
   */
  get tokens(): DesignTokens {
    return this._currentTokens;
  }

  /**
   * Obtiene el prefijo CSS actual
   */
  get cssPrefix(): string {
    return this._cssPrefix;
  }

  /**
   * Actualiza los tokens de diseño
   */
  updateTokens(newTokens: PartialDesignTokens, apply = true): void {
    this._currentTokens = createCustomTheme(this._currentTokens, newTokens);
    
    if (apply) {
      this.applyThemeToDocument();
    }
  }

  /**
   * Aplica el tema actual al documento
   */
  applyThemeToDocument(): void {
    const variables = generateCSSVariables(this._currentTokens, this._cssPrefix);
    const rootElement = this.document.querySelector(this._rootSelector) as HTMLElement;
    
    if (rootElement) {
      Object.entries(variables).forEach(([property, value]) => {
        rootElement.style.setProperty(property, value);
      });
    }
  }

  /**
   * Genera CSS string con las variables del tema actual
   */
  generateCSSString(): string {
    const variables = generateCSSVariables(this._currentTokens, this._cssPrefix);
    const cssRules = Object.entries(variables)
      .map(([property, value]) => `  ${property}: ${value};`)
      .join('\n');
    
    return `${this._rootSelector} {\n${cssRules}\n}`;
  }

  /**
   * Obtiene una variable CSS específica
   */
  getCSSVariable(tokenPath: string): string {
    const kebabPath = tokenPath.replace(/([A-Z])/g, '-$1').toLowerCase();
    return `var(${this._cssPrefix}-${kebabPath})`;
  }

  /**
   * Aplica un tema predefinido
   */
  applyPresetTheme(preset: 'iebem' | 'light' | 'dark', customOverrides?: PartialDesignTokens): void {
    let baseTokens: DesignTokens;
    
    switch (preset) {
      case 'iebem':
        baseTokens = IebemDesignTokens;
        break;
      case 'light':
        // Tema claro genérico
        baseTokens = createCustomTheme(IebemDesignTokens, {
          colors: {
            primary: '#3B82F6',
            secondary: '#64748B',
            accent: '#8B5CF6',
          }
        });
        break;
      case 'dark':
        // Tema oscuro
        baseTokens = createCustomTheme(IebemDesignTokens, {
          colors: {
            bgPrimary: '#1F2937',
            bgSecondary: '#111827',
            textPrimary: '#F9FAFB',
            textSecondary: '#D1D5DB',
          }
        });
        break;
      default:
        baseTokens = IebemDesignTokens;
    }
    
    this._currentTokens = createCustomTheme(baseTokens, customOverrides);
    this.applyThemeToDocument();
  }

  /**
   * Resetea al tema IEBEM por defecto
   */
  resetToDefault(): void {
    this._currentTokens = { ...IebemDesignTokens };
    this.applyThemeToDocument();
  }
}