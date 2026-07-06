import type { MenuConfig } from "./types";

/**
 * CONFIGURACIÓN DE LA CARTA DIGITAL (React Version)
 * Modifica estos valores para personalizar el branding, colores y datos de tu restaurante.
 */
export const MENU_CONFIG: MenuConfig = {
  // BRANDING GENERAL
  branding: {
    restaurantName: "Cevichería Oasis del Pacífico",
    slogan: "El mejor sabor del mar",
    logoUrl: "/logo.png", // Enlace a tu logo
    coverImage: "/hero_banner.png", // Imagen de fondo inicial (hero)
    socials: {
      instagram: "",
      facebook: "",
      whatsapp: "https://wa.me/51948099076", // Enlace directo a tu chat
      tiktok: ""
    }
  },

  // PALETA DE COLORES Y DISEÑO
  theme: {
    primaryColor: "#0EA5E9",       // Color celeste/sky blue
    secondaryColor: "#F9C74F",     // Color amarillo sunset
    bgColor: "#E0F7FF",            // Fondo celeste claro marino
    cardBgColor: "#ffffff",        // Fondo de tarjeta blanco para contraste limpio
    textColor: "#0F172A",          // Texto oscuro para alta legibilidad
    textMutedColor: "#475569",     // Texto secundario slate
    borderRadius: "16px",          // Redondeado de bordes para elementos y tarjetas
    fontFamily: "'Poppins', sans-serif" // Tipografía desde Google Fonts
  },

  // CONFIGURACIÓN DE LA TIENDA / PEDIDOS
  store: {
    whatsappNumber: "51948099076", // Número de WhatsApp para recibir pedidos (con código de país, sin espacios)
    currency: "S/",                // Símbolo de moneda
    enableCart: true,              // true: Carrito de compras flotante (acumula platos). false: Pedido directo por plato.
    tax: 0.00,                      // Impuestos (opcional)
    deliveryCost: 0.00             // Costo de envío base (opcional)
  },

  // CONFIGURACIÓN DE LA FUENTE DE DATOS
  // Puedes usar el archivo local 'menu.json' o conectar un Google Sheets publicado.
  dataSource: {
    type: "local", // "local" o "sheets"
    
    // Si usas "sheets", el documento debe estar publicado como CSV en la web.
    // Cómo obtenerlo: Archivo -> Compartir -> Publicar en la Web -> Formato .CSV
    // Pega el enlace de descarga del CSV aquí:
    sheetsUrl: "" 
  }
};
