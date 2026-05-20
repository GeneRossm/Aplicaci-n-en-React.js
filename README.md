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

## 🚀 Instrucciones de Instalación y Uso

### 1. Requisitos Previos
Tener instalado Node.js, npm y el servicio de MariaDB corriendo localmente.

### 2. Configurar la Base de Datos
Crea la base de datos e ingresa al prompt de MariaDB para crear las tablas necesarias:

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