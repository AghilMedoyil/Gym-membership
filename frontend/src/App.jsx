import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import {Elements} from '@stripe/react-stripe-js';
import {loadStripe} from "@stripe/stripe-js";
import CheckoutForm from "./components/CheckoutForm";
import AuthProvider from './AuthProvider.jsx'
import PaymentHistory from './components/PaymentHistory.jsx'
import Users from './components/Users.jsx'

const stripePromise = loadStripe('pk_test_51RUnwwRCAOEpWQqwnA1ugyzvx25fxwnLm1wiBkHmZFluaqUhWl6SninO8x6MP7aQXN4XyzcD8t44b8093q32oYhv00rbUxB24R');

const App = () => {
  return (
    <>
    <AuthProvider>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/payment/history' element={<PaymentHistory />} />
      <Route path='/users' element={<Users />} />

     <Route
          path='/payment'
          element={
            <Elements stripe={stripePromise}>
              <CheckoutForm />
            </Elements>
          }
        />
    </Routes>
    </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App