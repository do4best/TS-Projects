// components/Header.tsx
'use client'
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemText,
    Box,
    useTheme, ListItemButton
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useState } from "react";
import { useThemeToggle } from "@/app/theme";
import HeroSection from "@/app/components/theProject/heroSection";

export default function Header() {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const theme = useTheme();
    const { toggleTheme } = useThemeToggle();

    const toggleDrawer = (open: boolean) => () => {
        setDrawerOpen(open);
    };

    const navItems = ["Home", "About", "Services", "Contact"];

    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        My Complex Website
                    </Typography>
                    {/* Desktop buttons */}
                    <Box sx={{ display: { xs: "none", md: "block",ml:20 },mr:50 }}>
                        {navItems.map((item) => (
                            <Button key={item} color="inherit" sx={{marginRight:"30px"}}>
                                {item}
                            </Button>
                        ))}
                    </Box>
                    <Button color="warning" variant={"contained"}>Login</Button>
                    <IconButton sx={{ ml: 1 }} onClick={toggleTheme} color="inherit">
                        {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                    </IconButton>
                    {/* Mobile menu */}
                    <IconButton
                        color="inherit"
                        edge="end"
                        sx={{ display: { xs: "block", md: "none" } }}
                        onClick={toggleDrawer(true)}
                    >
                        <MenuIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
                <List sx={{ width: 250 }}>
                    {navItems.map((item) => (
                        <ListItemButton  key={item}>
                            <ListItemText primary={item} />
                        </ListItemButton>
                    ))}
                </List>
            </Drawer>
            <HeroSection/>
        </>
    );
}
