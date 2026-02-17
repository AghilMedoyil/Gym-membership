from django.urls import path,include
from accounts import views as UserViews
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView
from accounts import views as AccountViews

from payments import views as PaymentViews


urlpatterns = [
    path('users/', UserViews.UserListView.as_view(), name='user-list'),
    path('register/',UserViews.RegisterView.as_view()),
    path('profile/',UserViews.ProfileView.as_view()),
    path('profile/<int>',UserViews.ProfileView.as_view()),

    path('token/',AccountViews.MyTokenObtainPairView.as_view(),name='token_obtain_view'),
    path('token/refresh/',TokenRefreshView.as_view(),name='token_refresh_view'),
    path('payments/save-stripe-info/',PaymentViews.SaveStripeInfoView.as_view(), name='save_stripe_info'),
    path('payments/test-payment/',PaymentViews.test_payment, name='test_payment'),
    path('payments/history/',PaymentViews.PaymentHistoryView.as_view(), name='payment-history'),


]