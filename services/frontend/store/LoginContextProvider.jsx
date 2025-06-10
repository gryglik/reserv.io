import { useState, createContext } from 'react';

export const LoginContext = createContext({
    userName: '',
    setUserName: () => { },
    userSurname: '',
    setUserSurname: () => { },
    isLoggedIn: false,
    setIsLoggedIn: () => { },
});

export default function LoginContextProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState('');
    const [userSurname, setUserSurname] = useState('');

    return <LoginContext.Provider value={{ isLoggedIn, setIsLoggedIn, userName, setUserName, userSurname, setUserSurname }}>
        {children}
    </LoginContext.Provider>;
}