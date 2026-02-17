from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser,Profile

class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ('User Type', {'fields': ('user_type',)}),
    )

admin.site.register(Profile)
