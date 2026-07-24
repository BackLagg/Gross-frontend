import { Grid, Skeleton, Stack } from '@mui/material';
import { ContentPaper } from '@/components/common/ContentPaper';
import { appSurfaces } from '@/theme/surfaces';

export function DashboardSectionSkeleton() {
  return (
    <Stack spacing={3}>
      <Skeleton variant="rounded" width={220} height={44} sx={appSurfaces.skeleton} />
      <Grid container spacing={2}>
        {[0, 1, 2].map((item) => (
          <Grid key={item} size={{ xs: 12, sm: 6, xl: 4 }}>
            <ContentPaper sx={{ p: 3, height: '100%' }}>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                <Skeleton variant="rounded" width={40} height={40} sx={appSurfaces.skeleton} />
                <Stack spacing={1} sx={{ flex: 1 }}>
                  <Skeleton variant="rounded" width="45%" height={36} sx={appSurfaces.skeleton} />
                  <Skeleton variant="rounded" width="70%" height={20} sx={appSurfaces.skeleton} />
                </Stack>
              </Stack>
            </ContentPaper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
