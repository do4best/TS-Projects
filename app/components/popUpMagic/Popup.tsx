'use client'
import React, { useState } from "react";
import { Alert, AlertTitle, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
type textType ={
    text: string,
    title: string,
    onClickAction:React.MouseEventHandler<HTMLButtonElement>,
}
export default function Popup({text,title,onClickAction}:textType) {
    const [open, setOpen] = useState(true);

    if (!open) return null;
    return (
        <>

            <Alert
                severity="info"
                sx={{ width: "100%",marginLeft: "auto", marginRight: "auto",marginTop: "1rem", marginBottom: "1rem" }}
                action={
                    <>
                        <Button color="inherit" size="small" onClick={onClickAction}>
                            ACTION
                        </Button>
                        <IconButton
                            aria-label="close"
                            color="inherit"
                            size="small"

                        >
                            <CloseIcon fontSize="inherit" />
                        </IconButton>
                    </>
                }
            >
                <AlertTitle>{text}</AlertTitle>
                {title}
            </Alert>

        </>
    );
}

