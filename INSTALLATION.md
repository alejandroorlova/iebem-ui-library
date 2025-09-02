# Instalación de @iebem/ui-components

## Requisitos Previos
- Node.js >= 18.19.1
- npm >= 10.0.0  
- Angular >= 20.2.0

## Configuración Inicial

### 1. Crear archivo .npmrc en la raíz de tu proyecto:
```
@iebem:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=TU_GITHUB_TOKEN
```

### 2. Obtener Token de GitHub:
1. Ve a GitHub → Settings → Developer settings → Personal access tokens
2. Crea un token con scope `read:packages`
3. Reemplaza `TU_GITHUB_TOKEN` en el archivo .npmrc

## Instalación

```bash
npm install @iebem/ui-components
```

## Uso en tu Aplicación Angular

### 1. Importar en app.module.ts:
```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IebemUiComponentsModule } from '@iebem/ui-components';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    IebemUiComponentsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
```

### 2. Usar componentes en templates:
```html
<!-- Ejemplo de uso -->
<iebem-button 
  variant="primary" 
  size="medium"
  (click)="handleClick()">
  Mi Botón
</iebem-button>

<iebem-card>
  <h3>Título de la tarjeta</h3>
  <p>Contenido de la tarjeta</p>
</iebem-card>
```

### 3. Importar estilos (angular.json):
```json
{
  "styles": [
    "node_modules/@iebem/ui-components/styles/themes.css"
  ]
}
```

## Componentes Disponibles

- **iebem-button**: Botones con múltiples variantes
- **iebem-card**: Tarjetas de contenido
- **iebem-input**: Campos de entrada
- **iebem-modal**: Modales y diálogos
- **iebem-loader**: Indicadores de carga
- **iebem-checkbox**: Casillas de verificación

## Problemas Comunes

### Error de autenticación:
- Verifica que tu token de GitHub tenga los permisos correctos
- Asegúrate de que el archivo .npmrc esté en la raíz del proyecto

### Conflictos de versiones:
- Verifica que tu proyecto Angular sea compatible (>= 20.2.0)
- Revisa las peer dependencies en package.json