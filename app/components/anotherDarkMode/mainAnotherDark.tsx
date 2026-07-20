import React from 'react';
import {Box, Typography} from "@mui/material";

import DarkButton from "@/app/components/anotherDarkMode/darkButton";

function MainAnotherDark() {
    return (
        <>
        <Box  sx={{display: "flex", justifyContent: "space-between"}}>
            <Typography sx={{fontSize: 16}}>Another Dark

        </Typography>
            <DarkButton />
        </Box>

        </>
    );
}

export default MainAnotherDark;