/**
 * IEBEM Design Tokens
 * Sistema de tokens de diseño centralizado para componentes UI de IEBEM
 */

export interface ColorTokens {
  // Colores principales IEBEM
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  secondaryDark: string;
  secondaryLight: string;
  accent: string;
  dark: string;
  light: string;
  gold: string;

  // Colores semánticos
  success: string;
  successLight: string;
  successDark: string;
  danger: string;
  dangerLight: string;
  dangerDark: string;
  warning: string;
  warningLight: string;
  warningDark: string;
  info: string;
  infoLight: string;
  infoDark: string;

  // Escala de grises
  gray50: string;
  gray100: string;
  gray200: string;
  gray300: string;
  gray400: string;
  gray500: string;
  gray600: string;
  gray700: string;
  gray800: string;
  gray900: string;

  // Fondos y superficies
  bgPrimary: string;
  bgSecondary: string;
  bgDark: string;
  bgLight: string;

  // Texto
  textPrimary: string;
  textSecondary: string;
  textLight: string;
  textInverse: string;
}

export interface SpacingTokens {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  xxl: string;
}

export interface BorderRadiusTokens {
  sm: string;
  md: string;
  lg: string;
  xl: string;
  full: string;
}

export interface ShadowTokens {
  sm: string;
  md: string;
  lg: string;
  xl: string;
}

export interface TypographyTokens {
  fontFamily: string;
  fontSize: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
  };
  fontWeight: {
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
  };
  lineHeight: {
    tight: string;
    normal: string;
    relaxed: string;
  };
}

export interface DesignTokens {
  colors: ColorTokens;
  spacing: SpacingTokens;
  borderRadius: BorderRadiusTokens;
  shadows: ShadowTokens;
  typography: TypographyTokens;
}

export type PartialDesignTokens = {
  colors?: Partial<ColorTokens>;
  spacing?: Partial<SpacingTokens>;
  borderRadius?: Partial<BorderRadiusTokens>;
  shadows?: Partial<ShadowTokens>;
  typography?: Partial<TypographyTokens>;
};

/**
 * Tokens de diseño por defecto de IEBEM
 */
export const IebemDesignTokens: DesignTokens = {
  colors: {
    // Colores principales del branding IEBEM
    primary: '#70795b',        // Verde institucional
    primaryDark: '#5a6249',    // Verde institucional oscuro
    primaryLight: '#8a9973',   // Verde institucional claro
    secondary: '#b29a7e',      // Beige/Marrón cálido
    secondaryDark: '#9d8267',  // Beige oscuro
    secondaryLight: '#c7b195', // Beige claro
    accent: '#8B5CF6',         // Púrpura moderno
    dark: '#374151',           // Gris piedra
    light: '#F0FDF4',          // Verde muy claro
    gold: '#F59E0B',           // Dorado logo

    // Sistema de colores semánticos
    success: '#10B981',        // Verde éxito
    successLight: '#D1FAE5',   // Verde éxito claro
    successDark: '#047857',    // Verde éxito oscuro
    danger: '#EF4444',         // Rojo peligro
    dangerLight: '#FEF2F2',    // Rojo peligro claro
    dangerDark: '#B91C1C',     // Rojo peligro oscuro
    warning: '#F59E0B',        // Amarillo advertencia
    warningLight: '#FEF3C7',   // Amarillo advertencia claro
    warningDark: '#D97706',    // Amarillo advertencia oscuro
    info: '#3B82F6',           // Azul información
    infoLight: '#DBEAFE',      // Azul información claro
    infoDark: '#1D4ED8',       // Azul información oscuro

    // Escala de grises IEBEM
    gray50: '#F9FAFB',         // Gris muy claro
    gray100: '#F3F4F6',        // Gris claro
    gray200: '#E5E7EB',        // Gris claro medio
    gray300: '#D1D5DB',        // Gris medio
    gray400: '#9CA3AF',        // Gris medio oscuro
    gray500: '#6B7280',        // Gris
    gray600: '#4B5563',        // Gris oscuro
    gray700: '#374151',        // Gris muy oscuro
    gray800: '#1F2937',        // Gris casi negro
    gray900: '#111827',        // Gris negro

    // Fondos y superficies
    bgPrimary: '#FFFFFF',      // Fondo blanco principal
    bgSecondary: '#F8F9FA',    // Fondo gris claro
    bgDark: '#374151',         // Fondo oscuro
    bgLight: '#F0FDF4',        // Fondo verde claro

    // Texto
    textPrimary: '#1F2937',    // Texto principal
    textSecondary: '#6B7280',  // Texto secundario
    textLight: '#9CA3AF',      // Texto claro
    textInverse: '#FFFFFF',    // Texto inverso
  },

  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },

  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },

  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.05)',
    md: '0 4px 20px rgba(0, 0, 0, 0.08)',
    lg: '0 8px 25px rgba(0, 0, 0, 0.12)',
    xl: '0 12px 40px rgba(0, 0, 0, 0.15)',
  },

  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    fontSize: {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '20px',
      xxl: '24px',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    },
  },
};

/**
 * Función para generar variables CSS a partir de tokens
 */
export function generateCSSVariables(tokens: DesignTokens, prefix = '--iui'): Record<string, string> {
  const variables: Record<string, string> = {};
  
  // Colores
  Object.entries(tokens.colors).forEach(([key, value]) => {
    const kebabKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
    variables[`${prefix}-color-${kebabKey}`] = value;
  });
  
  // Espaciado
  Object.entries(tokens.spacing).forEach(([key, value]) => {
    variables[`${prefix}-spacing-${key}`] = value;
  });
  
  // Border radius
  Object.entries(tokens.borderRadius).forEach(([key, value]) => {
    variables[`${prefix}-radius-${key}`] = value;
  });
  
  // Sombras
  Object.entries(tokens.shadows).forEach(([key, value]) => {
    variables[`${prefix}-shadow-${key}`] = value;
  });
  
  // Tipografía
  variables[`${prefix}-font-family`] = tokens.typography.fontFamily;
  Object.entries(tokens.typography.fontSize).forEach(([key, value]) => {
    variables[`${prefix}-font-size-${key}`] = value;
  });
  Object.entries(tokens.typography.fontWeight).forEach(([key, value]) => {
    variables[`${prefix}-font-weight-${key}`] = value;
  });
  Object.entries(tokens.typography.lineHeight).forEach(([key, value]) => {
    variables[`${prefix}-line-height-${key}`] = value;
  });
  
  return variables;
}

/**
 * Función para crear CSS personalizado con override de tokens
 */
export function createCustomTheme(
  baseTokens: DesignTokens = IebemDesignTokens,
  overrides: PartialDesignTokens = {}
): DesignTokens {
  return {
    colors: { ...baseTokens.colors, ...(overrides.colors || {}) } as ColorTokens,
    spacing: { ...baseTokens.spacing, ...(overrides.spacing || {}) } as SpacingTokens,
    borderRadius: { ...baseTokens.borderRadius, ...(overrides.borderRadius || {}) } as BorderRadiusTokens,
    shadows: { ...baseTokens.shadows, ...(overrides.shadows || {}) } as ShadowTokens,
    typography: { ...baseTokens.typography, ...(overrides.typography || {}) } as TypographyTokens,
  };
}