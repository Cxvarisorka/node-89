import { useState } from "react";
import { createContext } from "react";
import { useNavigate } from "react-router";

export const AuthContext = createContext();

const API_URL = 'http://localhost:3000';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    const login = async (data) => {
        try {
            const res = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({email: data.email, password: data.password})
            });

            const result = await res.json();

            if(!res.ok) {
                throw new Error(result.message);
            }

            setUser(result);
            alert("Succesfully signin!");
            navigate('/profile');
        } catch(err) {
            alert(err.message)
        }
    };
    
    const register = async (data) => {
        try {
            const res = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({email: data.email, password: data.password, fullname: data.fullname})
            });

            const result = await res.json();

            if(!res.ok) {
                throw new Error(result.message);
            }

            alert(result.message);
            navigate('/login');
        } catch(err) {
            console.log(err);
        }
    };

    return (
        <AuthContext.Provider value={{login, register, user}}>
            {children}
        </AuthContext.Provider>
    )
};