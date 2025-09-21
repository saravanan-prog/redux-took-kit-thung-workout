import { useEffect, useState } from "react"
import useApicall from "../../customHooks/useApicall"

export default function TestPage(){
    
    const getResponse = useApicall("https://reqres.in/api/users?page=2","GET",null)
    const postResponse = useApicall("https://reqres.in/api/register","POST",
        {
            "email": "eve.holt@reqres.in",
            "password": "pistol"
        }

    )


    return <div>

        <h1> GET method </h1>
            {JSON.stringify(getResponse)}
        <h1> POST method </h1>
            {JSON.stringify(postResponse)}
          <h1> Test web Page  </h1>
    </div>
}