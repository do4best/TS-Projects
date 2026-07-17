import React from "react";
import {PaletteMode} from "@mui/material";

type darkDefine = {
    dark: PaletteMode,
    light: PaletteMode
}
export const contextItem:darkDefine = 
    {
        dark:"dark",
        light:"light"
    }

export interface ThemeContextType {
    theme: PaletteMode;
    changeTheme: () => void;
}

export const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);
