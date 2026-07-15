'use client'
import React, {useEffect} from 'react';
import {Alert, Box} from "@mui/material";
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import MainButton from "@/app/components/testimonialApp/mainButton";
type AlertProps = {
    types?: "success"|"error"|"warning"|"info",
    delay?: boolean,
    children: React.ReactNode
}

function AlertComponent({types,delay}:AlertProps):React.ReactElement {
    const [showAlert, setShowAlert] = React.useState(true);
    const closeAlert = () => setShowAlert(false);
    useEffect(()=>{
        if(delay){
            setTimeout(()=>{
                setShowAlert(false)
            },3000)
        }
    })
    return (
        <>

            {showAlert&& <Alert
                sx={{ width: "80%",marginTop:"50px",height:"100px" }}
                severity={types}
                icon={<CheckIcon fontSize="inherit" />}
                action={
                    <CloseIcon
                        onClick={closeAlert}
                        sx={{ cursor: "pointer" }}
                    />
                }
            >
                Message from Alert
            </Alert>}

        </>


    );
}

export default AlertComponent;