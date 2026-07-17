'use client'
import { motion } from "framer-motion";
import React from 'react';
import {Typography} from "@mui/material";
import { useEffect, useRef } from "react"
type title = {
    title: string,
    className?: string,
}
function MainTitle({ title }: { title: string }) {
    const containerRef = useRef(null)
    return (
        <>
            <motion.span
                animate={{
                    y: [0, -10, 0], // up and down
                }}
                transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.2,
                }}
            >
                <Typography 
                    variant="h2" 
                    sx={{ 
                        fontSize: "55px", 
                        color: "primary.main", 
                        textAlign: "center",
                        fontWeight: "bold"
                    }} 
                    ref={containerRef}
                >
                    {title || "Title"}
                </Typography>
            </motion.span>
        </>
    );
}

export default MainTitle;