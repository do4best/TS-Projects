'use client'
import React from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import {Box, Input, Typography} from "@mui/material";
import SliderComponent from "@/app/components/sliderGrow/sliderComponent";

function MainSliderGrow() {
    const [value, setValue] = React.useState(50);
    const handleSliderValue=(e: React.ChangeEvent<HTMLInputElement>)=>{
        setValue(Number(e.target.value));
    }
    let bgcolor = "grey";
    let textColor = "white";
    if (value < 25){
        bgcolor="red";
        textColor = "white";
    } else if (value >= 25 && value < 50 ){
        bgcolor="blue";
        textColor = "balck";
    } else if (value >= 50 && value < 75 ){
        bgcolor="green";
        textColor = "white";
    } else {
        bgcolor="orange";
        textColor = "red";
    }
    return (
        <>


<SliderComponent setValue={value} handleSlider={handleSliderValue} bgColor={bgcolor} textColor={textColor}/>


        </>
    );
}

export default MainSliderGrow;