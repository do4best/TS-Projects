'use client'
import React from 'react';
import {motion} from 'framer-motion';
import {Box, Typography} from "@mui/material";
import {displayContent} from "next/dist/client/dev/fouc";
import {type} from "node:os";

function MainMotion() {
    type PageAnimation = {
        initial: {
            opacity?: number;
            x?: number;
            y?: number;
            scale?: number;
        };
        animate: {
            opacity?: number;
            x?: number;
            y?: number;
            scale?: number;
        };
        transition: {
            duration?: number;
            ease?: string;
            delay?: number;
        };
    };
    const pageAnimation:PageAnimation = {
        initial: {opacity:0,y:50},
        animate: {opacity:1,y:0},
        transition: {duration:2},

    }
    return (
        <>
            <Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"center",gap:"100px"}}>
<motion.div
    variants={pageAnimation}
initial='initial'
animate='animate'

>


                <Typography variant={"h1"}>Welcome to motion</Typography>
</motion.div>            </Box>

        </>
    );
}

export default MainMotion;