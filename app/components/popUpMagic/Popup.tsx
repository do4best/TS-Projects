'use client'
import React from 'react';
import {Alert, Box, Typography} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
type sentenceDetails={
    title?:string,
    text?:string,
}
function Popup({title,text}:sentenceDetails) {
    const [alert,setAlert] = React.useState<boolean>(true);
    return (
        <>
        <Box sx={{position:"absolute", top:0,height:"100vh",width:"100vw",background:"rgba(0,0,0,0.1)",zIndex:-1}}>
            <Box sx={{position:"relative", margin:"40vh auto",zIndex:1}}>
                <Alert
                    sx={{ width: "80%",marginTop:"50px",height:"100px" }}

                    icon={<CheckIcon fontSize="inherit" />}
                    action={
                        <CloseIcon
                            onClick={()=>setAlert(false)}
                            sx={{ cursor: "pointer" }}
                        />
                    }
                >
                    {title&&title}
                    <Typography variant="h6" component="div"> {text && text}</Typography>
                </Alert>
            </Box>
        </Box>

        </>
    );
}

export default Popup;