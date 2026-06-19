from rest_framework import serializers
from .models import Contacto, Direccion, Telefono


class TelefonoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Telefono
        fields = ['id', 'tipo', 'alias', 'numero']


class DireccionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Direccion
        fields = ['id', 'calle', 'numero_exterior', 'numero_interior',
                  'colonia', 'municipio', 'estado', 'referencias']


class ContactoListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contacto
        fields = ['id', 'nombre', 'apellidos', 'fecha_nacio', 'fotografia']


class ContactoSerializer(serializers.ModelSerializer):
    direccion = DireccionSerializer(read_only=True)
    telefonos = TelefonoSerializer(many=True, read_only=True)
    fotografia_url = serializers.SerializerMethodField()

    class Meta:
        model = Contacto
        fields = ['id', 'nombre', 'apellidos', 'fotografia', 'fotografia_url',
                  'fecha_nacio', 'direccion', 'telefonos']

    def get_fotografia_url(self, obj):
        if obj.fotografia:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.fotografia.url)
            return obj.fotografia.url
        return None