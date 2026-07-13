import Image from "next/image";
import {Typography} from "@mui/material";
import MaleComponent from "@/app/components/maleComponent";
import MainESignature from "@/app/components/ESignature/mainESignature";
import MainRandomizeColor from "@/app/components/randomizColor/mainRandomizeColor";
import MainTestiMonial from "@/app/components/testimonialApp/mainTestiMonial";

export default function Home() {
  return (
   <>
    {/* <Typography color={"secondary"}>Hello</Typography>*/}
    {/*<MainESignature/>*/}
    {/*   <MainRandomizeColor/>*/}
       <MainTestiMonial/>

   </>
  );
}
