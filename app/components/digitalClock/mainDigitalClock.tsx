'use client'
import React, {useEffect} from 'react';
import {Box, Typography} from "@mui/material";
import MainTitle from "@/app/components/ESignature/MainTitle";

function MainDigitalClock() {
    const [hour, setHour] = React.useState<string>("");
    const [minute, setMinute] = React.useState<string>("");
    const [second, setSecond] = React.useState<string>("");

    const [ampm, setAmpm] = React.useState<string>("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            let h = now.getHours();
            const m = now.getMinutes();
            const s = now.getSeconds();
            const currentAmpm = h >= 12 ? 'PM' : 'AM';

            // Convert to 12-hour format
            h = h % 12;
            h = h ? h : 12; // the hour '0' should be '12'

            setHour(h.toString().padStart(2, '0'));
            setMinute(m.toString().padStart(2, '0'));
            setSecond(s.toString().padStart(2, '0'));
            setAmpm(currentAmpm);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);

        return () => clearInterval(interval);
    }, []);
    return (
        <>
            <MainTitle title={"Welcome to Digital Clock"}/>
        <Box       sx={{
            height: "100vh", // full viewport height
            backgroundImage: "url('./background.jpg')",
            backgroundSize: "cover",   // scale to cover
            backgroundPosition: "center", // center the image
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            gap:4,
            alignItems: "center",
        }}>


            {/* Hours */}
            <Box
                sx={{
                    width: 150,
                    height: 150,
                    bgcolor: "primary.main",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 2,
                    boxShadow: 3
                }}
            >
                <Typography variant="h2">{hour}</Typography>
            </Box>

            <Typography variant="h2">:</Typography>

            {/* Minutes */}
            <Box
                sx={{
                    width: 150,
                    height: 150,
                    bgcolor: "secondary.main",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 2,
                    boxShadow: 3
                }}
            >
                <Typography variant="h2">{minute}</Typography>
            </Box>

            <Typography variant="h2">:</Typography>

            {/* Seconds */}
            <Box
                sx={{
                    width: 150,
                    height: 150,
                    bgcolor: "success.main",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 2,
                    boxShadow: 3
                }}
            >
                <Typography variant="h2">{second}</Typography>
            </Box>

            {/* AM/PM */}
            <Box
                sx={{
                    width: 100,
                    height: 100,
                    bgcolor: "warning.main",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: 2,
                    boxShadow: 3,
                    ml: 2
                }}
            >
                <Typography variant="h4">{ampm}</Typography>
            </Box>
        </Box>

        </>
    );
}

export default MainDigitalClock;