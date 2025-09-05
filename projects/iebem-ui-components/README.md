# IEBEM UI Components

Una librería completa de componentes Angular con diseño moderno y características específicas para aplicaciones mexicanas del Instituto de Educación Básica del Estado de México (IEBEM).

## 🚀 características

- **🇲🇽 Máscaras Mexicanas**: Soporte nativo para RFC, CURP, teléfonos y códigos postales mexicanos
- **🎨 Diseño IEBEM**: Tokens de diseño institucionales con colores y estilos oficiales
- **📱 Responsivo**: Enfoque mobile-first con diseño adaptativo
- **♿ Accesible**: Componentes compatibles con WCAG y soporte ARIA
- **🔧 Configurable**: Sistema de temas dinámico y altamente personalizable
- **📦 Tree-shakeable**: Tamaño de bundle optimizado con importaciones selectivas
- **🎯 TypeScript**: Soporte completo de TypeScript con definiciones de tipos

## 📦 Instalación

```bash
npm install @alejandroorlova/ui-components
```

### Dependencias Peer

Asegúrate de tener las siguientes dependencias peer instaladas:

```bash
npm install @angular/common @angular/core @angular/forms @angular/cdk
```

## 🇲🇽 Input Component con Máscaras Mexicanas

El componente de input incluye soporte nativo para los formatos mexicanos más comunes:

### 🚀 Configuración Básica del Tema

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideIebemTheme } from '@alejandroorlova/ui-components';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    // Configuración automática del tema IEBEM
    provideIebemTheme()
  ]
});
```

### 📱 Ejemplos de Uso

#### Input con Máscara de Teléfono
```typescript
import { InputComponent } from '@alejandroorlova/ui-components';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [InputComponent, ReactiveFormsModule],
  template: `
    <iui-input
      label="Teléfono"
      type="tel"
      [formControl]="phoneControl"
      mask="(00) 0000-0000"
      placeholder="(55) 1234-5678"
      [required]="true"
      [error]="phoneControl.invalid && phoneControl.touched ? 'Teléfono requerido' : ''">
    </iui-input>
  `
})
export class ExampleComponent {
  phoneControl = new FormControl('', [
    Validators.required, 
    Validators.pattern(/^\(\d{2}\) \d{4}-\d{4}$/)
  ]);
}
```

#### Input con Máscara de RFC
```html
<iui-input
  label="RFC"
  [formControl]="rfcControl"
  mask="AAAA000000AAA"
  placeholder="ABCD123456ABC"
  [required]="true"
  [error]="getFieldError(rfcControl, 'RFC')">
</iui-input>
```

#### Input con Máscara de CURP
```html
<iui-input
  label="CURP"
  [formControl]="curpControl"
  mask="AAAA000000AAAAAA00"
  placeholder="ABCD123456HDFABC09"
  [required]="true"
  [error]="getFieldError(curpControl, 'CURP')">
</iui-input>
```

#### Input de Número de Empleado IEBEM
```html
<iui-input
  label="Número de Empleado"
  [formControl]="employeeControl"
  mask="AAA-0000-0000"
  placeholder="EMP-2024-0001"
  [required]="true"
  [error]="getFieldError(employeeControl, 'Número de Empleado')">
</iui-input>
```

#### Input de Código Postal
```html
<iui-input
  label="Código Postal"
  [formControl]="zipCodeControl"
  mask="00000"
  placeholder="12345"
  [required]="true"
  [error]="getFieldError(zipCodeControl, 'Código Postal')">
</iui-input>
```

### 🎭 Estados del Input

#### Estado de Error
```html
<iui-input
  label="Email con error"
  type="email"
  error="Por favor ingresa un email válido"
  value="email-invalido">
</iui-input>
```

#### Estado de Éxito
```html
<iui-input
  label="Email válido"
  type="email"
  [success]="true"
  successMessage="Email válido y disponible"
  value="usuario@ejemplo.com">
</iui-input>
```

#### Input con Prefijo
```html
<iui-input
  label="Salario mensual"
  type="number"
  prefix="$"
  placeholder="15000"
  [formControl]="salaryControl">
</iui-input>
```

#### Textarea
```html
<iui-input
  label="Comentarios"
  type="textarea"
  placeholder="Escribe tus comentarios aquí..."
  rows="4"
  [formControl]="commentsControl">
