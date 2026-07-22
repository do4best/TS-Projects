import React from 'react';
import {Box, Typography} from "@mui/material";
import MainTitle from "@/app/components/ESignature/MainTitle";
type SetSliderValue={
    setValue:number,
    handleSlider:React.ChangeEventHandler<HTMLInputElement>,
    bgColor:string,
    textColor:string,
}
function SliderComponent({setValue,handleSlider,bgColor,textColor}:SetSliderValue) {
    return (
        <>
            <Box sx={{display:"flex",flexDirection:"column",justifyContent:"space-between",alignItems:"center",gap:"100px"}}>
                <MainTitle title={"Slider Example"}/>
                <input type="range" min="0" max="100" value={setValue} onChange={handleSlider}/>
            <Box
                sx={{
                    width: `${setValue*3}px`,
                    height: `${setValue*3}px`,
                    backgroundColor: !bgColor?"lightgray":bgColor,
                    borderRadius: "50%",   // makes it a circle
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: textColor,
                    fontWeight: "bold"
                }}
            >
                <Typography variant={"h4"} >{setValue}</Typography>
            </Box>
            </Box>

        </>
    );
}

export default SliderComponent;