import { useState } from 'react';

export default function AlphaModaStore() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Buzo Pulsar Premium',
      price: '$129.900 COP',
      image: '/beish pulsar.jpg',
      gallery: ['/beish pulsar.jpg', '/1760134392BeFunky-collage.jpg'],
      description:
        'Buzo premium estilo Pulsar con diseño urbano exclusivo.',
    },
  ]);

  const [cart, setCart] = useState([]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: null,
    description: '',
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');

  const handleLogin = () => {
    if (loginEmail === 'angelmaxperez3@gmail.com') {
      setIsAdmin(true);
      alert('Bienvenido administrador');
    } else {
      alert('Correo no autorizado');
    }
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert('Producto agregado al carrito');
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      alert('Completa todos los campos del producto');
      return;
    }

    const imageUrl = URL.createObjectURL(newProduct.image);

    setProducts([
      ...products,
      {
        id: Date.now(),
        name: newProduct.name,
        price: newProduct.price,
        image: imageUrl,
        gallery: [imageUrl],
        description: newProduct.description,
      },
    ]);

    setNewProduct({
      name: '',
      price: '',
      image: null,
      description: '',
    });

    alert('Producto agregado correctamente');
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-black text-white p-6 sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black tracking-wide">ALPHA MODA</h1>
            <p className="text-gray-300 text-sm">
              Tienda Dropshipping Profesional
            </p>
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#inicio" className="hover:text-gray-300">
              Inicio
            </a>
            <a href="#productos" className="hover:text-gray-300">
              Productos
            </a>
            {isAdmin && (
              <a href="#admin" className="hover:text-gray-300">
                Panel Vendedor
              </a>
            )}
            <a href="#comprar" className="hover:text-gray-300">
              Comprar
            </a>
          </nav>
        </div>
      </header>

      <section
        id="inicio"
        className="relative h-[550px] flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1600&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Moda"
        />

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Vende Moda Con Tu Propia Tienda Online
          </h2>

          <p className="text-lg text-gray-200 mb-8">
            Comparte tu link en TikTok, Instagram y WhatsApp para recibir pedidos.
          </p>

          <a
            href="#productos"
            className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
          >
            Ver Productos
          </a>
        </div>
      </section>

      <section id="productos" className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black">Colección Pulsar</h2>
          <p className="text-gray-600 mt-2">
            Buzos premium disponibles con envío nacional.
          </p>
        </div>

        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2 gap-10 p-8">
          {products.map((product) => (
            <>
              <div>
                <img
                  src={product.gallery[0]}
                  alt={product.name}
                  className="w-full rounded-3xl object-cover"
                />

                <div className="grid grid-cols-2 gap-4 mt-4">
                  {product.gallery.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt="preview"
                      className="rounded-2xl h-44 w-full object-cover border"
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-green-600 font-bold mb-2">
                  Envío gratis a toda Colombia
                </p>

                <h3 className="text-5xl font-black mb-4">
                  {product.name}
                </h3>

                <p className="text-4xl font-black mb-6">
                  {product.price}
                </p>

                <p className="text-gray-600 text-lg mb-8">
                  {product.description}
                </p>

                <div className="bg-gray-100 rounded-3xl p-6 mb-6">
                  <h4 className="text-xl font-bold mb-4">
                    Detalles del producto
                  </h4>

                  <ul className="space-y-3 text-gray-700">
                    <li>✔️ Tela premium suave</li>
                    <li>✔️ Diseño exclusivo Pulsar</li>
                    <li>✔️ Estilo urbano moderno</li>
                    <li>✔️ Contra entrega disponible</li>
                  </ul>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 bg-yellow-400 py-4 rounded-2xl font-black text-lg hover:scale-105 transition"
                  >
                    Agregar al carrito
                  </button>

                  <a
                    href="#comprar"
                    className="flex-1 text-center bg-black text-white py-4 rounded-2xl font-black text-lg hover:bg-gray-800 transition"
                  >
                    Comprar ahora
                  </a>
                </div>

                <div className="mt-6 bg-white border rounded-3xl p-5 shadow-sm">
                  <h4 className="font-black text-xl mb-3">
                    Carrito ({cart.length})
                  </h4>

                  {cart.length === 0 ? (
                    <p className="text-gray-500">
                      Tu carrito está vacío.
                    </p>
                  ) : (
                    cart.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between border-b py-2"
                      >
                        <span>{item.name}</span>
                        <span>{item.price}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          ))}
        </div>
      </section>

      <section className="bg-black text-white py-20 px-6">
        <div className="max-w-3xl mx-auto bg-white text-black rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-black mb-3">
              Acceso Vendedor
            </h2>
            <p className="text-gray-600">
              Solo el administrador puede entrar al panel de vendedor.
            </p>
          </div>

          {!isAdmin ? (
            <div className="grid gap-5">
              <input
                type="email"
                placeholder="Ingresa tu correo administrador"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="p-4 rounded-2xl border"
              />

              <button
                onClick={handleLogin}
                className="bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition"
              >
                Iniciar Sesión
              </button>
            </div>
          ) : (
            <div id="admin" className="mt-10">
              <div className="text-center mb-10">
                <h2 className="text-4xl font-black mb-3">
                  Panel de Vendedor
                </h2>
                <p className="text-gray-600">
                  Agrega productos fácilmente sin tocar código.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5">
                <input
                  type="text"
                  placeholder="Nombre del producto"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  className="p-4 rounded-2xl border"
                />

                <input
                  type="text"
                  placeholder="Precio"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: e.target.value })
                  }
                  className="p-4 rounded-2xl border"
                />

                <div>
                  <label className="font-bold block mb-2">
                    Subir imagen del producto
                  </label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        image: e.target.files[0],
                      })
                    }
                    className="p-4 rounded-2xl border w-full"
                  />
                </div>

                <textarea
                  placeholder="Descripción"
                  rows="4"
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      description: e.target.value,
                    })
                  }
                  className="p-4 rounded-2xl border"
                ></textarea>

                <button
                  onClick={addProduct}
                  className="bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition"
                >
                  Agregar Producto
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="comprar" className="py-20 px-6 bg-gray-100">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-black mb-3">Crear Orden</h2>
            <p className="text-gray-600">
              Ingrese un nombre válido y complete todos los campos.
            </p>
          </div>

          <form
            action="https://formsubmit.co/alphamoda66@gmail.com"
            method="POST"
            className="grid gap-5"
          >
            <input
              type="hidden"
              name="_subject"
              value="Nuevo pedido Alpha Moda"
            />

            <input
              type="hidden"
              name="_captcha"
              value="false"
            />

            <input
              type="text"
              name="nombre"
              placeholder="Nombres"
              required
              className="p-4 rounded-2xl border"
            />

            <input
              type="tel"
              name="telefono"
              placeholder="Número de teléfono (+57 🇨🇴)"
              required
              className="p-4 rounded-2xl border"
            />

            <input
              type="text"
              name="apellidos"
              placeholder="Apellidos"
              required
              className="p-4 rounded-2xl border"
            />

            <input
              type="text"
              name="departamento"
              placeholder="Departamento"
              required
              className="p-4 rounded-2xl border"
            />

            <input
              type="text"
              name="ciudad"
              placeholder="Ciudad"
              required
              className="p-4 rounded-2xl border"
            />

            <input
              type="text"
              name="direccion"
              placeholder="Dirección y complementos"
              required
              className="p-4 rounded-2xl border"
            />

            <input
              type="email"
              name="correo"
              placeholder="Correo electrónico"
              required
              className="p-4 rounded-2xl border"
            />

            <textarea
              name="pedido"
              rows="4"
              placeholder="Producto que deseas pedir"
              className="p-4 rounded-2xl border"
            ></textarea>

            <button
              type="submit"
              className="bg-black text-white py-4 rounded-2xl text-lg font-bold hover:bg-gray-800 transition"
            >
              Confirmar Pedido
            </button>
          </form>

          <div className="mt-10 bg-gray-100 rounded-3xl p-6 text-center">
            <h3 className="text-2xl font-bold mb-3">Contacto Directo</h3>

            <p className="mb-2">
              📞 WhatsApp: 3053387775
            </p>

            <p className="mb-5">
              📧 Correo: alphamoda66@gmail.com
            </p>

            <a
              href="https://www.instagram.com/alphamoda66/?hl=es"
              target="_blank"
              className="inline-block bg-pink-500 text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition mb-5"
            >
              Instagram @alphamoda66
            </a>

            <a
              href="https://wa.me/573053387775"
              target="_blank"
              className="inline-block bg-green-500 text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition"
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-8 text-center">
        <h3 className="text-3xl font-black mb-2">ALPHA MODA</h3>
        <p className="text-gray-400">
          © 2026 - Tu tienda online profesional de dropshipping.
        </p>
      </footer>
    </div>
  );
}
