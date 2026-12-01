from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    class Meta:       #provides configuration for the serializer 
        model = Product #use the product model
        fields = '__all__'  #use all the fields