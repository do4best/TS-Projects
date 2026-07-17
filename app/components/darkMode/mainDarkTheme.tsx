'use client'
import React from 'react';
import {contextItem, ThemeContext} from "@/app/components/darkMode/contextItem";
import MainTheme from "@/app/components/darkMode/mainTheme";
import {createTheme, PaletteMode, ThemeProvider} from "@mui/material/styles";
import {CssBaseline} from "@mui/material";

function MainDarkTheme() {
    const [mounted, setMounted] = React.useState<boolean>(false);
    const [theme, setTheme] = React.useState<PaletteMode>(contextItem.dark);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const changeTheme = () => {
        setTheme((prev) => (prev === contextItem.dark ? contextItem.light : contextItem.dark));
    };

    const newTheme = React.useMemo(() => createTheme({
        palette: {
            mode: theme
        }
    }), [theme]);

    if (!mounted) {
        return null;
    }

    return (
        <ThemeContext.Provider value={{ theme, changeTheme }}>
            <ThemeProvider theme={newTheme}>
                <CssBaseline />
                <MainTheme />
            </ThemeProvider>
        </ThemeContext.Provider>
    );
}

export default MainDarkTheme;