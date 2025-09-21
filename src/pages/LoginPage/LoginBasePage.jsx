import { Formik } from "formik";
import LoginForm from "./LoginForm";
import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export default function LoginBasePage( { formType }){

    const LoginInitalValues = {
        userName : ''
    }
     const token = localStorage.getItem('token') ? "true" : "false"
     const navigate = useNavigate()

    useEffect(()=>{

        if(token == 'true')
            navigate("/dashboard")
        else 
            navigate("/login" )

    },[])

    



    
    return <div>
          <Formik
             initialValues = { LoginInitalValues}

             validate={(formValues)=>{
                    console.log("form values======>",formValues)
             }}
             onSubmit={(formValues)=>{
                console.log("FormSubmit =====>",formValues)
             }}
           >
              {({values,
                 errors,
                 touched,
                 handleBlur,
                 handleSubmit,
                 handleChange
              }) => (
                
                    <LoginForm 
                        
                        handleSubmit = {handleSubmit}
                        handleChange = {handleChange}
                    />


              )}
          </Formik>
    </div>
}