</iui-input>
```

### 🎨 Propiedades del Input Component

| Propiedad | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `label` | `string` | `''` | Etiqueta del input |
| `type` | `InputType` | `'text'` | Tipo: text, email, password, tel, number, textarea |
| `placeholder` | `string` | `''` | Texto de placeholder |
| `mask` | `string` | `''` | Máscara a aplicar (ver máscaras disponibles) |
| `prefix` | `string` | `''` | Prefijo a mostrar (ej: '$', '#') |
| `rows` | `number` | `3` | Filas para textarea |
| `required` | `boolean` | `false` | Campo requerido |
| `disabled` | `boolean` | `false` | Campo deshabilitado |
| `readonly` | `boolean` | `false` | Campo de solo lectura |
| `error` | `string` | `''` | Mensaje de error |
| `success` | `boolean` | `false` | Estado de éxito |
| `successMessage` | `string` | `''` | Mensaje de éxito |
| `hint` | `string` | `''` | Texto de ayuda |
| `icon` | `string` | `''` | Icono izquierdo (FontAwesome) |
| `suffixIcon` | `string` | `''` | Icono derecho (FontAwesome) |

### 🎯 Máscaras Disponibles

| Máscara | Formato | Uso |
|---------|---------|-----|
| `(00) 0000-0000` | Teléfono mexicano | `mask="(00) 0000-0000"` |
| `AAAA000000AAA` | RFC mexicano | `mask="AAAA000000AAA"` |
| `AAAA000000AAAAAA00` | CURP mexicana | `mask="AAAA000000AAAAAA00"` |
| `00000` | Código postal | `mask="00000"` |
| `AAA-0000-0000` | Número empleado IEBEM | `mask="AAA-0000-0000"` |

### 🎨 Sistema de Temas IEBEM

#### Configuración Automática
```typescript
import { provideIebemTheme } from '@alejandroorlova/ui-components';

// Aplicación con tema IEBEM por defecto
bootstrapApplication(AppComponent, {
  providers: [
    provideIebemTheme() // Aplica automáticamente colores institucionales
  ]
});
```

#### Personalización de Colores
```typescript
import { provideIebemTheme } from '@alejandroorlova/ui-components';

