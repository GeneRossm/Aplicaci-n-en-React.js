import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [urlImagen, setUrlImagen] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null); 
  const [verCarritoDesplegable, setVerCarritoDesplegable] = useState(false);
  const [vistaActual, setVistaActual] = useState('dashboard'); // 'dashboard', 'detalle', 'pago'
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Datos de prueba por si la base de datos no responde a tiempo
  const productosRespaldo = [
    { id: 1, nombre: "Galaxy S26 Ultra", precio: 1299, stock: 15, descripcion: "Pantalla AMOLED y cámara de 200MP.", url_imagen: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500" },
    { id: 2, nombre: "Galaxy Watch8 40mm", precio: 349, stock: 8, descripcion: "Reloj inteligente con monitoreo de salud.", url_imagen: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500" },
    { id: 3, nombre: "AirPods Pro 3", precio: 249, stock: 4, descripcion: "Cancelación de ruido activa de última generación.", url_imagen: "https://images.unsplash.com/photo-1588449668338-d15168822471?w=500" }
  ];

  const cargarProductos = () => {
    fetch('http://localhost:5000/productos')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) setProductos(data);
        else setProductos(productosRespaldo);
      })
      .catch(() => setProductos(productosRespaldo));
  };

 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { 
    if (token) cargarProductos(); 
  }, [token]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim() === '' || password.trim() === '') {
      alert("Por favor, completa los campos para iniciar el sistema.");
      return;
    }
    localStorage.setItem('token', 'cyber-access-granted'); 
    setToken('cyber-access-granted');
    cargarProductos();
  };

  const handleLogout = () => {
    localStorage.removeItem('token'); 
    setToken(''); 
    setCarrito([]); 
    setProductoSeleccionado(null);
    setVistaActual('dashboard');
  };

  const agregarAlCarrito = (p, e) => {
    if (e) e.stopPropagation(); 
    if (p.stock <= 0) return alert("Producto agotado temporalmente");
    
    const existe = carrito.find(item => item.id === p.id);
    if (existe) {
      if (existe.cantidad >= p.stock) return alert("No puedes agregar más de lo que hay en stock");
      setCarrito(carrito.map(item => item.id === p.id ? { ...existe, cantidad: existe.cantidad + 1 } : item));
    } else {
      setCarrito([...carrito, { ...p, cantidad: 1 }]);
    }
    setVerCarritoDesplegable(true); // Desplegar automáticamente al añadir
  };

  // Eliminar una unidad o el producto por completo del carrito
  const eliminarDelCarrito = (id) => {
    const existe = carrito.find(item => item.id === id);
    if (existe.cantidad > 1) {
      setCarrito(carrito.map(item => item.id === id ? { ...existe, cantidad: existe.cantidad - 1 } : item));
    } else {
      setCarrito(carrito.filter(item => item.id !== id));
    }
  };

  const handleAgregarProducto = (e) => {
    e.preventDefault();
    if (!nombre || !precio || !stock) return alert("Nombre, Precio y Stock son obligatorios");
    const nuevoProducto = { id: Date.now(), nombre, precio: parseFloat(precio), stock: parseInt(stock), descripcion, url_imagen: urlImagen };
    setProductos([...productos, nuevoProducto]);
    setNombre(''); setPrecio(''); setStock(''); setDescripcion(''); setUrlImagen('');
    alert("¡Producto registrado en la vista actual!");
  };

  const finalizarCompra = (e) => {
    e.preventDefault();
    alert("💳 ¡COMPRA PROCESADA CON ÉXITO! Tu orden está en camino.");
    setCarrito([]); 
    setVistaActual('dashboard'); 
  };

  const totalModelos = productos.length;
  const totalStockGral = productos.reduce((acc, p) => acc + (parseInt(p.stock) || 0), 0);
  const valorTotal = productos.reduce((acc, p) => acc + (Number(p.precio) * (parseInt(p.stock) || 0)), 0);
  const totalPagar = carrito.reduce((acc, item) => acc + (Number(item.precio) * item.cantidad), 0);

  if (!token) {
    return (
      <div className="auth-container">
        <form className="auth-card" onSubmit={handleLogin}>
          <h2>Control de Acceso</h2>
          <input className="input-neon" type="email" placeholder="Introduce tu Email" onChange={e => setEmail(e.target.value)} required />
          <input className="input-neon" type="password" placeholder="Introduce tu Password" onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="btn-neon-pink-submit">Iniciar Sistema</button>
        </form>
      </div>
    );
  }

  // 📄 RENDERS CONDICIONALES PARA LAS PÁGINAS COMPLETAS
  return (
    <div className="dashboard-fullscreen">
      {/* Encabezado Común */}
      <header className="panel-header">
        <h1 onClick={() => setVistaActual('dashboard')} style={{cursor: 'pointer'}}>Fastech</h1>
        <div className="header-actions">
          <div className="cart-badge-btn" onClick={() => setVerCarritoDesplegable(!verCarritoDesplegable)}>
            🛒 Carrito ({carrito.reduce((sum, item) => sum + item.cantidad, 0)})
          </div>
          <button className="btn-neon-logout" onClick={handleLogout}>Cerrar Sesión</button>
        </div>
      </header>

      {/* 🛍️ APARTADO DESPLEGABLE LATERAL BONITO (CART SIDEBAR) */}
      <div className={`cart-sidebar ${verCarritoDesplegable ? 'active' : ''}`}>
        <div className="sidebar-cart-header">
          <h3>Tu Carrito </h3>
          <button className="btn-close-sidebar" onClick={() => setVerCarritoDesplegable(false)}>×</button>
        </div>
        <div className="sidebar-cart-content">
          {carrito.length === 0 ? (
            <p className="cart-empty-text">El carrito está vacío.</p>
          ) : (
            carrito.map(item => (
              <div key={item.id} className="cart-sidebar-item">
                <img src={item.url_imagen || "https://via.placeholder.com/50"} alt={item.nombre} />
                <div className="item-details">
                  <h5>{item.nombre}</h5>
                  <p>${Number(item.precio).toLocaleString()} x {item.cantidad}</p>
                </div>
                <button className="btn-remove-item" onClick={() => eliminarDelCarrito(item.id)} title="Quitar uno">🗑️</button>
              </div>
            ))
          )}
        </div>
        {carrito.length > 0 && (
          <div className="sidebar-cart-footer">
            <div className="cart-total-row">
              <span>Total:</span>
              <strong>${totalPagar.toLocaleString()}</strong>
            </div>
            <button className="btn-neon-pink width-100" onClick={() => { setVistaActual('pago'); setVerCarritoDesplegable(false); }}>
              Proceder al Pago 💳
            </button>
          </div>
        )}
      </div>

      {/* PÁGINA 1: DASHBOARD PRINCIPAL */}
      {vistaActual === 'dashboard' && (
        <>
          <section className="stats-grid">
            <div className="stat-card"><p>Modelos</p><h3>{totalModelos}</h3></div>
            <div className="stat-card blue-neon"><p>Stock Total</p><h3>{totalStockGral} u.</h3></div>
            <div className="stat-card green-neon"><p>Valor Total</p><h3>${valorTotal.toLocaleString()}</h3></div>
          </section>

          <div className="main-workspace">
            <form className="sidebar-form" onSubmit={handleAgregarProducto}>
              <h3>Registrar Artículo</h3>
              <input className="input-neon" placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
              <input className="input-neon" placeholder="Precio" value={precio} onChange={e => setPrecio(e.target.value)} />
              <input className="input-neon" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} />
              <input className="input-neon" placeholder="Descripción" value={descripcion} onChange={e => setDescripcion(e.target.value)} />
              <input className="input-neon" placeholder="URL Imagen" value={urlImagen} onChange={e => setUrlImagen(e.target.value)} />
              <button type="submit" className="btn-neon-pink">Guardar en Sistema</button>
            </form>

            <div className="catalog-container">
              <input className="search-input" placeholder="🔍 Filtrar por nombre..." onChange={e => setBusqueda(e.target.value)} />
              <div className="catalog-grid">
                {productos.filter(p => p.nombre.toLowerCase().includes(busqueda.toLowerCase())).map(p => (
                  <div className="product-card" key={p.id} onClick={() => { setProductoSeleccionado(p); setVistaActual('detalle'); }}>
                    {p.stock <= 5 && p.stock > 0 && <span className="card-badge">¡Pocas unidades! 🔥</span>}
                    {p.stock === 0 && <span className="card-badgeSample agotado">Agotado ❌</span>}
                    <div className="card-image-wrapper"><img src={p.url_imagen || "https://via.placeholder.com/150"} alt={p.nombre} /></div>
                    <div className="card-content">
                      <h4>{p.nombre}</h4>
                      <div className="card-price-row">
                        <span className="price">${Number(p.precio).toLocaleString()}</span>
                        <span className="stock">Stock: {p.stock}</span>
                      </div>
                      <button className="btn-card-primary" onClick={(e) => agregarAlCarrito(p, e)} disabled={p.stock === 0}>
                        {p.stock === 0 ? "Agotado" : "Añadir 🛒"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* PÁGINA 2: DETALLE DEL PRODUCTO SELECCIONADO */}
      {vistaActual === 'detalle' && productoSeleccionado && (
        <div className="product-detail-page">
          <button className="btn-back-catalog" onClick={() => setVistaActual('dashboard')}>⬅ Volver al Catálogo</button>
          <div className="ubuy-layout-container">
            <div className="ubuy-image-gallery"><img src={productoSeleccionado.url_imagen} alt={productoSeleccionado.nombre} /></div>
            <div className="ubuy-info-sidebar">
              <h2>{productoSeleccionado.nombre}</h2>
              <div className="ubuy-price-box">${Number(productoSeleccionado.precio).toLocaleString()}</div>
              <p>Disponibles: <strong>{productoSeleccionado.stock} unidades</strong></p>
              <p className="ubuy-description">{productoSeleccionado.descripcion}</p>
              <div className="detail-action-buttons">
                <button className="btn-ubuy-buy" onClick={() => agregarAlCarrito(productoSeleccionado)} disabled={productoSeleccionado.stock === 0}>
                  {productoSeleccionado.stock === 0 ? "PRODUCTO AGOTADO" : "AÑADIR AL CARRITO 🛒"}
                </button>
                <button className="btn-neon-blue-direct" onClick={() => { agregarAlCarrito(productoSeleccionado); setVistaActual('pago'); }} disabled={productoSeleccionado.stock === 0}>
                  COMPRAR AHORA DIRECTO ⚡
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PÁGINA 3: PÁGINA COMPLETA DE PASARELA DE PAGO ESTILIZADA */}
      {vistaActual === 'pago' && (
        <div className="checkout-page-container">
          <button className="btn-back-catalog" onClick={() => setVistaActual('dashboard')}>⬅ Cancelar e Ir al Tablero</button>
          <div className="checkout-grid-layout">
            
            {/* Lado izquierdo: Formulario de pago */}
            <form className="payment-form-card" onSubmit={finalizarCompra}>
              <h2>🔒 Proceso de Pago</h2>
              <p className="subtitle-checkout">Introduce tus datos bancarios simulados para completar la transacción.</p>
              
              <label>Nombre del Titular</label>
              <input className="input-neon" placeholder="Abigail Rosales" required />
              
              <label>Número de Tarjeta</label>
              <input className="input-neon" placeholder="4152 •••• •••• 9841" maxLength="16" required />
              
              <div className="form-row">
                <div>
                  <label>Expiración</label>
                  <input className="input-neon" placeholder="MM/AA" maxLength="5" required />
                </div>
                <div>
                  <label>CVC / CVV</label>
                  <input className="input-neon" placeholder="123" maxLength="3" required />
                </div>
              </div>
              
              <button type="submit" className="btn-pay-finalize">AUTORIZAR Y PAGAR ${totalPagar.toLocaleString()}</button>
            </form>

            {/* Lado derecho: Resumen global de la factura */}
            <div className="invoice-summary-card">
              <h3>Resumen de Pedido</h3>
              <div className="invoice-items-list">
                {carrito.map(item => (
                  <div key={item.id} className="invoice-item-row">
                    <span className="invoice-item-name">{item.nombre} <strong>(x{item.cantidad})</strong></span>
                    <span className="invoice-item-price">${(Number(item.precio) * item.cantidad).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <hr className="divider-neon" />
              <div className="invoice-total-final">
                <span>Total Completo:</span>
                <span className="final-price-neon">${totalPagar.toLocaleString()}</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;