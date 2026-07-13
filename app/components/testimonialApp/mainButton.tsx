import React from 'react';
import {Box, Button} from "@mui/material";
type MainButtonProps = {
    text?: string;   // optional
    btn?: "primary"|"secondary"|"success"|"warning"; // matches MUI Button variants
};
function MainButton({text,btn}:MainButtonProps  ) {
    return (
        <>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:"50px",gap:"50px"}}>
                <Button variant={"contained"} color={btn ?? "primary"}>
                    {text ?? "click"}
                </Button>
            </Box>

        </>
    );
}

export default MainButton;