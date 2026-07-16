'use client'
import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from "@mui/material";
import MainButton from "@/app/components/testimonialApp/mainButton";
function MainControlTemperature() {
    const [temperature, setTemperature] = React.useState<number>(20);
    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "start", height: "100vh",marginTop:"50px" }}>
            <Card sx={{ maxWidth: 300, p: 2 }}>
                <CardContent>
                    {/* Circle element */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            mb: 2,
                        }}
                    >
                        <Avatar
                            sx={{
                                bgcolor:temperature>20?"info.main":"success.main",
                                width: 150,
                                height: 150,
                                fontSize: 24,
                            }}
                        >
                            {temperature}
                        </Avatar>

                    </Box>
                    <input type="range" min="0" max="100" value={temperature} onChange={(e)=>setTemperature(Number(e.target.value))}/>
                    <input type="number" value={temperature} onChange={(e)=>setTemperature(Number(e.target.value))}/>
                    {/* Text content */}
                    <Box sx={{ display: "flex",flexDirection:"row", justifyContent: "center", mb: 2, gap:"30px" }}>
                    <MainButton text={"+"} onClick={()=>setTemperature(temperature+1)} />
                    <MainButton text={"-"} onClick={()=>setTemperature(temperature-1)} />
                    </Box>
                </CardContent>
            </Card>
            </Box>
        </>
    );
}

export default MainControlTemperature;