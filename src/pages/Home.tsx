import { Users, Package, ShoppingCart, Code } from 'lucide-react'

const Home = () => {
  const features = [
    {
      title: 'Gestión de Usuarios',
      description: 'CRUD completo para usuarios del sistema',
      icon: Users,
      href: '/users'
    },
    {
      title: 'Catálogo de Productos',
      description: 'Administración de productos y categorías',
      icon: Package,
      href: '/products'
    },
    {
      title: 'Sistema de Pedidos',
      description: 'Gestión de pedidos y estados',
      icon: ShoppingCart,
      href: '/orders'
    },
    {
      title: 'API REST',
      description: 'Backend con endpoints documentados',
      icon: Code,
      href: '/api-docs'
    }
  ]

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Bienvenido a la Prueba Técnica
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Esta es una aplicación full-stack que demuestra las capacidades de
          desarrollo con React, TypeScript y Node.js
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.title}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-center mb-4">
                <Icon className="w-8 h-8 text-blue-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          )
        })}
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-blue-900 mb-3">
          Instrucciones para Desarrolladores
        </h2>
        <div className="text-blue-800 space-y-2">
          <p>
            • Completa la implementación de los componentes faltantes
          </p>
          <p>
            • Conecta el frontend con el backend usando la API REST
          </p>
          <p>
            • Implementa validaciones y manejo de errores
          </p>
          <p>
            • Añade tests unitarios si es posible
          </p>
          <p>
            • Documenta cualquier uso de IA en tu proceso de desarrollo
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
