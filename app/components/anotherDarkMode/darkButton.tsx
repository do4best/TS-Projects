'use client'
import React from 'react';
import {Button} from "@mui/material";
import {useThemeToggle} from "@/app/themes";

function DarkButton() {
    const toggleTheme1 = useThemeToggle();
    return (
        <>
        <Button variant={'contained'} color={"info"} onClick={toggleTheme1}>Dark Mode</Button>

        </>
    );
}

export default DarkButton;