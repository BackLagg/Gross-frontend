import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import QrCodeScannerOutlinedIcon from '@mui/icons-material/QrCodeScannerOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import {
  AppBar,
  Box,
  Chip,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AppSection } from '@/types/navigation';
import { appSurfaces } from '@/theme/surfaces';

const drawerWidth = 280;

interface NavItem {
  id: AppSection;
  labelKey: string;
  icon: ReactNode;
}

const navItems: NavItem[] = [
  { id: 'dashboard', labelKey: 'nav.dashboard', icon: <DashboardOutlinedIcon /> },
  { id: 'products', labelKey: 'nav.products', icon: <Inventory2OutlinedIcon /> },
  { id: 'addProduct', labelKey: 'nav.addProduct', icon: <AddCircleOutlinedIcon /> },
  { id: 'scan', labelKey: 'nav.scan', icon: <QrCodeScannerOutlinedIcon /> },
  { id: 'settings', labelKey: 'nav.settings', icon: <SettingsOutlinedIcon /> },
  {
    id: 'notifications',
    labelKey: 'nav.notifications',
    icon: <NotificationsNoneOutlinedIcon />,
  },
  {
    id: 'subscription',
    labelKey: 'nav.subscription',
    icon: <WorkspacePremiumOutlinedIcon />,
  },
];

interface AppLayoutProps {
  section: AppSection;
  onSectionChange: (section: AppSection) => void;
  children: ReactNode;
}

export function AppLayout({
  section,
  onSectionChange,
  children,
}: AppLayoutProps) {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', py: 2 }}>
      <Box sx={{ px: 3, pb: 2 }}>
        <Typography variant="h5" sx={appSurfaces.gradientTitle}>
          {t('app.title')}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t('app.subtitle')}
        </Typography>
      </Box>
      <List sx={{ flex: 1, px: 1 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.id}
            selected={section === item.id}
            onClick={() => {
              onSectionChange(item.id);
              setMobileOpen(false);
            }}
            sx={{
              borderRadius: 2,
              mb: 0.5,
              '&.Mui-selected': appSurfaces.navSelected(theme),
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={t(item.labelKey)} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        background: appSurfaces.pageBackground,
      }}
    >
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          bgcolor: 'rgba(255, 255, 255, 0.82)',
          backdropFilter: 'blur(10px)',
          width: { lg: `calc(100% - ${drawerWidth}px)` },
          ml: { lg: `${drawerWidth}px` },
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          {!isDesktop && (
            <IconButton edge="start" onClick={() => setMobileOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
          <Box sx={{ flex: 1 }} />
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
              {t('language.label')}:
            </Typography>
            <Chip
              size="small"
              label={t('language.ru')}
              color={i18n.language.startsWith('ru') ? 'primary' : 'default'}
              variant={i18n.language.startsWith('ru') ? 'filled' : 'outlined'}
              onClick={() => {
                void i18n.changeLanguage('ru');
                localStorage.setItem('language', 'ru');
              }}
              clickable
            />
            <Chip
              size="small"
              label={t('language.en')}
              color={i18n.language.startsWith('en') ? 'primary' : 'default'}
              variant={i18n.language.startsWith('en') ? 'filled' : 'outlined'}
              onClick={() => {
                void i18n.changeLanguage('en');
                localStorage.setItem('language', 'en');
              }}
              clickable
            />
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { lg: drawerWidth }, flexShrink: { lg: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', lg: 'none' },
            '& .MuiDrawer-paper': { width: drawerWidth, ...appSurfaces.drawerPaper },
          }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', lg: 'block' },
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              ...appSurfaces.drawerPaper,
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: '100%',
          minWidth: 0,
          pt: { xs: 10, lg: 11 },
          px: { xs: 2, sm: 3, lg: 4, xl: 6 },
          pb: 4,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
