import { Skeleton, Stack } from '@mui/material';
import { ContentPaper } from '@/components/common/ContentPaper';
import { appSurfaces } from '@/theme/surfaces';

export function SettingsSectionSkeleton() {
  return (
    <Stack spacing={3}>
      <Skeleton variant="rounded" width={200} height={44} sx={appSurfaces.skeleton} />
      <ContentPaper sx={{ p: { xs: 2, md: 3 }, maxWidth: 720 }}>
        <Stack spacing={2.5}>
          {[0, 1].map((item) => (
            <Stack key={item} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Skeleton variant="rounded" width={42} height={24} sx={appSurfaces.skeleton} />
              <Skeleton variant="rounded" width="55%" height={22} sx={appSurfaces.skeleton} />
            </Stack>
          ))}
          <Skeleton variant="rounded" width={280} height={56} sx={appSurfaces.skeleton} />
        </Stack>
      </ContentPaper>
    </Stack>
  );
}
