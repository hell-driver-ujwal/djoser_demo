import { createContext, use, useState  } from "react";

export const AuthContext = createContext(null);

export const  AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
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

        console.log(data)
        return true ;
        }

        catch(error){
            console.error('Login failed', error);
            return false;
        }
    }

    return (
        <AuthContext.Provider value={{user, login}}>
            {children}
        </AuthContext.Provider>
    )
}