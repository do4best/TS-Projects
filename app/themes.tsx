'use client';
import React from 'react';
import {Button, PaletteMode, CssBaseline} from "@mui/material";
import {createTheme, ThemeProvider} from "@mui/material/styles";
import {createContext,useContext} from "react";

const ThemeToggleContext = createContext<() => void>(() => {});

export const useThemeToggle = () => useContext(ThemeToggleContext);
function Themes({
                        children,
                    }: Readonly<{
    children: React.ReactNode;
}>) {
    const [theme1,setTheme1] = React.useState<PaletteMode>('light');
    const theme = createTheme(
        {
            palette: {
                mode: theme1,
            }
        }
    )
     const toggleTheme1 = () =>{
        setTheme1(theme1==="light"?"dark":"light");
    }

    return (
        <>
            <ThemeToggleContext.Provider value={toggleTheme1}>
<ThemeProvider theme={theme}>
    <CssBaseline />
    {children}
    <Button variant={'contained'} color={"info"} onClick={toggleTheme1}>Dark Mode</Button>
</ThemeProvider>
            </ThemeToggleContext.Provider>
        </>
    );
}

export default Themes;
