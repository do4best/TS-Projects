'use client'
import React from 'react';
import {Box, Button, Typography} from "@mui/material";
import {ThemeContext} from "@/app/components/darkMode/contextItem";
import MainTitle from "@/app/components/ESignature/MainTitle";
type MainThemeProps = {
    children?: React.ReactNode;
    theme?: string;
}

function MainTheme() {
    const context = React.useContext(ThemeContext);

    if (!context) {
        return null; // Or some fallback
    }

    const { theme, changeTheme } = context;

    return (
        <>
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "50px", height: "100vh", alignItems: "center", bgcolor: 'background.default', color: 'text.primary' }}>
                <MainTitle title={`find the God ${theme}`} />
                <Typography variant="h6" sx={{ maxWidth: "600px", textAlign: "center" }}>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit...
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={changeTheme}>
                    Change to {theme === "dark" ? "light" : "dark"}
                </Button>
            </Box>

            <Button
                variant="contained"
                color="secondary"
                sx={{ position: "fixed", top: 16, right: 16 }}
                onClick={changeTheme}>
                {theme}
            </Button>
        </>
    );
}

export default MainTheme;