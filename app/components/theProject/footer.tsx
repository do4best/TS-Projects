// components/Footer.tsx
import { Box, Typography, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: "grey.900",
                color: "white",
                py: 3,
                px: 2,
                mt: "auto",
                display: "flex",
                flexDirection: { xs: "column", md: "row" }, // column on mobile, row on desktop
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
            }}
        >
            {/* Left Section */}
            <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
                <Typography variant="h6">My Complex Website</Typography>
                <Typography variant="body2">
                    Building modern apps with Next.js + MUI
                </Typography>
            </Box>

            {/* Middle Section */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    gap: 2,
                    justifyContent: "center",
                }}
            >
                <Typography variant="body2">Home</Typography>
                <Typography variant="body2">Services</Typography>
                <Typography variant="body2">Contact</Typography>
            </Box>

            {/* Right Section */}
            <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                <IconButton color="inherit"><FacebookIcon /></IconButton>
                <IconButton color="inherit"><TwitterIcon /></IconButton>
                <IconButton color="inherit"><LinkedInIcon /></IconButton>
            </Box>
        </Box>
    );
}
