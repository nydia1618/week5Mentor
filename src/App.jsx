//this is the root component
//it is single page application, so we will render all the components here
//2. Use a state variable currentPage (via useState) to track the active page.
import { useState } from "react";
import "./App.css"
//import header component
//1. Import and render the <Header /> component.
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Login from "./pages/Auth/Login.jsx";
import Register from './pages/Auth/Register.jsx';
import ResetPassword from "./pages/Auth/ResetPassword.jsx";

function App() {
//2. Use a state variable currentPage (via useState) to track the active page.
  const [currentPage, setCurrentPAge] = useState("login");

  function renderPage(pageName){
    if(pageName === 'register'){
      return<Register />
    }else if (pageName === "reset password"){
      return <ResetPassword/>;
    }else{
      return <Login />;
    }
  }
  return (
    <div className="app-layout">
     {/* Heater and set the prop 
     </> is the component being passed. 
     3. Pass setCurrentPage to Header via onNavigate.*/}
     <Header onNavigate = {(value) => setCurrentPAge(value)} />
        {currentPage === 'login'?<Login/> : <Register/>}
                {/*4. Conditionally render components based on the currentPage value:
                "login" → render <Login />
                "register" → render <Register /> (already implemented) 
                we used a terniary operator */}
      {/* Now the footer
      5. Render the <Footer /> component at the bottom of the layout.*/}
      <Footer/>
    </div>
  );
}

export default App;