bootstrapApplication(AppComponent, {
  providers: [
    provideIebemTheme({
      tokens: {
        colors: {
          primary: '#70795b',    // Verde institucional IEBEM
          secondary: '#b29a7e',  // Beige institucional
          danger: '#EF4444',     // Rojo para errores
          success: '#10B981'     // Verde para éxitos
        }
      }
    })
  ]
});
```

### 🎨 Colores Institucionales IEBEM

Los siguientes colores se aplican automáticamente:

```css
:root {
  --iui-color-primary: #70795b;        /* Verde institucional */
  --iui-color-secondary: #b29a7e;      /* Beige institucional */
  --iui-color-danger: #EF4444;         /* Rojo para errores */
  --iui-color-danger-light: #FEF2F2;   /* Fondo de error */
  --iui-color-success: #10B981;        /* Verde para éxito */
  --iui-color-success-light: #D1FAE5;  /* Fondo de éxito */
}
```

## 📋 Ejemplo Completo de Formulario

```typescript
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { InputComponent, ButtonComponent, provideIebemTheme } from '@alejandroorlova/ui-components';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, ButtonComponent],
  template: `
    <form [formGroup]="employeeForm" (ngSubmit)="onSubmit()">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <!-- Información Personal -->
        <iui-input
          label="Nombre completo"
          [formControl]="employeeForm.get('name')"
          placeholder="Ingresa el nombre completo"
          [required]="true"
          [error]="getFieldError('name')">
        </iui-input>

        <iui-input
          label="Email"
          type="email"
          [formControl]="employeeForm.get('email')"
          placeholder="ejemplo@iebem.edu.mx"
          [required]="true"
          [error]="getFieldError('email')">
        </iui-input>

        <iui-input
          label="Teléfono"
          type="tel"
          [formControl]="employeeForm.get('phone')"
          mask="(00) 0000-0000"
          placeholder="(55) 1234-5678"
          [required]="true"
          [error]="getFieldError('phone')">
        </iui-input>

        <!-- Documentos Mexicanos -->
        <iui-input
          label="RFC"
          [formControl]="employeeForm.get('rfc')"
          mask="AAAA000000AAA"
          placeholder="ABCD123456ABC"
          [required]="true"
          [error]="getFieldError('rfc')">
        </iui-input>

        <iui-input
          label="CURP"
          [formControl]="employeeForm.get('curp')"
          mask="AAAA000000AAAAAA00"
          placeholder="ABCD123456HDFABC09"
          [required]="true"
          [error]="getFieldError('curp')">
        </iui-input>

        <iui-input
          label="Código Postal"
          [formControl]="employeeForm.get('zipCode')"
          mask="00000"
          placeholder="12345"
          [required]="true"
          [error]="getFieldError('zipCode')">
        </iui-input>

        <!-- Información Laboral -->
        <iui-input
          label="Número de Empleado"
          [formControl]="employeeForm.get('employeeId')"
          mask="AAA-0000-0000"
          placeholder="EMP-2024-0001"
          [required]="true"
          [error]="getFieldError('employeeId')">
        </iui-input>

        <iui-input
          label="Salario Mensual"
          type="number"
          [formControl]="employeeForm.get('salary')"
          prefix="$"
          placeholder="15000"
          [required]="true"
          [error]="getFieldError('salary')">
        </iui-input>

        <!-- Comentarios -->
        <div class="md:col-span-2">
          <iui-input
            label="Comentarios"
            type="textarea"
            [formControl]="employeeForm.get('comments')"
            placeholder="Comentarios adicionales sobre el empleado..."
            rows="4"
            [error]="getFieldError('comments')">
          </iui-input>
        </div>
      </div>

      <div class="mt-6 flex gap-4">
        <iui-button type="submit" [disabled]="employeeForm.invalid">
          Guardar Empleado
        </iui-button>
        <iui-button variant="secondary" type="button" (click)="resetForm()">
          Limpiar
        </iui-button>
      </div>
    </form>
  `
})
export class EmployeeFormComponent {
  employeeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\(\d{2}\) \d{4}-\d{4}$/)]],
      rfc: ['', [Validators.required, Validators.pattern(/^[A-ZÑ&]{3,4}[0-9]{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01])[A-Z0-9]{3}$/)]],
      curp: ['', [Validators.required, Validators.pattern(/^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9]{2}$/)]],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}$/)]],
      employeeId: ['', [Validators.required, Validators.pattern(/^[A-Z]{3}-\d{4}-\d{4}$/)]],
      salary: ['', [Validators.required, Validators.min(1)]],
      comments: ['', [Validators.maxLength(500)]]
    });
  }

  getFieldError(fieldName: string): string {
    const control = this.employeeForm.get(fieldName);
    if (control?.hasError('required')) return `${fieldName} es requerido`;
    if (control?.hasError('email')) return 'Email debe tener un formato válido';
    if (control?.hasError('minlength')) return `Mínimo ${control.getError('minlength').requiredLength} caracteres`;
    if (control?.hasError('pattern')) {
      switch (fieldName) {
        case 'phone': return 'Formato: (55) 1234-5678';
        case 'rfc': return 'RFC debe tener formato válido mexicano';
        case 'curp': return 'CURP debe tener formato válido mexicano';
        case 'zipCode': return 'Código postal debe tener 5 dígitos';
        case 'employeeId': return 'Formato: EMP-2024-0001';
      }
    }
    return '';
  }

  onSubmit() {
    if (this.employeeForm.valid) {
      console.log('Datos del empleado:', this.employeeForm.value);
      // Aquí enviarías los datos al backend
    }
  }

  resetForm() {
    this.employeeForm.reset();
  }
}
```

## 🚀 Guía de Implementación Rápida para el Equipo

### Paso 1: Instalación
```bash
# En tu proyecto Angular
npm install @alejandroorlova/ui-components @angular/cdk
```

### Paso 2: Configuración del Tema (main.ts)
```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideIebemTheme } from '@alejandroorlova/ui-components';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideIebemTheme() // ¡Esto aplica automáticamente todos los estilos IEBEM!
  ]
});
```

### Paso 3: Usar en Componentes
```typescript
import { InputComponent } from '@alejandroorlova/ui-components';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [InputComponent, ReactiveFormsModule], // Agregar a imports
  // ... resto del componente
})
```

### 📝 Validaciones Recomendadas para México

```typescript
// Validadores para formatos mexicanos
export class MexicanValidators {
  static rfc = Validators.pattern(/^[A-ZÑ&]{3,4}[0-9]{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01])[A-Z0-9]{3}$/);
  static curp = Validators.pattern(/^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9]{2}$/);
  static phone = Validators.pattern(/^\(\d{2}\) \d{4}-\d{4}$/);
  static zipCode = Validators.pattern(/^\d{5}$/);
  static employeeId = Validators.pattern(/^[A-Z]{3}-\d{4}-\d{4}$/);
}
```

## ⚡ Funcionalidades Clave

### ✅ Máscaras Inteligentes
- **Cursor inteligente**: Se posiciona correctamente al escribir
- **Borrado natural**: Permite eliminar sin bloqueos
- **Validación en tiempo real**: Retroalimentación inmediata

### ✅ Estados Visuales
- **Error**: Fondo rojo, mensaje con icono de advertencia
- **Éxito**: Fondo verde, mensaje con icono de verificación
- **Normal**: Colores institucionales IEBEM
- **Focus**: Bordes con color primario institucional

### ✅ Accesibilidad
- **ARIA labels**: Etiquetas apropiadas para lectores de pantalla
- **Navegación por teclado**: Tab, Enter, Escape funcionan correctamente
- **Alto contraste**: Colores que cumplen estándares WCAG

### ✅ Integración Angular
- **ReactiveFormsModule**: Compatible al 100%
- **FormControl**: Bidirectional data binding
- **Validators**: Integración nativa con validadores Angular

## 🔧 Desarrollo y Compilación

### Building the Library
```bash
ng build iebem-ui-components
```

### Demo de Desarrollo
```bash
cd projects/demo
ng serve
# Ver en http://localhost:4200/
```

### Running Tests
```bash
ng test iebem-ui-components
```

## 📄 License

MIT License - Instituto de Educación Básica del Estado de México

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes following conventional commits
4. Push to the branch
5. Create a Pull Request

## 📞 Soporte

- 📧 Email: desarrollo@iebem.edu.mx
- 🐛 Issues: Reportar problemas en el repositorio
- 📖 Demo: http://localhost:4200/ (durante desarrollo)

---

Hecho con ❤️ por el Equipo de Desarrollo IEBEM
