import { useState, createContext, useEffect } from 'react';
//import { auth, db } from '../services/firebaseConnect';
//import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
//import { doc, getDoc, setDoc } from 'firebase/firestore'

import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import api from "../database/api.js"

export const AuthContext = createContext({});

function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();


  useEffect(() => {
    async function loadUser(){
      const storageUser = localStorage.getItem('@user')

      if(storageUser){
        setUser(JSON.parse(storageUser))
        setLoading(false);
      }
      setLoading(false);
    }

    loadUser();
  }, [])


  async function signIn(email, password){
    setLoadingAuth(true);

    const newUser = {
      email, 
      password,
    }

    await api.post("/users/login", newUser)
    .then(response => {
      const userLogin = response.data.user
      if (userLogin === null) {
        toast.error("Email ou senha inválidos!");
        setLoadingAuth(false);
        return;
      }
      setUser(userLogin);
      storageUser(userLogin);
      setLoadingAuth(true);
      toast.success("Seja bem-vindo de volta!")
      navigate("/students")
    })
     .catch((error) => {
      console.log(error);
      setLoadingAuth(false);
      toast.error("Ops algo deu errado!");
    }) 
    
  }


  // Cadastrar um novo user
  async function signUp(email, password, name){
    setLoadingAuth(true);

    const newUser = {
      email, 
      password, 
      name,
      avatarUrl: null
    }

    await api.post("/users", newUser)
    .then(response => {
      const newUser = response.data.user
      if (newUser == null) {
        toast.error("Email ou senha não conferem!");
        return;
      }
      setUser(newUser);
      storageUser(newUser);
      setLoadingAuth(false);
      toast.success("Seja bem-vindo ao sistema!")
      navigate("/students")
    })
    .catch((error) => {
      console.log(error);
      setLoadingAuth(false);
    })
  }


  function storageUser(data){
    localStorage.setItem('@user', JSON.stringify(data))
  }

  async function logout(){
    localStorage.removeItem('@user');
    setUser(null);
    setLoadingAuth(false);
  }

  return(
    <AuthContext.Provider 
      value={{
        signed: !!user,
        user,
        signIn,
        signUp,
        logout,
        loadingAuth,
        loading,
        storageUser,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;