import React from 'react';
import PostAddIcon from '@mui/icons-material/PostAdd';
import {Box, Button} from "@mui/material";
type MainButtonProps = {
    text?: string;   // optional
    btn?: "primary"|"secondary"|"success"|"warning"; // matches MUI Button variants
    icon?: React.ReactNode;
    onClick?: () => void;
};
function MainButton({text,btn,icon,onClick}:MainButtonProps  ) {
    return (
        <>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"center",marginTop:"50px",gap:"50px"}}>
                <Button variant={"contained"} color={btn ?? "primary"} onClick={onClick}>
                    {icon ?? <PostAddIcon />}
                    {text ?? "click"}
                </Button>
            </Box>

        </>
    );
}

export default MainButton;