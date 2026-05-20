# Fastech - Sistema de Gestión de Inventario y Ventas 🚀

Este proyecto es una aplicación web full-stack de estilo cyberpunk diseñada para la gestión automatizada de inventario de productos tecnológicos y simulación de pasarela de pagos seguros.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React (JavaScript, HTML5, CSS3 con efectos Neon/Cyberpunk).
* **Backend:** Node.js con Express.
* **Base de Datos:** MariaDB / MySQL.
* **Control de Versiones:** Git y GitHub.

---

## 📋 Características del Sistema

* **Control de Acceso (Login):** Autenticación de usuarios interactiva conectada a la base de datos.
* **Dashboard de Estadísticas:** Visualización en tiempo real del total de modelos, stock general y valor monetario del inventario.
* **Gestión de Inventario (CRUD):** * Registro de nuevos artículos con validaciones completas.
  * Eliminación interactiva de productos directamente desde la interfaz.
* **Carrito de Compras:** Añadido dinámico, control de stock disponible por producto y cálculo automático de totales.
* **Pasarela de Pago:** Simulación de facturación y procesamiento seguro de transferencias bancarias.

---

## 📸 Vista Previa del Sistema (Capturas de la Aplicación)

### 1. Control de Acceso (Login)
Interfaz de autenticación para el ingreso seguro de usuarios registrados en la base de datos de MariaDB.
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b21dbd76-449a-4cf1-a7ff-e1a8480dd4ec" />


### 2. Dashboard e Interfaz Principal de Usuario
Catálogo interactivo corriendo en el entorno local. Cuenta con una estética moderna e incluye un sistema de filtrado/búsqueda en tiempo real, panel de registro de artículos y tarjetas dinámicas que cambian su estado visual (con insignias como `¡Pocas unidades!` o `Agotado`) dependiendo del stock real.
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/946b2725-440d-4c12-b927-22cc0fcec1c4" />


### 3. Módulo del Carrito de Compras Integrado
Apartado lateral desplegable estéticamente optimizado que permite al usuario gestionar sus productos en tiempo real, ofreciendo la opción de eliminar artículos individualmente y calculando el importe total de forma automática mediante acumuladores dinámicos.
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/7c654ea2-a408-4322-9695-82642fbaf1be" />


### 4. Pasarela Segura de Pago (Checkout)
Al avanzar en el flujo, la aplicación oculta el catálogo principal para renderizar una vista de pantalla completa dedicada a la facturación. Incluye un formulario interactivo para la captura de datos bancarios simulados y un desglose final de la factura con formato de moneda profesional.
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/81dc63de-5693-4471-8e67-88d9aa3b4a50" />


---

## 🚀 Instrucciones de Instalación y Uso

### 1. Requisitos Previos
Tener instalado Node.js, npm y el servicio de MariaDB corriendo localmente.

### 2. Configurar la Base de Datos
Ingresa al prompt de MariaDB y ejecuta el siguiente script para montar la base de datos del sistema:

```sql
CREATE DATABASE fastech_db;
USE fastech_db;

CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL,
    descripcion TEXT,
    url_imagen TEXT
);

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL
);
