import {
  Alert,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ContentPaper } from '@/components/common/ContentPaper';
import { PageContainer } from '@/components/common/PageContainer';
import {
  UserSettings,
  useGetUserSettingsQuery,
  useUpdateUserSettingsMutation,
} from '@/store/api';
import { useRtkQuerySuspense } from '@/hooks/useRtkQuerySuspense';

interface SettingsSectionProps {
  settings: UserSettings;
}

export function SettingsSection({ settings }: SettingsSectionProps) {
  const { t } = useTranslation();
  const [updateSettings, updateState] = useUpdateUserSettingsMutation();

  return (
    <PageContainer title={t('settings.title')}>
      <ContentPaper sx={{ p: { xs: 2, md: 3 }, maxWidth: 720 }}>
        <Stack spacing={2}>
          <FormControlLabel
            control={
              <Switch
                checked={settings.pushNotificationsEnabled}
                onChange={(event) =>
                  void updateSettings({ pushNotificationsEnabled: event.target.checked })
                }
              />
            }
            label={t('settings.push')}
          />
          <FormControlLabel
            control={
              <Switch
                checked={settings.inAppNotificationsEnabled}
                onChange={(event) =>
                  void updateSettings({ inAppNotificationsEnabled: event.target.checked })
                }
              />
            }
            label={t('settings.inApp')}
          />
          <TextField
            type="number"
            label={t('settings.reminderDays')}
            value={settings.expiryReminderDays}
            onChange={(event) =>
              void updateSettings({ expiryReminderDays: Number(event.target.value || 1) })
            }
            slotProps={{ htmlInput: { min: 1, max: 30 } }}
            sx={{ maxWidth: 280 }}
          />
          {updateState.isLoading && (
            <Alert severity="info">{t('common.loading')}</Alert>
          )}
          {updateState.isSuccess && (
            <Alert severity="success">{t('settings.saved')}</Alert>
          )}
        </Stack>
      </ContentPaper>
    </PageContainer>
  );
}

export function SettingsSectionContainer() {
  const query = useGetUserSettingsQuery();
  const settings = useRtkQuerySuspense(query, 'getUserSettings', undefined);
  return <SettingsSection settings={settings} />;
}
