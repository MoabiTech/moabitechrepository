import React, { createContext, useContext, useState, useEffect } from 'react'
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { auth, db } from '../services/firebase'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          setUser(user)
          // Fetch user role from Firestore
          const userDoc = await getDoc(doc(db, 'users', user.uid))
          if (userDoc.exists()) {
            setUserRole(userDoc.data().role)
          } else {
            console.warn('User document not found in Firestore')
          }
        } else {
          setUser(null)
          setUserRole(null)
        }
      } catch (error) {
        console.error('Error in auth state change:', error)
        setError('Authentication error: ' + error.message)
      } finally {
        setLoading(false)
      }
    })

    return unsubscribe
  }, [])

  const register = async (email, password, role, additionalData) => {
    try {
      setError('')
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredential.user

      // Save user data to Firestore
      await setDoc(doc(db, 'users', user.uid), {
        email,
        role,
        ...additionalData,
        createdAt: new Date(),
        approved: role !== 'company' // Auto-approve non-company users
      })

      setUserRole(role)
      return user
    } catch (error) {
      setError('Registration failed: ' + error.message)
      throw error
    }
  }

  const login = async (email, password) => {
    try {
      setError('')
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      const user = userCredential.user
      
      // Fetch user role
      const userDoc = await getDoc(doc(db, 'users', user.uid))
      if (userDoc.exists()) {
        setUserRole(userDoc.data().role)
      }
      
      return user
    } catch (error) {
      setError('Login failed: ' + error.message)
      throw error
    }
  }

  const logout = async () => {
    try {
      setError('')
      await signOut(auth)
      setUser(null)
      setUserRole(null)
    } catch (error) {
      setError('Logout failed: ' + error.message)
      throw error
    }
  }

  const clearError = () => setError('')

  const value = {
    user,
    userRole,
    error,
    register,
    login,
    logout,
    clearError
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}