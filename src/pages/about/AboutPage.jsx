import { useDispatch, useSelector } from "react-redux";
import CEODetails from "./CEODetails";
import CompanyInformation from "./CompanyInformation";
import { use, useEffect } from "react";
import { loginApi } from "./AboutSlice";


export default function AboutPage(){
   
   const aboutCounter =  useSelector((state) => console.log("state=====>",state))
   const dispatch = useDispatch()

   useEffect(()=>{
        dispatch(loginApi())

   },[])

    return <div>
          <h1> About Page - {aboutCounter} </h1>
        
        <h6> Company Information : </h6>
            <CompanyInformation/>
        <h5> CEO Details</h5>
            <CEODetails />
           

    </div>
}