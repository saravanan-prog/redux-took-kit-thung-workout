import { memo } from "react";

export default memo( function Display(
    {
        count,
        
    }
){
      console.log("Display Component is rendering....")

    return <div>
          <h3> Display Component  </h3>
         
         
    </div>
} )