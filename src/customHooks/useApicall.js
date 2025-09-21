import axios from "axios"
import { useEffect, useState } from "react"

export default function useApicall(url,method,requestData){

   const [apiResponse,setApiResponse] = useState(null)

   useEffect( ()=>{
      apiCalls()
      
                   
   },[])

   const apiCalls = async () => {
      if(method == 'GET'){
         let response  = axios.get(url)
                     .then((resp) => setApiResponse(resp?.data?.data))
      }
      else if(method == 'POST'){
         let response  = await axios.post(url,requestData)
         console.log("response :::",response)
         setApiResponse(response.data)
         
      }
   }

   return apiResponse
}