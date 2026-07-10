'use client'
import React from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import {Box, Button} from "@mui/material";

function MainRandomizeColor() {
    function getRandomColor():string {
        const letters="0123456789";
        let color="#";
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 10)];
        }
        return color;
    }
    const handelClick=()=>{
        let body = document.body;
        body.style.backgroundColor = getRandomColor();
        console.log(getRandomColor())
    }
    return (
        <>
        <MainTitle title={"Randomize Color"}/>
            <Box sx={{display:"flex" ,flexDirection:"row",justifyContent:"center",gap:"50px",marginTop:"80px"}}>
                <Button variant={"contained"} color={"primary"} onClick={handelClick}>Randomize</Button>
                <Button variant={"contained"} color={"secondary"} onClick={handelClick}>Randomize</Button>
                <Button variant={"contained"} color={"success"} onClick={handelClick}>Randomize</Button>
                <Button variant={"contained"} color={"warning"} onClick={handelClick}>Randomize</Button>
            </Box>
        </>
    );
}

export default MainRandomizeColor;