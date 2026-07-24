import { Skeleton, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { ContentPaper } from '@/components/common/ContentPaper';
import { appSurfaces } from '@/theme/surfaces';

export function ProductsSectionSkeleton() {
  return (
    <Stack spacing={3}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ alignItems: { md: 'center' }, justifyContent: 'space-between' }}
      >
        <Skeleton variant="rounded" width={220} height={44} sx={appSurfaces.skeleton} />
        <Skeleton variant="rounded" width={360} height={40} sx={{ ...appSurfaces.skeleton, maxWidth: '100%' }} />
      </Stack>
      <TableContainer component={ContentPaper}>
        <Table sx={{ minWidth: 960 }}>
          <TableHead>
            <TableRow>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((cell) => (
                <TableCell key={cell}>
                  <Skeleton variant="rounded" height={18} sx={appSurfaces.skeleton} />
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {[0, 1, 2, 3, 4].map((row) => (
              <TableRow key={row}>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((cell) => (
                  <TableCell key={cell}>
                    <Skeleton variant="rounded" height={20} sx={appSurfaces.skeleton} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
