import type { Theme, SxProps } from '@mui/material/styles';

import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type PoweredByProps = {
  sx?: SxProps<Theme>;
  linkColor?: string;
};

export function PoweredBy({ sx, linkColor = 'primary.main' }: PoweredByProps) {
  return (
    <Typography
      variant="caption"
      component="p"
      sx={[{ color: 'text.disabled', textAlign: 'center' }, ...(Array.isArray(sx) ? sx : [sx])]}
    >
      Powered by{' '}
      <Link
        href="https://glabs.lk/"
        target="_blank"
        rel="noopener noreferrer"
        underline="hover"
        sx={{ color: linkColor, fontWeight: 600 }}
      >
        G Labs IT Solutions
      </Link>
    </Typography>
  );
}
