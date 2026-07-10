'use client'
import React from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import {Box, Input, Typography} from "@mui/material";

function MainESignature() {
const [date,setDate]=React.useState<Date | string>(new Date()??"Dob");
const [name,setName]=React.useState<string>('Meer');
    return (
        <>

<Box sx={{display:"flex",flexDirection:'column',gap:'8',justifyContent:"top",alignItems:"center",height:"100vh"}}>
        <MainTitle title={name}/>
    <MainTitle title={date.toDateString()}/>
    <Typography variant={"subtitle1"}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid ipsam labore nisi omnis quisquam? A accusamus adipisci amet consequuntur dignissimos distinctio dolor doloribus ducimus esse est eum expedita facilis impedit incidunt labore laudantium magni, maxime nam neque nesciunt nisi officiis optio praesentium provident quam reiciendis rerum sunt ut voluptates voluptatum.</Typography>

    <Box sx={{display:"flex",flexDirection:"row",gap:"50px"}}>
            <Input placeholder="Enter your name" value={date} type={"date"} sx={{width:"200px",bgcolor:"white",marginTop:50}} color={"primary"} onChange={(e)=>setDate(new Date(e.target.value))} />
    <Input placeholder="Enter your name" type={"text"} sx={{width:"200px",bgcolor:"white",marginTop:50}} color={"primary"} onChange={(e)=>setName(e.target.value)} />
</Box></Box>

        </>
    );
}

export default MainESignature;