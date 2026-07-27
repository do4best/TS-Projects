'use client'
import React, { useState } from "react";
import { Alert, AlertTitle, Button, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function Popup() {
    const [open, setOpen] = useState(true);

    if (!open) return null;
    return (
        <>

            <Alert
                severity="info"
                sx={{ width: "100%" }}
                action={
                    <>
                        <Button color="inherit" size="small" onClick={() => alert("Button clicked!")}>
                            ACTION
                        </Button>
                        <IconButton
                            aria-label="close"
                            color="inherit"
                            size="small"
                            onClick={() => setOpen(false)}
                        >
                            <CloseIcon fontSize="inherit" />
                        </IconButton>
                    </>
                }
            >
                <AlertTitle>Notice</AlertTitle>
                This is a full‑width alert with a button and a close icon.
            </Alert>

        </>
    );
}

