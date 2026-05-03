import React, { useState } from 'react';
import "./Auth.css";

function Login() {
  // Define relevant state variables for login form
  //Define state variable value to store
  //name of the value and then the updater of the value = useState (the initial value empty string)
  const[email, setEmail] = useState("");
  //now for password
  const [password, setPassword]= useState("");

  //now we need ano
  const handleSubmit = (e) => {
    // Implement logic to print it on console and success on alert
//in here we just update what we need
  e.preventDefault(); //to prevent refreshing on all the webpage because old webpages use the refresh
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    window.alert("Success");
  };

  //we need email and password input fields, and a submit button
  //for attributes we use camelCase in react, so for example instead of "class" we use "className"
  //onclick (HTML ) is now onClick (JSX)
  return (
    <div className="auth-container">
      <div className="auth-box">
      {/* Create a Login form */}
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input placeholder='Password' type="password" onChange={(e) => setPassword(e.target.value)}/> 
        <button>Submit</button>
      </form>
      </div>
    </div>
  );
}

export default Login;