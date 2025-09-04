"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { useCart } from "@/contexts/cart-context"
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CreditCard, Calendar } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function CarritoPage() {
  const { state, updateQuantity, removeItem, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  const handleQuantityChange = (id: number, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(id)
    } else {
      updateQuantity(id, newQuantity)
    }
  }

  const handleCheckout = async () => {
    setIsProcessing(true)
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Here you would integrate with Strapi to create the order
    alert("Pedido confirmado! Te contactaremos pronto para coordinar.")
    clearCart()
    setIsProcessing(false)
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">Tu carrito está vacío</h1>
            <p className="text-muted-foreground mb-8 max-w-md">
              Explora nuestros servicios y productos para encontrar lo que necesitas para tu vehículo
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild>
                <Link href="/servicios">Ver Servicios</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/productos">Ver Productos</Link>
              </Button>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    )
  }

  const services = state.items.filter((item) => item.type === "service")
  const products = state.items.filter((item) => item.type === "product")

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Carrito de Compras</h1>
                <p className="text-muted-foreground">
                  {state.itemCount} {state.itemCount === 1 ? "artículo" : "artículos"} en tu carrito
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/productos">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Seguir Comprando
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {/* Services Section */}
                {services.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center">
                      <Calendar className="mr-2 h-6 w-6 text-accent" />
                      Servicios Agendados
                    </h2>
                    <div className="space-y-4">
                      {services.map((item) => (
                        <Card key={`service-${item.id}`}>
                          <CardContent className="p-6">
                            <div className="flex items-center space-x-4">
                              <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                                <Calendar className="h-8 w-8 text-accent" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h3 className="font-semibold text-lg">{item.name}</h3>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeItem(item.id)}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                                <div className="flex items-center space-x-4 mt-2">
                                  <Badge variant="secondary">{item.category}</Badge>
                                  {item.duration && (
                                    <span className="text-sm text-muted-foreground">Duración: {item.duration}</span>
                                  )}
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                  <div className="flex items-center space-x-2">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                    >
                                      <Minus className="h-4 w-4" />
                                    </Button>
                                    <Input
                                      type="number"
                                      value={item.quantity}
                                      onChange={(e) =>
                                        handleQuantityChange(item.id, Number.parseInt(e.target.value) || 1)
                                      }
                                      className="w-16 text-center"
                                      min="1"
                                    />
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                    >
                                      <Plus className="h-4 w-4" />
                                    </Button>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-2xl font-bold text-accent">
                                      ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                    <div className="text-sm text-muted-foreground">${item.price} c/u</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Products Section */}
                {products.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4 flex items-center">
                      <ShoppingBag className="mr-2 h-6 w-6 text-accent" />
                      Productos
                    </h2>
                    <div className="space-y-4">
                      {products.map((item) => (
                        <Card key={`product-${item.id}`}>
                          <CardContent className="p-6">
                            <div className="flex items-center space-x-4">
                              <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                                <img
                                  src={item.image || "/placeholder.svg"}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h3 className="font-semibold text-lg">{item.name}</h3>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeItem(item.id)}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                                <div className="flex items-center space-x-4 mt-2">
                                  <Badge variant="secondary">{item.category}</Badge>
                                  {item.brand && <Badge variant="outline">{item.brand}</Badge>}
                                </div>
                                <div className="flex items-center justify-between mt-4">
                                  <div className="flex items-center space-x-2">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                    >
                                      <Minus className="h-4 w-4" />
                                    </Button>
                                    <Input
                                      type="number"
                                      value={item.quantity}
                                      onChange={(e) =>
                                        handleQuantityChange(item.id, Number.parseInt(e.target.value) || 1)
                                      }
                                      className="w-16 text-center"
                                      min="1"
                                    />
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                    >
                                      <Plus className="h-4 w-4" />
                                    </Button>
                                  </div>
                                  <div className="text-right">
                                    <div className="text-2xl font-bold text-accent">
                                      ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                    <div className="text-sm text-muted-foreground">${item.price} c/u</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Resumen del Pedido</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal ({state.itemCount} artículos)</span>
                        <span>${state.total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Envío</span>
                        <span className="text-green-600">Gratis</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Impuestos</span>
                        <span>${(state.total * 0.16).toFixed(2)}</span>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-accent">${(state.total * 1.16).toFixed(2)}</span>
                    </div>

                    <Button className="w-full" size="lg" onClick={handleCheckout} disabled={isProcessing}>
                      <CreditCard className="mr-2 h-5 w-5" />
                      {isProcessing ? "Procesando..." : "Confirmar Pedido"}
                    </Button>

                    <div className="text-center">
                      <Button variant="ghost" onClick={clearCart} className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Vaciar Carrito
                      </Button>
                    </div>

                    <div className="text-xs text-muted-foreground text-center">
                      Al confirmar tu pedido, nos pondremos en contacto contigo para coordinar la entrega y/o
                      instalación.
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
