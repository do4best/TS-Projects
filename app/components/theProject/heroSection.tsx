import React from 'react';
import Box from '@mui/material/Box';
import Image from "next/image";
import assets from "@/public/assets/assets";
import {Typography} from "@mui/material";

function HeroSection() {
    return (
        <>
            <Box component="section" sx={{ display:"flex",justifyContent:"center",alignItems:"center",bgcolor:"black",color:'white',p:10, border: '1px dashed grey' }}>
    <Box sx={{display:"inline-flex",justifyContent:"center",gap:2,border:"1px solid ",borderRadius:4,borderColor:"lightgray",p:2}}>
               <Image src={assets.group_profile} alt={"Group Profile"}/>
                <Typography variant="h6" component="h6" gutterBottom>Trusted by People</Typography>
            </Box>
            </Box>

        </>
    );
}

export default HeroSection;