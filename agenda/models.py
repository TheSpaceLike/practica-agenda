from django.db import models

TIPO_TELEFONO = [
    ('Casa', 'Casa'),
    ('Teléfono móvil', 'Teléfono móvil'),
    ('Trabajo', 'Trabajo'),
    ('Otro', 'Otro'),
]

ESTADOS_MEXICO = [
    ('AGS', 'Aguascalientes'), ('BC', 'Baja California'), ('BCS', 'Baja California Sur'),
    ('CAMP', 'Campeche'), ('CHIS', 'Chiapas'), ('CHIH', 'Chihuahua'),
    ('CDMX', 'Ciudad de México'), ('COAH', 'Coahuila'), ('COL', 'Colima'),
    ('DGO', 'Durango'), ('GTO', 'Guanajuato'), ('GRO', 'Guerrero'),
    ('HGO', 'Hidalgo'), ('JAL', 'Jalisco'), ('MEX', 'Estado de México'),
    ('MICH', 'Michoacán'), ('MOR', 'Morelos'), ('NAY', 'Nayarit'),
    ('NL', 'Nuevo León'), ('OAX', 'Oaxaca'), ('PUE', 'Puebla'),
    ('QRO', 'Querétaro'), ('QROO', 'Quintana Roo'), ('SLP', 'San Luis Potosí'),
    ('SIN', 'Sinaloa'), ('SON', 'Sonora'), ('TAB', 'Tabasco'),
    ('TAMS', 'Tamaulipas'), ('TLAX', 'Tlaxcala'), ('VER', 'Veracruz'),
    ('YUC', 'Yucatán'), ('ZAC', 'Zacatecas'),
]


class Contacto(models.Model):
    nombre = models.CharField(max_length=100)
    apellidos = models.CharField(max_length=100)
    fotografia = models.ImageField(upload_to='fotos/', blank=True, null=True)
    fecha_nacio = models.DateField(blank=True, null=True)

    def __str__(self):
        return f"{self.nombre} {self.apellidos}"

    class Meta:
        ordering = ['apellidos', 'nombre']


class Direccion(models.Model):
    contacto = models.OneToOneField(Contacto, on_delete=models.CASCADE, related_name='direccion')
    calle = models.CharField(max_length=200)
    numero_exterior = models.CharField(max_length=20)
    numero_interior = models.CharField(max_length=20, blank=True, null=True)
    colonia = models.CharField(max_length=100)
    municipio = models.CharField(max_length=100)
    estado = models.CharField(max_length=10, choices=ESTADOS_MEXICO)
    referencias = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.calle} {self.numero_exterior}, {self.colonia}"


class Telefono(models.Model):
    contacto = models.ForeignKey(Contacto, on_delete=models.CASCADE, related_name='telefonos')
    tipo = models.CharField(max_length=20, choices=TIPO_TELEFONO)
    alias = models.CharField(max_length=50)
    numero = models.CharField(max_length=20)

    def __str__(self):
        return f"{self.alias}: {self.numero}"
