import { Skeleton, Stack } from '@mui/material';
import { ContentPaper } from '@/components/common/ContentPaper';
import { appSurfaces } from '@/theme/surfaces';

export function NotificationsSectionSkeleton() {
  return (
    <Stack spacing={3}>
      <Skeleton variant="rounded" width={240} height={44} sx={appSurfaces.skeleton} />
      <ContentPaper sx={{ width: '100%', overflow: 'hidden' }}>
        {[0, 1, 2, 3].map((item) => (
          <Stack
            key={item}
            direction="row"
            spacing={2}
            sx={{
              alignItems: 'center',
              px: 2,
              py: 2,
              borderBottom: item < 3 ? 1 : 0,
              borderColor: 'divider',
            }}
          >
            <Stack spacing={1} sx={{ flex: 1 }}>
              <Skeleton variant="rounded" width="35%" height={22} sx={appSurfaces.skeleton} />
              <Skeleton variant="rounded" width="75%" height={18} sx={appSurfaces.skeleton} />
            </Stack>
            <Skeleton variant="rounded" width={88} height={32} sx={appSurfaces.skeleton} />
          </Stack>
        ))}
      </ContentPaper>
    </Stack>
  );
}
