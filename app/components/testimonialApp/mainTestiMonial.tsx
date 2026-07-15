'use client'
import React, {useEffect} from 'react';
import MainTitle from "@/app/components/ESignature/MainTitle";
import MainButton from "@/app/components/testimonialApp/mainButton";
import {Box} from "@mui/material";
import PersonIcon from '@mui/icons-material/Person';
import ModeCommentIcon from '@mui/icons-material/ModeComment';
function MainTestiMonial() {
    const [Testimonial,setTestimonial]=React.useState<string>("posts")
    type Item = { id: number; title: string;name:string, body: string };
    const [items,setItems]=React.useState<Item[]>([])

     useEffect( ()=>{
          fetch(`https://jsonplaceholder.typicode.com/${Testimonial}`).then(res=>res.json())
            .then((json)=>setItems(json)
        )
     },[Testimonial])
    return (
        <>

        <MainTitle title={"Testimonial App"}/>
            <Box sx={{display:"flex",flexDirection:"row",justifyContent:"center",gap:"50px",marginTop:"80px"}}>
            <MainButton  btn={"primary"} icon={<PersonIcon />} text={"User"} onClick={()=>setTestimonial("users")}/>
            <MainButton btn={"success"} icon={<PersonIcon />} text={"Post"} onClick={()=>setTestimonial("posts")}/>
                <MainButton btn={"warning"} icon={<ModeCommentIcon />} text={"Comment"} onClick={()=>setTestimonial("comments")}/>
            </Box>
            <MainTitle title={!Testimonial?"Select Testimonial":Testimonial}/>
            <Box sx={{display:"flex",flexDirection:"column",gap:"50px",marginTop:"80px"}}>
                {items.map((item)=> (
                    <Box key={item.id} sx={{display: "flex", flexDirection: "column", gap: "50px"}}>
                        <MainTitle title={item.name}/>
                        <MainTitle title={item.title}/>
                        <MainTitle title={item.body}/>
                    </Box>
                ))}
            </Box>
        </>
    );
}

export default MainTestiMonial;