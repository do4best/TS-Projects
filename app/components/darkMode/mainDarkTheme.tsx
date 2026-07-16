'use client'
import React from 'react';
import {contextItem, ThemeContext} from "@/app/components/darkMode/contextItem";
import MainTheme from "@/app/components/darkMode/mainTheme";

function MainDarkTheme() {
    const [theme, setTheme] = React.useState<string>(contextItem.dark);
    const changeTheme = () => {
        setTheme((prev) => (prev === contextItem.dark ? contextItem.light : contextItem.dark));
    };
    return (
        <>
            <ThemeContext.Provider value={{ theme, changeTheme }}>
                <MainTheme />
            </ThemeContext.Provider>

        </>
    );
}

export default MainDarkTheme;