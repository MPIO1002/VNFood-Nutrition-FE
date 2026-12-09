import * as SecureStore from 'expo-secure-store';
import { useColorScheme, vars } from 'nativewind';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Platform, View } from 'react-native';

import {
  APP_FONT_FAMILY,
  hexToRgbChannels,
  THEME_OPTIONS,
  Themes,
  type ThemeColors,
  type ThemeId,
} from '@/constants/theme';

const STORAGE_KEY = 'app-theme';

type ThemeContextValue = {
  themeId: ThemeId;
  colors: ThemeColors;
  isReady: boolean;
  setThemeId: (themeId: ThemeId) => Promise<void>;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function isThemeId(value: string | null): value is ThemeId {
  return THEME_OPTIONS.some((option) => option.id === value);
}

async function getStoredTheme() {
  if (Platform.OS === 'web') {
    return window.localStorage.getItem(STORAGE_KEY);
  }
  return SecureStore.getItemAsync(STORAGE_KEY);
}

async function storeTheme(themeId: ThemeId) {
  if (Platform.OS === 'web') {
    window.localStorage.setItem(STORAGE_KEY, themeId);
    return;
  }
  await SecureStore.setItemAsync(STORAGE_KEY, themeId);
}

function getNativeWindVariables(colors: ThemeColors) {
  const colorVariables: Record<`--${string}`, string> = {
    '--color-charcoal-pure': hexToRgbChannels(colors.text),
    '--color-charcoal-surface': hexToRgbChannels(colors.primarySurface),
    '--color-charcoal-action': hexToRgbChannels(colors.action),
    '--color-brand-navy': hexToRgbChannels(colors.text),
    '--color-brand-primary': hexToRgbChannels(colors.primarySurface),
    '--color-brand-action': hexToRgbChannels(colors.brandAction),
    '--color-brand-hero-overlay': hexToRgbChannels(colors.heroOverlay),
    '--color-brand-accent': hexToRgbChannels(colors.accent),
    '--color-brand-border': hexToRgbChannels(colors.border),
    '--color-brand-background': hexToRgbChannels(colors.background),
    '--color-canvas-white': hexToRgbChannels(colors.card),
    '--color-semantic-background': hexToRgbChannels(colors.background),
    '--color-background-selected': hexToRgbChannels(colors.backgroundSelected),
    '--color-semantic-foreground': hexToRgbChannels(colors.text),
    '--color-semantic-card': hexToRgbChannels(colors.card),
    '--color-semantic-card-foreground': hexToRgbChannels(colors.text),
    '--color-semantic-popover': hexToRgbChannels(colors.card),
    '--color-semantic-popover-foreground': hexToRgbChannels(colors.text),
    '--color-semantic-primary': hexToRgbChannels(colors.accent),
    '--color-semantic-primary-foreground': hexToRgbChannels(colors.primaryForeground),
    '--color-semantic-primary-hover': hexToRgbChannels(colors.primaryHover),
    '--color-semantic-primary-soft': hexToRgbChannels(colors.primarySoft),
    '--color-semantic-primary-subtle': hexToRgbChannels(colors.primarySubtle),
    '--color-semantic-secondary': hexToRgbChannels(colors.backgroundElement),
    '--color-semantic-secondary-foreground': hexToRgbChannels(colors.text),
    '--color-semantic-muted': hexToRgbChannels(colors.backgroundElement),
    '--color-semantic-muted-foreground': hexToRgbChannels(colors.muted),
    '--color-semantic-accent': hexToRgbChannels(colors.accent),
    '--color-semantic-accent-foreground': hexToRgbChannels(colors.accentForeground),
    '--color-semantic-destructive': hexToRgbChannels(colors.destructive),
    '--color-semantic-destructive-foreground': hexToRgbChannels(colors.destructiveForeground),
    '--color-semantic-border': hexToRgbChannels(colors.border),
    '--color-semantic-input': hexToRgbChannels(colors.backgroundElement),
    '--color-semantic-ring': hexToRgbChannels(colors.accent),
    '--color-surface': hexToRgbChannels(colors.background),
    '--color-surface-container': hexToRgbChannels(colors.backgroundElement),
    '--color-border-hairline': hexToRgbChannels(colors.border),
    '--color-border-subtle': hexToRgbChannels(colors.border),
    '--color-macro-protein': hexToRgbChannels(colors.macroProtein),
    '--color-macro-carbs': hexToRgbChannels(colors.macroCarbs),
    '--color-macro-fat': hexToRgbChannels(colors.macroFat),
    '--color-macro-burned': hexToRgbChannels(colors.macroBurned),
    '--color-meal-breakfast': hexToRgbChannels(colors.breakfast),
    '--color-meal-lunch': hexToRgbChannels(colors.lunch),
    '--color-meal-dinner': hexToRgbChannels(colors.dinner),
    '--color-meal-snack': hexToRgbChannels(colors.snack),
    '--font-app-regular': APP_FONT_FAMILY.regular,
    '--font-app-medium': APP_FONT_FAMILY.medium,
    '--font-app-semibold': APP_FONT_FAMILY.semibold,
    '--font-app-bold': APP_FONT_FAMILY.bold,
  };

  for (const [shade, color] of Object.entries(colors.zinc)) {
    colorVariables[`--color-zinc-${shade}`] = hexToRgbChannels(color);
  }

  return colorVariables;
}

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>('light');
  const [isReady, setIsReady] = useState(false);
  const colors = Themes[themeId];
  const { colorScheme, setColorScheme } = useColorScheme();
  const colorSchemeForTheme = themeId === 'dark' ? 'dark' : 'light';

  useEffect(() => {
    if (colorScheme !== colorSchemeForTheme) {
      setColorScheme(colorSchemeForTheme);
    }
  }, [colorScheme, colorSchemeForTheme, setColorScheme]);

  useEffect(() => {
    let isMounted = true;

    const loadTheme = async () => {
      try {
        const savedTheme = await getStoredTheme();
        if (isMounted) {
          if (isThemeId(savedTheme)) {
            setThemeIdState(savedTheme);
          } else if (savedTheme === 'classic' || savedTheme === 'blue') {
            setThemeIdState('light');
          }
        }
      } catch (error) {
        console.error('Unable to load the saved app theme.', error);
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    };

    void loadTheme();
    return () => {
      isMounted = false;
    };
  }, []);

  const setThemeId = useCallback(async (nextThemeId: ThemeId) => {
    await storeTheme(nextThemeId);
    setThemeIdState(nextThemeId);
  }, []);

  const value = useMemo(
    () => ({ themeId, colors, isReady, setThemeId }),
    [themeId, colors, isReady, setThemeId],
  );
  const nativeWindVariables = useMemo(
    () => vars(getNativeWindVariables(colors)),
    [colors],
  );

  return (
    <ThemeContext.Provider value={value}>
      <View style={[{ flex: 1 }, nativeWindVariables]}>{children}</View>
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used inside AppThemeProvider.');
  }
  return context;
}
