import React from 'react';
import ReactDOM from 'react-dom/client';

class FirstProgram extends React.Component {

  constructor(){
    super()
    this.state = {
       name : 'Saravanan',
       age : 27
    }
  }

  render(){
    return <div>
        <h1>Name : {this.state?.name}</h1> 
        <button onClick = {()=> this.setState({name:'Rajesh'}) } > update name </button>

        <p> age : {this.state?.age}</p> 
        <button onClick = {()=> this.setState({age : 30})}> update age </button>
        
    </div>
  }
}








const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    <FirstProgram />


  </React.StrictMode>
);


