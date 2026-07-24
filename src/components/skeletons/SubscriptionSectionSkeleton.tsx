import { Grid, Skeleton, Stack } from '@mui/material';
import { ContentPaper } from '@/components/common/ContentPaper';
import { appSurfaces } from '@/theme/surfaces';

export function SubscriptionSectionSkeleton() {
  return (
    <Stack spacing={3}>
      <Skeleton variant="rounded" width={260} height={44} sx={appSurfaces.skeleton} />
      <Skeleton variant="rounded" width="100%" height={56} sx={appSurfaces.skeleton} />
      <Grid container spacing={2}>
        {[0, 1, 2].map((item) => (
          <Grid key={item} size={{ xs: 12, md: 6, xl: 4 }}>
            <ContentPaper sx={{ p: 3, height: '100%' }}>
              <Stack spacing={1.5}>
                <Skeleton variant="rounded" width="50%" height={28} sx={appSurfaces.skeleton} />
                <Skeleton variant="rounded" width="35%" height={20} sx={appSurfaces.skeleton} />
                <Skeleton variant="rounded" width="90%" height={18} sx={appSurfaces.skeleton} />
                <Skeleton variant="rounded" width="80%" height={18} sx={appSurfaces.skeleton} />
                <Skeleton variant="rounded" width="70%" height={18} sx={appSurfaces.skeleton} />
              </Stack>
            </ContentPaper>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
