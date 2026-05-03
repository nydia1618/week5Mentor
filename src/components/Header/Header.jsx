import "./Header.css"

//On Reach you create functions  with Upper case(Header), and the components with camelCase(onNavigate)
function Header({ onNavigate }) {
  const isAuthenticated = false; // Dummy authentication variable. Will be eventually replaced with actual authentication logic.

  return (
    <header className="header">
      {/* Todo: Header Component */}
      <div>
        {/*1. Create a <Header /> component that displays Login, Register, and Logout buttons.*/}
        <button onClick={() => onNavigate('login')}>Login</button>
        {/*2.The header should receive a prop onNavigate from App.jsx to handle navigation.
        the onNavigate function */}
         <button onClick={() => onNavigate('reset Password')}>Resetpassword </button>
           <button onClick={() => onNavigate("register")}>Register</button>
        {isAuthenticated && ( 
             <button onClick={() => onNavigate("Logout")}>Logout</button>
        )}
                {/*3.isAuthenticated is just a dummy
                variable that will be eventually replaced with real
                authentication logic. For now, set it to false to show
                Login and Register buttons. If
                isAuthenticated is set to true in the code, the Logout button should be displayed.
                && is a conditional rendering */}
      </div>
    </header>
  );
}

export default Header;