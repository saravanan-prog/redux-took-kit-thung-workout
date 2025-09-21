import { Link,Navigate,Outlet, useNavigate } from "react-router-dom";

export default function HeaderComponent(){

    const navigate = useNavigate()

    const login = () => {
        navigate('/login')
    }
    const logOut = () => {
        console.log('logout clicked')
        localStorage.removeItem('token')
        navigate('/login')
    }


    const token = localStorage.getItem('token') ? "true" : "false"

    console.log("")

    return <div>
        <nav>
           <ul>
              <li>
                  <Link to="/home"> Home </Link>
              </li>
              <li>
                  <Link to="/about"> About </Link>
              </li>
              <li>
                  <Link to="/dashboard"> Dashboard </Link>
              </li>
           </ul>
        </nav>

        <div>
            { (token == "true") ? 
                <button onClick = { logOut }> Logout </button>
             :  
                <button onClick = {login} > Login </button>
            }
             
             
        </div>


        <Outlet/>
    </div>
  }