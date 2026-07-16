import React from "react";

type darkDefine = {
    dark:string,
    light:string
}
export const contextItem:darkDefine = {
    dark:"dark",
    light:"light"
}
export interface ThemeContextType {
    theme: string;
    changeTheme: () => void;
}

export const ThemeContext = React.createContext<ThemeContextType | undefined>(undefined);
