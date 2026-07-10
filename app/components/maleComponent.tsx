"use client"
import React, {useState} from 'react';
import {Button, Typography} from "@mui/material";

interface MaleComponentProps {
    name1?: string
}

function MaleComponent({name1}: MaleComponentProps) {
    const [currentName, setCurrentName] = useState<string>(name1 ?? "");
    return (
        <>

            <Typography>Male {currentName}</Typography>
            <Button onClick={() => setCurrentName(!currentName?"Meer":currentName)}>
                Change Name
            </Button>

        </>
    );
}

export default MaleComponent;