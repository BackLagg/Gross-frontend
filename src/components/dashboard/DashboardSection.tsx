import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import LocalFireDepartmentOutlinedIcon from '@mui/icons-material/LocalFireDepartmentOutlined';
import InventoryOutlinedIcon from '@mui/icons-material/InventoryOutlined';
import { Box, Grid, Stack, Typography } from '@mui/material';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ContentPaper } from '@/components/common/ContentPaper';
import { PageContainer } from '@/components/common/PageContainer';
import { Product, useGetProductsQuery } from '@/store/api';
import { useRtkQuerySuspense } from '@/hooks/useRtkQuerySuspense';
import { appSurfaces } from '@/theme/surfaces';

interface DashboardSectionProps {
  products: Product[];
}

export function DashboardSection({ products }: DashboardSectionProps) {
  const { t } = useTranslation();

  const metrics = useMemo(() => {
    const now = new Date();
    const inStock = products.filter((item) => item.status === 'in_stock');
    const expiringSoon = inStock.filter((item) => {
      const diff = new Date(item.expiresAt).getTime() - now.getTime();
      return diff >= 0 && diff <= 7 * 24 * 60 * 60 * 1000;
    });
    const totalCalories = inStock.reduce((sum, item) => sum + item.calories, 0);
    return {
      inStock: inStock.length,
      expiringSoon: expiringSoon.length,
      totalCalories,
    };
  }, [products]);

  const cards = [
    {
      label: t('dashboard.inStock'),
      value: metrics.inStock,
      icon: <InventoryOutlinedIcon />,
      tone: 'primary.main',
    },
    {
      label: t('dashboard.expiringSoon'),
      value: metrics.expiringSoon,
      icon: <CalendarMonthOutlinedIcon />,
      tone: 'secondary.main',
    },
    {
      label: t('dashboard.totalCalories'),
      value: metrics.totalCalories,
      icon: <LocalFireDepartmentOutlinedIcon />,
      tone: '#ef4444',
    },
  ];

  return (
    <PageContainer title={t('nav.dashboard')}>
      <Grid container spacing={2}>
        {cards.map((card) => (
          <Grid key={card.label} size={{ xs: 12, sm: 6, xl: 4 }}>
            <ContentPaper sx={{ p: 3, height: '100%' }}>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                <Box sx={{ ...appSurfaces.iconBox, color: card.tone }}>{card.icon}</Box>
                <Stack>
                  <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    {card.value}
                  </Typography>
                  <Typography color="text.secondary">{card.label}</Typography>
                </Stack>
              </Stack>
            </ContentPaper>
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
}

export function DashboardSectionContainer() {
  const query = useGetProductsQuery();
  const products = useRtkQuerySuspense(query, 'getProducts', undefined);
  return <DashboardSection products={products} />;
}
