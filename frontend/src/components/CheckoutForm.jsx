import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useState, useEffect } from "react";
import ApiService from "../api";
import { Link } from "react-router-dom";
import Header from "./Header";

const CheckoutForm = () => {
  const [error, setError] = useState(null);
  const [email, setEmail] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const stripe = useStripe();
  const elements = useElements();
  
  const handleChange = (event) => {
    if (event.error) {
      setError(event.error.message);
    } else {
      setError(null);
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!stripe || !elements) {
      setError('Stripe has not loaded yet. Please wait and try again.');
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      const card = elements.getElement(CardElement);
      
      if (!card) {
        throw new Error('Card element not found');
      }

      // Create payment method
      const { paymentMethod, error: stripeError } = await stripe.createPaymentMethod({
        type: 'card',
        card: card,
        billing_details: {
          email: email,
        },
      });

      if (stripeError) {
        setError(stripeError.message);
        return;
      }

      // Send to backend
      const requestData = {
        email, 
        payment_method_id: paymentMethod.id
      };

      
      
      const response = await ApiService.saveStripeInfo(requestData);
      
      console.log('Payment method saved successfully:', response.data);
      
      // Clear form data
      setEmail('');
      setSuccess(true);
      
      // Reset the form after a short delay to avoid element issues
      setTimeout(() => {
        try {
          const cardElement = elements.getElement(CardElement);
          if (cardElement) {
            cardElement.clear();
          }
        } catch (err) {
          // Ignore clear errors
          console.warn('Card clear warning:', err.message);
        }
      }, 100);
      
    } catch (error) {
      console.error('Error:', error);
      
      let errorMessage = 'An error occurred while processing your payment.';
      
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
    } finally {
      setProcessing(false);
    }
  };

  const resetForm = () => {
    setSuccess(false);
    setError(null);
    setEmail('');
    // The card will be cleared when the component re-renders
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  if (success) {
    return (
      <>
      <Header />
      <div className="stripe-form space-y-6 bg-white p-6 rounded-xl shadow-md max-w-md mx-auto">
        <div className="text-center">
          <div className="text-green-600 text-xl mb-2">✓</div>
          <h3 className="text-lg font-semibold text-gray-900">Success!</h3>
          <p className="text-gray-600 mt-2">Payment successfull.</p>
          <button
            onClick={resetForm}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
          >
            <Link to='/'>Go to home page</Link>
          </button>
        </div>
      </div>
      </>
    );
  }

  return (
    <>
    <Header/>
    <form onSubmit={handleSubmit} className="stripe-form space-y-6 bg-white p-6 rounded-xl shadow-md max-w-md mx-auto">
      <div className="form-row">
        <div className="payment-summary border border-gray-200 rounded-md p-4 mb-4 bg-gray-50">
  <h3 className="text-lg font-semibold text-gray-800 mb-2">Payment Summary</h3>
  <div className="flex justify-between text-gray-700">
    <span>Membership Fee</span>
    <span className="font-medium">₹1000</span>
  </div>
</div>
        
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        <input
          className="form-input w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          id="email"
          name="email"
          type="email"
          placeholder="jenny.rosen@example.com"
          required
          value={email}
          onChange={(event) => { setEmail(event.target.value) }}
        />
      </div>
      
      <div className="form-row">
        <label htmlFor="card-element" className="block text-sm font-medium text-gray-700 mb-1">
          Credit or debit card
        </label>
        <div className="border border-gray-300 rounded-md p-3 bg-white">
          <CardElement 
            id="card-element" 
            options={cardElementOptions}
            onChange={handleChange} 
          />
        </div>
        {error && (
          <div className="card-errors text-sm text-red-600 mt-2" role="alert">
            {error}
          </div>
        )}
      </div>
      
      <button
        type="submit"
        disabled={!stripe || !elements || processing}
        className="submit-btn w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2 px-4 rounded-md transition duration-200"
      >
        {processing ? 'Processing...' : 'Save Payment Method'}
      </button>
    </form>
    </>
  );
};

export default CheckoutForm;