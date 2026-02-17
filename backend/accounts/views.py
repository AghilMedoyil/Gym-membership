from django.shortcuts import render
from rest_framework import generics,viewsets
from django.contrib.auth.models import User

from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import MyTokenObtainPairSerializer

from .serializers import RegisterSerializer,UserSummarySerializer,ProfileSerializer
from .models import CustomUser,Profile

class RegisterView(generics.CreateAPIView):
    queryset = CustomUser.objects.all()
    serializer_class = RegisterSerializer



class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

class UserListView(generics.ListAPIView):
    queryset = CustomUser.objects.all()
    serializer_class = UserSummarySerializer

class ProfileView(generics.ListCreateAPIView,generics.UpdateAPIView):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
