from rest_framework import status
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Contacto, Direccion, Telefono, ESTADOS_MEXICO, TIPO_TELEFONO
from .serializers import (ContactoSerializer, ContactoListSerializer, DireccionSerializer, TelefonoSerializer)

@api_view(['GET'])
def choices(request):
    return Response({
        'estados': [{'value': v, 'label': l} for v, l in ESTADOS_MEXICO],
        'tipos_telefono': [{'value': v, 'label': l} for v, l in TIPO_TELEFONO],
    })

# ── Contactos ─────────────────────────────────────────────────────────────────

@api_view(['GET'])
def contacto_list(request):
    contactos = Contacto.objects.all()
    return Response(ContactoListSerializer(contactos, many=True, context={'request': request}).data)

@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def contacto_create(request):
    serializer = ContactoSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def contacto_detail(request, pk):
    contacto = get_object_or_404(Contacto, pk=pk)
    return Response(ContactoSerializer(contacto, context={'request': request}).data)

@api_view(['PATCH'])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def contacto_update(request, pk):
    contacto = get_object_or_404(Contacto, pk=pk)
    serializer = ContactoSerializer(contacto, data=request.data,
                                    partial=True, context={'request': request})
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
def contacto_delete(request, pk):
    contacto = get_object_or_404(Contacto, pk=pk)
    contacto.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)

# ── Dirección ─────────────────────────────────────────────────────────────────

@api_view(['POST', 'PUT'])
def direccion_save(request, pk):
    contacto = get_object_or_404(Contacto, pk=pk)
    try:
        direccion = contacto.direccion
        serializer = DireccionSerializer(direccion, data=request.data)
    except Direccion.DoesNotExist:
        direccion = None
        serializer = DireccionSerializer(data=request.data)

    if serializer.is_valid():
        # d = serializer.save(commit=False)
        # d.contacto = contacto
        # d.save()
        d = serializer.save(contacto=contacto)
        return Response(DireccionSerializer(d).data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# ── Teléfonos ─────────────────────────────────────────────────────────────────

@api_view(['POST'])
def telefono_create(request, pk):
    contacto = get_object_or_404(Contacto, pk=pk)
    serializer = TelefonoSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(contacto=contacto)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
def telefono_delete(request, pk, tel_pk):
    telefono = get_object_or_404(Telefono, pk=tel_pk, contacto_id=pk)
    telefono.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
