from django.shortcuts import render
import os
from rest_framework.response import Response
from rest_framework import status
from rest_framework.views import APIView
from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes
import stripe
import logging
from payments.models import Payment
from .serializers import PaymentSerializer


from rest_framework.permissions import IsAuthenticated

logger = logging.getLogger(__name__)

# Set your Stripe secret key

stripe.api_key = os.getenv('STRIPE_SECRET_KEY')

@api_view(['POST'])
def test_payment(request):
    try:
        test_payment_intent = stripe.PaymentIntent.create(
            amount=1000, 
            currency='pln',
            payment_method_types=['card'],
            receipt_email='test@example.com'
        )
        return Response(status=status.HTTP_200_OK, data=test_payment_intent)
    except stripe.error.StripeError as e:
        logger.error(f"Stripe error: {str(e)}")
        return Response({
            'error': str(e)
        }, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        logger.error(f"Unexpected error: {str(e)}")
        return Response({
            'error': 'An unexpected error occurred'
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)




class SaveStripeInfoView(APIView):
  
    def post(self, request):
          user = request.user
          data = request.data
          email = data.get('email')
          payment_method_id = data.get('payment_method_id')
          
          # Validate required fields
          if not email:
              return Response({
                  'error': 'Email is required'
              }, status=status.HTTP_400_BAD_REQUEST)
              
          if not payment_method_id:
              return Response({
                  'error': 'Payment method ID is required'
              }, status=status.HTTP_400_BAD_REQUEST)
          
          logger.info(f"Creating customer for email: {email} with payment method: {payment_method_id}")
          
          # Create customer with payment method
          customer = stripe.Customer.create(
              email=email,
              payment_method=payment_method_id
          )
          
          # Attach the payment method to the customer
          stripe.PaymentMethod.attach(
              payment_method_id,
              customer=customer.id,
          )
          Payment.objects.create(
              user = user,
              payment_id=payment_method_id,
              price=1000,
              status='success',

          )
          
          logger.info(f"Successfully created customer: {customer.id}")
          
          return Response({
              'message': 'Payment method saved successfully',
              'data': {
                  'customer_id': customer.id,
                  'payment_method_id': payment_method_id
              }
          }, status=status.HTTP_200_OK)
        
class PaymentHistoryView(generics.ListAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.user_type == 'gym_owner':
            return Payment.objects.all().order_by('-created_at') 
        return Payment.objects.filter(user=user).order_by('-created_at')