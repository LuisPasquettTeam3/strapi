const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN

// Types for Strapi responses
export interface StrapiResponse<T> {
  data: T
  meta: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

export interface StrapiItem {
  id: number
  attributes: any
}

export interface Service {
  id: number
  name: string
  description: string
  price: number
  duration: string
  category: string
  features: string[]
  image?: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  brand: string
  stock: number
  rating: number
  image?: string
}

export interface User {
  id: number
  username: string
  email: string
  role: "client" | "admin"
}

// API Service class
class StrapiService {
  private baseURL: string
  private token: string | undefined

  constructor() {
    this.baseURL = STRAPI_URL
    this.token = STRAPI_TOKEN
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}/api${endpoint}`
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  // Services API
  async getServices(): Promise<Service[]> {
    try {
      const response = await this.request<StrapiResponse<StrapiItem[]>>("/servicios?populate=*")
      return response.data.map((item) => ({
        id: item.id,
        name: item.attributes.name,
        description: item.attributes.description,
        price: item.attributes.price,
        duration: item.attributes.duration,
        category: item.attributes.category,
        features: item.attributes.features || [],
        image: item.attributes.image?.data?.attributes?.url,
      }))
    } catch (error) {
      console.error("Error fetching services:", error)
      return this.getMockServices()
    }
  }

  async getServiceById(id: number): Promise<Service | null> {
    try {
      const response = await this.request<StrapiResponse<StrapiItem>>(`/servicios/${id}?populate=*`)
      const item = response.data
      return {
        id: item.id,
        name: item.attributes.name,
        description: item.attributes.description,
        price: item.attributes.price,
        duration: item.attributes.duration,
        category: item.attributes.category,
        features: item.attributes.features || [],
        image: item.attributes.image?.data?.attributes?.url,
      }
    } catch (error) {
      console.error("Error fetching service:", error)
      return null
    }
  }

  // Equipos API
  async getProducts(): Promise<Product[]> {
    try {
      const response = await this.request<StrapiResponse<StrapiItem[]>>("/equipos?populate=*")
      return response.data.map((item) => ({
        id: item.id,
        name: item.attributes.name,
        description: item.attributes.description,
        price: item.attributes.price,
        category: item.attributes.category,
        brand: item.attributes.brand,
        stock: item.attributes.stock,
        rating: item.attributes.rating || 4.5,
        image: item.attributes.image?.data?.attributes?.url,
      }))
    } catch (error) {
      console.error("Error fetching products:", error)
      return this.getMockProducts()
    }
  }

  async getProductById(id: number): Promise<Product | null> {
    try {
      const response = await this.request<StrapiResponse<StrapiItem>>(`/equipos/${id}?populate=*`)
      const item = response.data
      return {
        id: item.id,
        name: item.attributes.name,
        description: item.attributes.description,
        price: item.attributes.price,
        category: item.attributes.category,
        brand: item.attributes.brand,
        stock: item.attributes.stock,
        rating: item.attributes.rating || 4.5,
        image: item.attributes.image?.data?.attributes?.url,
      }
    } catch (error) {
      console.error("Error fetching product:", error)
      return null
    }
  }

  // Testimonios API
  async getTestimonials(): Promise<any[]> {
    try {
      const response = await this.request<StrapiResponse<StrapiItem[]>>("/testimonios?populate=*")
      return response.data.map((item) => ({
        id: item.id,
        ...item.attributes,
      }))
    } catch (error) {
      console.error("Error fetching testimonials:", error)
      return []
    }
  }



  // Authentication API
  async login(email: string, password: string): Promise<{ user: User; jwt: string } | null> {
    try {
      const response = await this.request<{ user: any; jwt: string }>("/auth/local", {
        method: "POST",
        body: JSON.stringify({
          identifier: email,
          password,
        }),
      })

      return {
        user: {
          id: response.user.id,
          username: response.user.username,
          email: response.user.email,
          role: response.user.role?.name === "Admin" ? "admin" : "client",
        },
        jwt: response.jwt,
      }
    } catch (error) {
      console.error("Error logging in:", error)
      return null
    }
  }

  async register(username: string, email: string, password: string): Promise<{ user: User; jwt: string } | null> {
    try {
      const response = await this.request<{ user: any; jwt: string }>("/auth/local/register", {
        method: "POST",
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      })

      return {
        user: {
          id: response.user.id,
          username: response.user.username,
          email: response.user.email,
          role: "client",
        },
        jwt: response.jwt,
      }
    } catch (error) {
      console.error("Error registering:", error)
      return null
    }
  }

  // Contact form submission
  async submitContactForm(data: {
    name: string
    phone: string
    email: string
    message: string
  }): Promise<boolean> {
    try {
      await this.request("/contact-forms", {
        method: "POST",
        body: JSON.stringify({ data }),
      })
      return true
    } catch (error) {
      console.error("Error submitting contact form:", error)
      return false
    }
  }

  // Mock data fallbacks
  private getMockServices(): Service[] {
    return [
      {
        id: 1,
        name: "Cambio de Aceite",
        description: "Cambio completo de aceite del motor con filtro incluido",
        price: 450,
        duration: "30 min",
        category: "Mantenimiento",
        features: ["Aceite sintético", "Filtro nuevo", "Revisión de niveles"],
        image: "cambio.jpg",
      },
      {
        id: 2,
        name: "Alineación y Balanceo",
        description: "Alineación computarizada y balanceo de llantas",
        price: 800,
        duration: "1 hora",
        category: "Llantas",
        features: ["Alineación láser", "Balanceo digital", "Revisión de suspensión"],
        image: "alineacion.jpg",
      },
      // Add more mock services...
    ]
  }

  private getMockProducts(): Product[] {
    return [
      {
        id: 1,
        name: "Aceite Motor 5W-30",
        description: "Aceite sintético premium para motor",
        price: 150,
        category: "Lubricantes",
        brand: "Castrol",
        stock: 25,
        rating: 4.8,
        image: "castrol.jpg",
      },
      {
        id: 2,
        name: "Filtro de Aire",
        description: "Filtro de aire de alta eficiencia",
        price: 150,
        category: "Filtros",
        brand: "Gonner",
        stock: 40,
        rating: 4.6,
        image: "aire.jpg",
      },
      // Add more mock products...
    ]
  }
}

export const strapiService = new StrapiService()
