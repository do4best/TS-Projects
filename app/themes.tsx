import React from 'react';
import {PaletteMode} from "@mui/material";
import {createTheme, ThemeProvider} from "@mui/material/styles";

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

<ThemeProvider theme={theme}>
    {children}
</ThemeProvider>
        </>
    );
}

export default Themes;