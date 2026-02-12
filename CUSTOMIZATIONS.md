# Octav CRM Customizations

All modifications from the upstream `twentyhq/twenty` repo, tracked for merge conflict awareness.

## Branch
- `octav/main` — stable base (tagged at v1.17.0)
- `octav/branding` — all customizations below

## Modified Files

### Theme Tokens (low conflict risk)
- `packages/twenty-ui/src/theme/constants/GrayScaleDark.ts` — Navy-tinted grayscale (#091018 base)
- `packages/twenty-ui/src/theme/constants/GrayScaleDarkAlpha.ts` — Navy-tinted alpha grayscale
- `packages/twenty-ui/src/theme/constants/AccentDark.ts` — Crimson red accent (#ff1a45)
- `packages/twenty-ui/src/theme/constants/BackgroundDark.ts` — Navy overlays
- `packages/twenty-ui/src/theme/constants/BoxShadowDark.ts` — Navy-tinted shadows
- `packages/twenty-ui/src/theme/constants/FontCommon.ts` — Geist font family, weight 700
- `packages/twenty-ui/src/theme/constants/CodeDark.ts` — Geist Mono font

### Static Assets & HTML (low conflict risk)
- `packages/twenty-front/index.html` — Octav title, meta tags, Geist fonts, navy bg
- `packages/twenty-front/src/index.css` — Geist font-family
- `packages/twenty-front/public/manifest.json` — "Octav CRM" name, #091018 theme
- `packages/twenty-front/public/images/octav-logo.svg` — NEW placeholder logo
- `packages/twenty-front/public/images/octav-logo-48.png` — NEW
- `packages/twenty-front/public/images/octav-logo-192.png` — NEW
- `packages/twenty-front/public/images/octav-logo-512.png` — NEW

### Components (medium conflict risk)
- `packages/twenty-front/src/modules/ui/navigation/navigation-drawer/constants/DefaultWorkspaceLogo.ts` — Octav logo path
- `packages/twenty-front/src/modules/auth/components/Logo.tsx` — Octav logo for login page
- `packages/twenty-front/src/modules/ui/theme/states/persistedColorSchemeState.ts` — Default to 'Dark'
- `packages/twenty-front/src/modules/navigation/components/MainNavigationDrawerFixedItems.tsx` — Added Command Center nav item
- `packages/twenty-front/src/modules/app/hooks/useCreateAppRouter.tsx` — Added /command-center route

### Shared Types (low conflict risk)
- `packages/twenty-shared/src/types/AppPath.ts` — Added CommandCenter enum value

### New Files (zero conflict risk)
- `packages/twenty-front/src/pages/command-center/CommandCenterPage.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/OctavDashboardPage.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/components/DashboardCard.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/components/CryptoKPICards.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/components/DealFlowWidget.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/components/WinLossWidget.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/components/SourceChannelWidget.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/components/ClientBreakdownWidget.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/components/TeamActivityFeed.tsx`
- `packages/twenty-front/src/modules/dashboards/octav/hooks/useDealMetrics.ts`
- `packages/twenty-front/src/modules/dashboards/octav/hooks/useCryptoKPIs.ts`
- `packages/twenty-front/src/modules/dashboards/octav/hooks/useActivityFeed.ts`
- `packages/twenty-front/src/modules/dashboards/octav/hooks/useClientBreakdown.ts`
