'use client'
import React, {useEffect} from 'react';
import Popup from "@/app/components/popUpMagic/Popup";
import MainTitle from "@/app/components/ESignature/MainTitle";
import {Box, Button} from "@mui/material";

function MainPopUpMagic() {
    const [trigger, setTrigger] = React.useState<boolean>(false);
    const [timeTrigger, setTimeTrigger] = React.useState<boolean>(false);
    const   triggeredPo=()=>{
        setTrigger(false);
    }
    useEffect(()=>{
        setTimeout(()=>{
            setTimeTrigger(true);
        },3000)
    })
    return (
        <>
            <Box  sx={{display:"flex", flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
            <MainTitle title={"Welcome to PopUp"}/>
            <Button variant={"contained"} color={"primary"} sx={{position:"relative", left:"200px"}} onClick={triggeredPo}> Cliked it</Button>
                {(trigger || timeTrigger)&&(<Popup text={"Welcome to PopUp"} title={"This is triggered by button"}  />)}
            </Box>
        </>
    );
}

export default MainPopUpMagic;