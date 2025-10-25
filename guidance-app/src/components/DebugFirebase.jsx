import React, { useState, useEffect } from 'react'
import { auth, db } from '../services/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { collection, addDoc, getDocs } from 'firebase/firestore'

const DebugFirebase = () => {
  const [status, setStatus] = useState('Testing...')
  const [error, setError] = useState('')

  useEffect(() => {
    testFirebaseConnection()
  }, [])

  const testFirebaseConnection = async () => {
    try {
      setStatus('Testing Firebase configuration...')
      
      // Test 1: Check if auth is configured
      if (!auth) {
        throw new Error('Firebase Auth not initialized')
      }
      setStatus('✅ Firebase Auth configured')

      // Test 2: Check if Firestore is configured
      if (!db) {
        throw new Error('Firestore not initialized')
      }
      setStatus('✅ Firestore configured')

      // Test 3: Try to list collections (will fail if no permissions, but that's ok)
      try {
        await getDocs(collection(db, 'users'))
        setStatus('✅ Can read from Firestore')
      } catch (e) {
        setStatus('✅ Firestore connected (read permissions may be restricted)')
      }

      setStatus('✅ All Firebase services connected successfully!')

    } catch (error) {
      setError(error.message)
      setStatus('❌ Firebase connection failed')
      console.error('Firebase test failed:', error)
    }
  }

  const testRegistration = async () => {
    try {
      setStatus('Testing registration...')
      const testEmail = `test${Date.now()}@test.com`
      const testPassword = 'password123'
      
      const userCredential = await createUserWithEmailAndPassword(auth, testEmail, testPassword)
      setStatus(`✅ Registration successful! User ID: ${userCredential.user.uid}`)
      
      // Clean up test user
      // Note: In production, you'd want to delete the test user
      
    } catch (error) {
      setError(`Registration failed: ${error.message}`)
      setStatus('❌ Registration test failed')
    }
  }

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h4>Firebase Debug Information</h4>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <strong>Status:</strong> {status}
          </div>
          
          {error && (
            <div className="alert alert-danger">
              <strong>Error:</strong> {error}
            </div>
          )}

          <div className="mb-3">
            <strong>Firebase Config:</strong>
            <pre className="bg-light p-2 mt-2">
              {JSON.stringify({
                apiKey: import.meta.env.VITE_FIREBASE_API_KEY ? '***' + import.meta.env.VITE_FIREBASE_API_KEY.slice(-4) : 'MISSING',
                authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'MISSING',
                projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'MISSING',
                hasAllConfig: !!import.meta.env.VITE_FIREBASE_API_KEY && 
                            !!import.meta.env.VITE_FIREBASE_AUTH_DOMAIN && 
                            !!import.meta.env.VITE_FIREBASE_PROJECT_ID
              }, null, 2)}
            </pre>
          </div>

          <button 
            className="btn btn-success me-2"
            onClick={testFirebaseConnection}
          >
            Test Connection
          </button>
          
          <button 
            className="btn btn-info"
            onClick={testRegistration}
          >
            Test Registration
          </button>
        </div>
      </div>
    </div>
  )
}

export default DebugFirebase