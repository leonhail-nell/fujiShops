import { Box, Container, Divider, Link as MuiLink, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useListCategories } from "@/hooks/catalog/useListCategories";

export function Footer() {
  const { data: categories = [] } = useListCategories();

  return (
    <Box
      component="footer"
      sx={{
        mt: 10,
        backgroundColor: "secondary.main",
        color: "secondary.contrastText",
        py: { xs: 5, md: 7 },
      }}
    >
      <Container>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={5}
          justifyContent="space-between"
        >
          <Box sx={{ maxWidth: 320 }}>
            <Typography
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 26,
                fontWeight: 700,
                color: "primary.contrastText",
                mb: 1,
              }}
            >
              fujiShops
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.72)" }}>
              Curated goods, simply shopped. We work with small studios and family
              workshops to bring you objects worth keeping.
            </Typography>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={5}>
            <FooterColumn
              title="Shop"
              links={[
                { label: "All products", to: "/products" },
                ...categories.map((c) => ({
                  label: c.name,
                  to: `/category/${c.slug}`,
                })),
              ]}
            />
            <FooterColumn
              title="Account"
              links={[
                { label: "Sign in", to: "/login" },
                { label: "Create account", to: "/register" },
                { label: "Orders", to: "/account/orders" },
                { label: "Cart", to: "/cart" },
              ]}
            />
            <FooterColumn
              title="Help"
              links={[
                { label: "Shipping", to: "#" },
                { label: "Returns", to: "#" },
                { label: "Contact", to: "#" },
                { label: "FAQ", to: "#" },
              ]}
            />
          </Stack>
        </Stack>

        <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.12)" }} />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
        >
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.5)" }}>
            © {new Date().getFullYear()} fujiShops. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={2}>
            <MuiLink href="#" underline="hover" sx={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
              Privacy
            </MuiLink>
            <MuiLink href="#" underline="hover" sx={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
              Terms
            </MuiLink>
            <MuiLink href="#" underline="hover" sx={{ color: "rgba(255,255,255,0.7)", fontSize: 13 }}>
              Cookies
            </MuiLink>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <Stack spacing={1.25}>
      <Typography
        sx={{
          fontWeight: 600,
          fontSize: 13,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.85)",
        }}
      >
        {title}
      </Typography>
      {links.map((l) => (
        <MuiLink
          key={`${title}-${l.label}`}
          component={l.to.startsWith("#") ? "a" : RouterLink}
          to={l.to.startsWith("#") ? undefined : l.to}
          href={l.to.startsWith("#") ? l.to : undefined}
          underline="hover"
          sx={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}
        >
          {l.label}
        </MuiLink>
      ))}
    </Stack>
  );
}
