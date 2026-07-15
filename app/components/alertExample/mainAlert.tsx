import React from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import AlertComponent from "@/app/components/alertExample/AlertComponent";

function MainAlert() {
    return (
        <>
        <MainTitle title={"Alert"}/>
            <AlertComponent types={"error"}/>

        </>
    );
}

export default MainAlert;