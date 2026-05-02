import { Alert, Box, Stack, Typography } from "@mui/material";
import ConstructionIcon from "@mui/icons-material/Construction";

interface AdminPlaceholderPageProps {
  title: string;
  description?: string;
}

export function AdminPlaceholderPage({ title, description }: AdminPlaceholderPageProps) {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        {description ? (
          <Typography color="text.secondary">{description}</Typography>
        ) : null}
      </Box>
      <Alert severity="info" variant="outlined" icon={<ConstructionIcon />}>
        This admin section is scaffolded but not fully built in the MVP.
        It comes online in phase 7 of the project plan once the Laravel
        backend is wired up.
      </Alert>
    </Stack>
  );
}
