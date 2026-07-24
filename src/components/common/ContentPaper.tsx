import { Paper, type PaperProps } from '@mui/material';
import { appSurfaces } from '@/theme/surfaces';

export function ContentPaper({ sx, ...props }: PaperProps) {
  return <Paper elevation={0} sx={{ ...appSurfaces.contentPaper, ...sx }} {...props} />;
}
