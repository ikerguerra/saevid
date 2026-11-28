---
id: DOC-MOD-001
tipo: DOC
titulo: "Modelo de Datos — Saevid E-commerce"
estado: borrador
actualizado: 2026-11-28
---

# 🗄️ Modelo de Datos — Saevid E-commerce

Todos los importes monetarios (`precio_base_centimos`, `precio_oferta_centimos`, `suplemento_centimos`, `subtotal_centimos`, `descuento_centimos`, `envio_centimos`, `total_centimos`) se almacenan como números enteros (`INTEGER`) en **centavos de `EUR`** con IVA incluido.

```mermaid
erDiagram
    PRODUCTO ||--|{ VARIANTE_PRODUCTO : "dispone de"
    CUPON ||--o{ PEDIDO : "descuenta en"
    PEDIDO ||--|{ LINEA_PEDIDO : "contiene"
    VARIANTE_PRODUCTO ||--o{ LINEA_PEDIDO : "referenciada en"
    PRODUCTO ||--o{ SOLICITUD_CUSTOM : "sirve de base a"

    PRODUCTO {
        uuid id PK
        string slug UK
        string nombre_es
        string nombre_en
        int peso_gramos
        int ancho_mm
        int largo_mm
        boolean canal_antiprostatico
        string disciplinas
        int limite_peso_kg
        decimal par_apriete_nm
        int precio_base_centimos
        int precio_oferta_centimos
        boolean en_oferta
        boolean activo
    }

    VARIANTE_PRODUCTO {
        uuid id PK
        uuid producto_id FK
        string sku UK
        string acabado
        string color_decoracion_es
        string color_decoracion_en
        int suplemento_centimos
        int stock_disponible
        boolean disponible
    }

    CUPON {
        uuid id PK
        string codigo UK
        string tipo_descuento
        int valor_descuento
        int pedido_minimo_centimos
        boolean activo
    }

    PEDIDO {
        uuid id PK
        string numero_pedido UK
        string estado
        string email_comprador
        string nombre_comprador
        string direccion_envio
        string zona_envio
        string idioma
        uuid cupon_id FK
        int subtotal_centimos
        int descuento_centimos
        int envio_centimos
        int impuestos_centimos
        int total_centimos
        string referencia_pasarela
    }

    SOLICITUD_CUSTOM {
        uuid id PK
        uuid producto_id FK
        string nombre_cliente
        string email_cliente
        string telefono_cliente
        string acabado_preferido
        string nivel_personalizacion
        string descripcion_diseno
        string url_adjunto_boceto
        string estado
    }
```

## Entidades del Dominio
- [[Producto]] (`ENT-001`)
- [[VarianteProducto]] (`ENT-002`)
- [[Cupon]] (`ENT-003`)
- [[Pedido]] (`ENT-004`)
- [[SolicitudCustom]] (`ENT-005`)
