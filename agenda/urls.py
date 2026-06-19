from django.urls import path
from . import views

urlpatterns = [
    path('api/choices/', views.choices),

    path('api/contactos/', views.contacto_list),
    path('api/contactos/crear/', views.contacto_create),
    path('api/contactos/<int:pk>/', views.contacto_detail),
    path('api/contactos/<int:pk>/actualizar/', views.contacto_update),
    path('api/contactos/<int:pk>/eliminar/', views.contacto_delete),

    path('api/contactos/<int:pk>/direccion/', views.direccion_save),

    path('api/contactos/<int:pk>/telefonos/crear/', views.telefono_create),
    path('api/contactos/<int:pk>/telefonos/<int:tel_pk>/eliminar/', views.telefono_delete),
]