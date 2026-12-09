# Theme system

The app provides two modes, `light` and `dark`, based on the warm ivory, charcoal, and orange palette in `caloviet-color-system.md`. Users can switch modes from the profile screen. The preference is stored locally on native devices and in browser storage on web.

To adjust the current palette, update the corresponding values in `Themes` in `src/constants/theme.ts` and keep the semantic color keys aligned with `caloviet-color-system.md`.

To add another mode in the future, add its option to `THEME_OPTIONS` and define a matching palette in `Themes`. Keep the semantic color keys, including `card`, `action`, `brandAction`, and `heroOverlay`, so surfaces, buttons, and image overlays remain consistent.

Use semantic Tailwind tokens such as `bg-background`, `text-foreground`, `bg-primary-soft`, and `bg-macro-protein` for new UI. Skeletons use `bg-zinc-200`, which resolves to a warm light gray in Light mode and a darker gray in Dark mode. For colors used through inline styles or icons, read the palette with `useTheme()`.

The provider maps the semantic colors to NativeWind variables and syncs NativeWind's `dark:` variants to the selected mode. Existing `classic` and `blue` saved preferences migrate to `light`.

The main tab backgrounds are selected by `ThemeScreenBackground`: home uses image 4, analytics uses image 2, diary uses image 1, and profile uses image 3, with separate Light and Dark assets.
