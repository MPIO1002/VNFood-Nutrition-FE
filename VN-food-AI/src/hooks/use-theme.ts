import { useAppTheme } from '@/providers/AppThemeProvider';

export function useTheme() {
  return useAppTheme().colors;
}
