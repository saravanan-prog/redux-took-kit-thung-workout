export default function LoginForm({
            values,
           
             handleSubmit,
             handleChange
}){

    return <div>
           <h1> LoginForm</h1>
           <form onSubmit = {handleSubmit}> 
               <div>
                   <label> User name</label>
                   <input type ="text" 
                   name = "userName"
                   onChange={handleChange}
                    />
               </div>
               <div>
                  <input type ="submit" />
               </div>
           </form>
    </div>
}