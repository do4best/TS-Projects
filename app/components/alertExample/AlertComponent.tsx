'use client'
import React from 'react';
import {Alert, Box} from "@mui/material";
import CheckIcon from '@mui/icons-material/Check';
import MainButton from "@/app/components/testimonialApp/mainButton";
type AlertProps = {
    types: "success"|"error"|"warning"|"info"
}

function AlertComponent({types}:AlertProps & { children: React.ReactNode}) {
    const [showAlert, setShowAlert] = React.useState(true);
    return (
        <>
            <Box sx={{display:"flex",flexDirection:'column',gap:'8',justifyContent:"top",alignItems:"center",height:"100vh",width:"100vw"}}>
                {showAlert&&<Alert severity={types} icon={<CheckIcon fontSize="inherit" />}>
                    Message from Alert
                    <MainButton text={"close"} btn={"primary"} onClick={()=>setShowAlert(false)}/>
                </Alert>}

            </Box></>


    );
}

export default AlertComponent;