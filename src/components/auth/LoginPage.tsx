import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import LocalFireDepartmentOutlinedIcon from '@mui/icons-material/LocalFireDepartmentOutlined';
import {
  Box,
  Chip,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AuthSection } from '@/components/auth/AuthSection';
import { ContentPaper } from '@/components/common/ContentPaper';
import { appSurfaces } from '@/theme/surfaces';

interface LoginPageProps {
  onAuthenticated: (accessToken: string, refreshToken: string) => void;
}

export function LoginPage({ onAuthenticated }: LoginPageProps) {
  const { t, i18n } = useTranslation();

  const features = [
    { icon: <CalendarMonthOutlinedIcon fontSize="small" />, label: t('auth.featureExpiry') },
    { icon: <LocalFireDepartmentOutlinedIcon fontSize="small" />, label: t('auth.featureCalories') },
    { icon: <Inventory2OutlinedIcon fontSize="small" />, label: t('auth.featureInventory') },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: { xs: 2, md: 4 },
        background: appSurfaces.pageBackground,
      }}
    >
      <Grid container spacing={3} sx={{ width: '100%', maxWidth: 1080 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack
            spacing={3}
            sx={{
              height: '100%',
              justifyContent: 'center',
              px: { xs: 0, md: 2 },
              py: { xs: 1, md: 4 },
            }}
          >
            <Stack spacing={1}>
              <Typography variant="h3" sx={appSurfaces.gradientTitle}>
                {t('app.title')}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 460, lineHeight: 1.5 }}>
                {t('auth.heroTagline')}
              </Typography>
            </Stack>

            <Stack spacing={1.25}>
              {features.map((feature) => (
                <Stack key={feature.label} direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                  <Box sx={appSurfaces.iconBox}>{feature.icon}</Box>
                  <Typography sx={{ fontWeight: 500 }}>{feature.label}</Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <ContentPaper sx={{ p: { xs: 2.5, sm: 4 } }}>
            <AuthSection onAuthenticated={onAuthenticated} />

            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: 'center',
                justifyContent: 'center',
                mt: 3,
                pt: 2,
                borderTop: 1,
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2" color="text.secondary">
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
          </ContentPaper>
        </Grid>
      </Grid>
    </Box>
  );
}
