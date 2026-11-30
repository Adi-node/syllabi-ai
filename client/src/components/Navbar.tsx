import { useAuth0 } from "@auth0/auth0-react";

function Navbar() {
    const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();
    function login (){
        try{
            loginWithRedirect({
                appState: {returnTo: '/dashboard'}
            })
        }catch(e){
            console.log(e);
        }
    }

  return (
    <nav>
        {!isAuthenticated ? (
            <button
                onClick={login}
            >
                Get Started / Log In
            </button>
        ) : (
            <>
                <span>Hi, {user?.name}</span>
                <button onClick={() => logout({
                        logoutParams: {returnTo: window.location.origin}
                    })}
                >
                    Log Out
                </button>
            </>
        )}
    </nav>
  )
}

export default Navbar
