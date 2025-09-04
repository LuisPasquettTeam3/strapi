"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, X, Wrench, ShoppingCart, User, LogOut, Settings, UserCircle } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useAuth } from "@/contexts/auth-context"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { state: cartState } = useCart()
  const { state: authState, logout } = useAuth()

  return (
    <nav className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Wrench className="h-8 w-8 text-accent" />
              <span className="font-bold text-xl">AutoTaller Pro</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className="hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                Inicio
              </Link>
              <Link
                href="/servicios"
                className="hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Servicios
              </Link>
              <Link
                href="/productos"
                className="hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Productos
              </Link>
              <Link
                href="/nosotros"
                className="hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Nosotros
              </Link>
              <Link
                href="/contacto"
                className="hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Contacto
              </Link>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/carrito" className="hover:text-accent transition-colors relative">
              <ShoppingCart className="h-6 w-6" />
              {cartState.itemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent">
                  {cartState.itemCount}
                </Badge>
              )}
            </Link>

            {authState.isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:text-accent">
                    <UserCircle className="h-6 w-6 mr-2" />
                    {authState.user?.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center">
                      <Settings className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/perfil" className="flex items-center">
                      <User className="mr-2 h-4 w-4" />
                      Mi Perfil
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Cerrar Sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login" className="hover:text-accent">
                  <User className="h-6 w-6 mr-2" />
                  Iniciar Sesión
                </Link>
              </Button>
            )}

            <Button variant="secondary" size="sm" asChild>
              <Link href="/agendar">Agendar Cita</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:text-accent hover:bg-primary/80 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-primary/95">
            <Link href="/" className="hover:text-accent block px-3 py-2 rounded-md text-base font-medium">
              Inicio
            </Link>
            <Link href="/servicios" className="hover:text-accent block px-3 py-2 rounded-md text-base font-medium">
              Servicios
            </Link>
            <Link href="/productos" className="hover:text-accent block px-3 py-2 rounded-md text-base font-medium">
              Productos
            </Link>
            <Link href="/nosotros" className="hover:text-accent block px-3 py-2 rounded-md text-base font-medium">
              Nosotros
            </Link>
            <Link href="/contacto" className="hover:text-accent block px-3 py-2 rounded-md text-base font-medium">
              Contacto
            </Link>
            <div className="flex items-center space-x-4 px-3 py-2">
              <Link href="/carrito" className="hover:text-accent relative">
                <ShoppingCart className="h-6 w-6" />
                {cartState.itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent">
                    {cartState.itemCount}
                  </Badge>
                )}
              </Link>

              {authState.isAuthenticated ? (
                <div className="flex items-center space-x-2">
                  <Link href="/dashboard" className="hover:text-accent">
                    <Settings className="h-6 w-6" />
                  </Link>
                  <Button variant="ghost" size="sm" onClick={logout} className="text-destructive">
                    <LogOut className="h-6 w-6" />
                  </Button>
                </div>
              ) : (
                <Link href="/login" className="hover:text-accent">
                  <User className="h-6 w-6" />
                </Link>
              )}

              <Button variant="secondary" size="sm" asChild>
                <Link href="/agendar">Agendar Cita</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
