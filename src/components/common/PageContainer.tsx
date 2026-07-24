import { Stack, Typography } from '@mui/material';
import { type ReactNode } from 'react';
import { appSurfaces } from '@/theme/surfaces';

interface PageContainerProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export function PageContainer({ title, action, children }: PageContainerProps) {
  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ alignItems: { md: 'center' }, justifyContent: 'space-between' }}
      >
        <Typography variant="h4" sx={appSurfaces.gradientTitle}>
          {title}
        </Typography>
        {action}
      </Stack>
      {children}
    </Stack>
  );
}
