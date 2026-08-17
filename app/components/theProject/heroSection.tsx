import React from 'react';
import Box from '@mui/material/Box';
import Image from "next/image";
import assets from "@/public/assets/assets";
import {Container, Typography} from "@mui/material";


function HeroSection() {
    return (
        <>
            <Container maxWidth={"xl"} >
            <Box
                component="section"
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    bgcolor: "black",
                    color: "white",
                    p: 10,
                    border: "1px dashed grey",
                    minHeight: "20vh"
                }}
            >
                <Box
                    sx={{
                        display: "inline-flex",
                        justifyContent: "center",
                        gap: 2,
                        border: "1px solid",
                        borderRadius: 4,
                        borderColor: "lightgray",
                        p: 2
                    }}
                >
                    <Image src={assets.group_profile} alt="Group Profile" />
                    <Typography variant="h6" gutterBottom>
                        Trusted by People
                    </Typography>
                </Box>

                <Typography variant="h1" gutterBottom sx={{textAlign:"center"}}>
                    Turning imagination into <span style={{ color: "blue" }}>digital</span> impact
                </Typography>
            </Box>
                <Box sx={{ }}>
            <Typography variant="h5" gutterBottom sx={{textAlign:"center",color:"dimgray",m:"50px"}}>
                Creating meaningful experiences that captivate and inspire big ideas into reality.
            </Typography>


                    <Image src={assets.hero_img} alt="Hero Image" />
                    <Image
                        src={assets.bgImage1}
                        alt="Bg Image"
                        style={{
                            position: "absolute",
                            top: 180,
                            right:50,zIndex:-1,
                        }}
                    />


            </Box>
            </Container>

        </>
    );
}

export default HeroSection;