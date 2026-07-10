'use client'
import { motion } from "motion/react";
import React from 'react';
import {Typography} from "@mui/material";
import { useEffect, useRef } from "react"
type title = {
    title: string,
    className?: string,
}
let title:string|undefined;
let date:string|undefined;
const titleStyles  = {
    fontSize: !title ? "55px" : title,
    color: !title ? "red" : title,
    textAlign: !title ? "center" : title
};
const keyArrays:string[]=Object.keys(titleStyles)

const dateStyles = {
    fontSize: !date ? "55px" : date,
    color: !date ? "red" : date,
    textAlign: !date ? "center" : date,
};
function MainTitle({title}:title) {
    const containerRef = useRef(null)
    return (
        <>
            <motion.span


                animate={{
                    y: [0, -10, 0], // up and down
                }}
                transition={{
                    duration: 0.6,
                    repeat: 2,
                    ease: "easeInOut",
                    delay: 2 * 0.1, // stagger each letter
                }}
            >
            <Typography sx={titleStyles} ref={containerRef}>
                {!title ? "Title" : title}
            </Typography>
            </motion.span>


        </>
    );
}

export default MainTitle;