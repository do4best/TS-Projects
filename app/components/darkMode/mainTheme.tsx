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
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "50px" }}>
                <MainTitle title={`find the God ${theme}`} />
                <Typography variant="h6">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit...
                </Typography>
            </Box>

            <Button
                variant="contained"
                color="primary"
                sx={{ position: "fixed", top: 16, right: 16 }}
                onClick={changeTheme}>
                {theme}
            </Button>
        </>
    );
}

export default MainTheme;