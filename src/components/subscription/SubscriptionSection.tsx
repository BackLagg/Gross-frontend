import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import {
  Alert,
  Chip,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ContentPaper } from '@/components/common/ContentPaper';
import { PageContainer } from '@/components/common/PageContainer';
import { useGetSubscriptionStatusQuery } from '@/store/api';
import { useRtkQuerySuspense } from '@/hooks/useRtkQuerySuspense';

interface SubscriptionSectionProps {
  enabled: boolean;
  plans: Array<{ title: string; monthlyPrice: number; features: string[] }>;
}

export function SubscriptionSection({ enabled, plans }: SubscriptionSectionProps) {
  const { t } = useTranslation();

  return (
    <PageContainer title={t('subscription.title')}>
      <Stack spacing={3}>
        <Alert icon={<LockOutlinedIcon />} severity="warning">
          {t('subscription.locked')}
        </Alert>
        {!enabled && (
          <Chip label="SUBSCRIPTIONS_ENABLED=false" color="default" sx={{ width: 'fit-content' }} />
        )}
        <Grid container spacing={2}>
          {plans.map((plan) => (
            <Grid key={plan.title} size={{ xs: 12, md: 6, xl: 4 }}>
              <ContentPaper sx={{ p: 3, height: '100%', opacity: 0.9 }}>
                <Stack spacing={1}>
                  <Typography variant="h6">{plan.title}</Typography>
                  <Typography color="text.secondary">
                    {plan.monthlyPrice} / {t('subscription.month')}
                  </Typography>
                  <Stack spacing={0.5}>
                    {plan.features.map((feature) => (
                      <Typography key={feature} variant="body2">
                        • {t(`subscription.features.${feature}`, feature)}
                      </Typography>
                    ))}
                  </Stack>
                </Stack>
              </ContentPaper>
            </Grid>
          ))}
          {plans.length === 0 && (
            <Grid size={{ xs: 12 }}>
              <Typography color="text.secondary">{t('subscription.emptyPlans')}</Typography>
            </Grid>
          )}
        </Grid>
      </Stack>
    </PageContainer>
  );
}

export function SubscriptionSectionContainer() {
  const query = useGetSubscriptionStatusQuery();
  const subscriptions = useRtkQuerySuspense(query, 'getSubscriptionStatus', undefined);
  return (
    <SubscriptionSection
      enabled={subscriptions.enabled}
      plans={subscriptions.plans}
    />
  );
}
