import React, { useState } from 'react'
import { auth, db } from '../services/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { collection, addDoc } from 'firebase/firestore'

const TestSetup = () => {
  const [status, setStatus] = useState('Ready to test...')
  const [loading, setLoading] = useState(false)

  const testFirebase = async () => {
    setLoading(true)
    setStatus('Testing Firebase connection...')
    
    try {
      // Test 1: Check if Firebase is initialized
      if (!auth || !db) {
        throw new Error('Firebase not initialized')
      }
      setStatus('✅ Firebase services loaded')

      // Test 2: Create a test user
      setStatus('Creating test user...')
      const testEmail = `test${Date.now()}@test.com`
      const testPassword = 'testpassword123'
      
      const userCredential = await createUserWithEmailAndPassword(auth, testEmail, testPassword)
      setStatus(`✅ User created: ${userCredential.user.uid}`)

      // Test 3: Write to Firestore
      setStatus('Testing Firestore write...')
      await addDoc(collection(db, 'test'), {
        message: 'Firestore is working!',
        timestamp: new Date(),
        userId: userCredential.user.uid
      })
      setStatus('✅ Firestore write successful!')

      setStatus('🎉 All tests passed! Your Firebase setup is correct.')

    } catch (error) {
      setStatus(`❌ Error: ${error.message}`)
      console.error('Test failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h4>Firebase Setup Test</h4>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <strong>Status:</strong> 
                <div className="alert alert-info mt-2">
                  {status}
                </div>
              </div>

              <button 
                className="btn btn-success btn-lg"
                onClick={testFirebase}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Testing...
                  </>
                ) : (
                  'Test Firebase Setup'
                )}
              </button>

              <div className="mt-4">
                <h5>Before Testing:</h5>
                <ul>
                  <li>✅ Copied correct Firebase config</li>
                  <li>✅ Enabled Authentication → Email/Password</li>
                  <li>✅ Created Firestore Database</li>
                  <li>✅ Using exact values from Firebase Console</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestSetup