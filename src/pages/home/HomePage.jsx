import homeDesign from './homepage.module.css'
import { useSelector, useDispatch } from 'react-redux'
import {  } from './homepageSlice'
import { getUsers,getProduct } from './homepageSlice'
import { useEffect, useState } from 'react'

export default function Homepage() {

const [pagenumber, setPagenumber] = useState(1)
const dispatch = useDispatch()

const selector = useSelector((state)=> console.log("state:::::",state))

   useEffect(()=>{
     dispatch(getUsers(pagenumber))
     dispatch(getProduct())



    
   },[pagenumber])



   

    return <div>
        <h1 className={homeDesign.home}> Home Page</h1>

        <button onClick={()=>setPagenumber(pagenumber + 1)}>Next Page</button>
    </div>
}