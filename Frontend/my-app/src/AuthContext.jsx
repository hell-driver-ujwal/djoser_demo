import { createContext,  useEffect, useState  } from "react";

export const AuthContext = createContext(null);

export const  AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);

    useEffect(
        () =>{
            initialize();
        }, []);
    const initialize = async() =>{
        const token = localStorage.getItem('token');
        if (token){
            try{
                const userResponse=  await fetch('http://127.0.0.1:8000/auth/users/me/',
                    {
                        headers:{
                            'Authorization': `Token ${token}`,
                            'Content-Type': 'application/json',
                        }
                    });
            if (userResponse.ok){
                const  userData = await userResponse.json();
                setUser(userData);
            }
            else{
                // Token is invalis 
                // Here ! we could try refresh endpoint if jwt and storing the  refresh token
                localStorage.removeItem('token');
            }
        }
            catch(error){
                localStorage.removeItem('token');
            }
        }
    }
    const logout = async () =>{
        try{
            const response = await fetch('http://localhost:8000/auth/token/logout/',{
                method : "POST",
                headers:{
                    'Authorization': `Token ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                },
                })
        if(!response.ok){
            throw new Error('logout failed');
        }
        localStorage.removeItem('token');
        setUser(null);

        }
        catch(error){
            console.error('Logout failed ', error);
        }    

    }

    const login = async (username, password) =>{  
        try{
            const response = await fetch('http://localhost:8000/auth/token/login/',{
                method : "POST",
                headers:{
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({username,password})

                })
        if(!response.ok){
            throw new Error('Login failed');
        }

        const data = await response.json();
        if  (data.auth_token){
            localStorage.setItem('token', data.auth_token);
            // Fetch user details
            const userResponse = await fetch('http://localhost:8000/auth/users/me/',
                {
                    method:"GET",
                    headers:{
                        'Content-Type':'application/json',
                        'Authorization': `Token ${data.auth_token}`

                    },
                });
            if (!userResponse.ok){
                throw new Error('Failed to fetch user details');
            }
            const userData = await userResponse.json();
            setUser(userData)
            return true;
        }
        return false;
        }

        catch(error){
            console.error('Login failed', error);
            return false;
        }
    }

    return (
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}