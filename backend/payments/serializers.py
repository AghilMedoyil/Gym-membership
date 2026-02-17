from rest_framework import serializers
from .models import Payment
from accounts.models import CustomUser
from accounts.serializers import UserSummarySerializer




class PaymentSerializer(serializers.ModelSerializer):
    user = UserSummarySerializer(read_only=True)
    class Meta:
        model = Payment
        fields = ['id','user', 'price', 'status', 'created_at']
