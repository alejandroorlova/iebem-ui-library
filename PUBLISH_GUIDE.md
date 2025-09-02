# Guía de Publicación - @iebem/ui-components

## Estado Actual ✅

✅ **Package.json configurado** - Nombre: `@iebem/ui-components`
✅ **Repository URLs actualizadas** - Apunta a `alejandroorlova/iebem-ui-library`
✅ **GitHub Package Registry configurado** - `publishConfig` establecido
✅ **Librería construida** - Archivos listos en `dist/iebem-ui-components/`
✅ **Código listo para subir** - Commit creado localmente

## Próximos Pasos Manuales:

### 1. 🔐 **Crear Personal Access Token**
1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token (classic)"
3. **Scopes necesarios:**
   - ✅ `write:packages` (para publicar)
   - ✅ `read:packages` (para leer)  
   - ✅ `repo` (para repositorio público)
4. **Copia el token** - Lo necesitarás para los siguientes pasos

### 2. 📤 **Subir código a GitHub**
```bash
# Opción A: GitHub CLI (recomendado)
gh auth login
git push -u origin main

# Opción B: Con token
git push -u origin main
# Username: alejandroorlova
# Password: <tu_personal_access_token>
```

### 3. 🔧 **Configurar NPM para GitHub Registry**
```bash
# Configurar registry para tu scope
npm config set @iebem:registry https://npm.pkg.github.com

# Autenticar con tu token
npm config set //npm.pkg.github.com/:_authToken TU_TOKEN_AQUI
```

### 4. 🚀 **Publicar la librería**
```bash
cd dist/iebem-ui-components
npm publish
```

### 5. ✅ **Verificar publicación**
- Ve a tu repositorio en GitHub → Packages
- Deberías ver `@iebem/ui-components` listado

## Instalación en Otros Proyectos

### Para ti (owner del paquete):
```bash
# En cualquier proyecto Angular
npm install @iebem/ui-components
```

### Para otros usuarios:
Necesitarán crear `.npmrc` en su proyecto:
```
@iebem:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=SU_TOKEN_PERSONAL
```

Luego:
```bash
npm install @iebem/ui-components
```

## Componentes Incluidos en la Librería:

- **Button** - Botones con múltiples variantes
- **Checkbox** - Casillas de verificación  
- **Date Picker** - Selector de fechas
- **Input** - Campos de entrada
- **Loader** - Indicadores de carga
- **Modal** - Ventanas modales
- **Select** - Selectores dropdown
- **Table** - Tablas de datos con funcionalidades

## Próximas Versiones

Para publicar actualizaciones:
1. Incrementa la versión en `projects/iebem-ui-components/package.json`
2. Construye: `ng build iebem-ui-components`
3. Publica: `cd dist/iebem-ui-components && npm publish`

## Contacto
- Repositorio: https://github.com/alejandroorlova/iebem-ui-library
- Issues: https://github.com/alejandroorlova/iebem-ui-library/issues