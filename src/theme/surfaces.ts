import { alpha, type SxProps, type Theme } from '@mui/material/styles';

export const appSurfaces = {
  pageBackground: `
    radial-gradient(circle at 15% 20%, ${alpha('#14b8a6', 0.18)}, transparent 35%),
    radial-gradient(circle at 85% 80%, ${alpha('#0ea5e9', 0.12)}, transparent 30%),
    linear-gradient(160deg, #f8fafc 0%, #eef2f7 45%, #e2e8f0 100%)
  `,
  gradientTitle: {
    fontWeight: 800,
    letterSpacing: '-0.03em',
    background: 'linear-gradient(135deg, #0f766e 0%, #0ea5e9 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  } satisfies SxProps<Theme>,
  contentPaper: {
    borderRadius: 4,
    border: '1px solid',
    borderColor: alpha('#0f766e', 0.12),
    boxShadow: `0 24px 60px ${alpha('#0f172a', 0.08)}`,
    backdropFilter: 'blur(8px)',
    bgcolor: alpha('#ffffff', 0.92),
  } satisfies SxProps<Theme>,
  drawerPaper: {
    bgcolor: alpha('#ffffff', 0.88),
    backdropFilter: 'blur(10px)',
    borderRight: '1px solid',
    borderColor: alpha('#0f766e', 0.1),
  } satisfies SxProps<Theme>,
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 2,
    display: 'grid',
    placeItems: 'center',
    bgcolor: alpha('#0f766e', 0.1),
    color: 'primary.main',
  } satisfies SxProps<Theme>,
  navSelected: (theme: Theme) => ({
    bgcolor: alpha(theme.palette.primary.main, 0.1),
    color: 'primary.main',
    '& .MuiListItemIcon-root': {
      color: 'primary.main',
    },
  }),
  skeleton: {
    borderRadius: 2,
    bgcolor: alpha('#0f766e', 0.08),
  } satisfies SxProps<Theme>,
};
