'use client'
import React from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import MainButton from "@/app/components/testimonialApp/mainButton";
import {Box} from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import ModeCommentIcon from '@mui/icons-material/ModeComment';
function MainTestiMonial() {
    const handelClick=()=>{
        console.log("clicked")
    }
    return (
        <>

        <MainTitle title={"Testimonial App"}/>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"center",gap:"50px",marginTop:"80px"}}>
            <MainButton  btn={"primary"} icon={<PersonIcon />} text={"User"} onClick={handelClick}/>
            <MainButton btn={"success"} icon={<PersonIcon />} text={"User"} onClick={handelClick}/>
                <MainButton btn={"warning"} icon={<ModeCommentIcon />} text={"Comment"} onClick={handelClick}/>
            </Box>
        </>
    );
}

export default MainTestiMonial;