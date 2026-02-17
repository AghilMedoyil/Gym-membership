
from django.contrib.auth.models import AbstractUser
from django.db import models


class CustomUser(AbstractUser):
    USER_TYPE_CHOICES = (
        ('user', 'User'),
        ('gym_owner', 'Gym Owner'),
        ('admin', 'Admin'),
    )
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES, default='user')

    
class Profile(models.Model):
    name = models.CharField(max_length=28)
    course = models.CharField(max_length=28)
    fees = models.DecimalField(max_digits=10,decimal_places=2)
    age = models.DecimalField(max_digits=10,decimal_places=2)
    join_date = models.DateTimeField()

