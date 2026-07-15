import React from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import AlertComponent from "@/app/components/alertExample/AlertComponent";
import {Box} from "@mui/material";

function MainAlert() {
    return (
        <>
            <Box sx={{display:"flex",flexDirection:'column',gap:'20',justifyContent:"top",alignItems:"center",height:"100vh",width:"100vw"}}>
        <MainTitle title={"Alert"}/>

            <AlertComponent types={"error"} delay={false} children={undefined}/>
                <AlertComponent types={"success"} delay={true} children={undefined}/>
            </Box>

        </>
    );
}

export default MainAlert;