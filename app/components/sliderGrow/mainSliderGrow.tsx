import React from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import {Box, Input, Typography} from "@mui/material";

function MainSliderGrow() {
    return (
        <>
<Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"center",gap:"100px"}}>
        <MainTitle title={"Slider Example"}/>
    <input type="range" min="0" max="100" value={""}/>

    <Typography variant={"h4"} sx={{background:"#fff",color:"#eee",height:"30px",width:"30px"}}>Circle</Typography>
</Box>
        </>
    );
}

export default MainSliderGrow;