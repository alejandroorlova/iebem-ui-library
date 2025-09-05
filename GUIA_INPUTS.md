# 🚀 Guía Rápida - IEBEM Input Components

## ⚡ Setup Rápido (3 pasos)

### 1. Instalar
```bash
npm install @alejandroorlova/ui-components @angular/cdk
```

### 2. Configurar Tema (main.ts)
```typescript
import { provideIebemTheme } from '@alejandroorlova/ui-components';

bootstrapApplication(AppComponent, {
  providers: [provideIebemTheme()]
});
```

### 3. Importar y Usar
```typescript
import { InputComponent } from '@alejandroorlova/ui-components';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [InputComponent, ReactiveFormsModule]
})
```

## 📱 Máscaras Disponibles

| Máscara | Uso | Ejemplo |
|---------|-----|---------|
| `(00) 0000-0000` | Teléfono mexicano | `(55) 1234-5678` |
| `AAAA000000AAA` | RFC mexicano | `ABCD123456ABC` |
| `AAAA000000AAAAAA00` | CURP mexicana | `ABCD123456HDFABC09` |
| `00000` | Código postal | `12345` |
| `AAA-0000-0000` | Número empleado IEBEM | `EMP-2024-0001` |

## 🎯 Templates Copy-Paste

### Teléfono
```html
<iui-input
  label="Teléfono"
  type="tel"
  [formControl]="phoneControl"
  mask="(00) 0000-0000"
  placeholder="(55) 1234-5678"
  [required]="true"
  [error]="getError('phone')">
</iui-input>
```

### RFC
```html
<iui-input
  label="RFC"
  [formControl]="rfcControl"
  mask="AAAA000000AAA"
  placeholder="ABCD123456ABC"
  [required]="true"
  [error]="getError('rfc')">
</iui-input>
```

### CURP
```html
<iui-input
  label="CURP"
  [formControl]="curpControl"
  mask="AAAA000000AAAAAA00"
  placeholder="ABCD123456HDFABC09"
  [required]="true"
  [error]="getError('curp')">
</iui-input>
```

### Número de Empleado
```html
<iui-input
  label="Número de Empleado"
  [formControl]="employeeControl"
  mask="AAA-0000-0000"
  placeholder="EMP-2024-0001"
  [required]="true"
  [error]="getError('employeeId')">
</iui-input>
```

### Email
```html
<iui-input
  label="Email"
  type="email"
  [formControl]="emailControl"
  placeholder="ejemplo@iebem.edu.mx"
  [required]="true"
  [error]="getError('email')">
</iui-input>
```

### Contraseña
```html
<iui-input
  label="Contraseña"
  type="password"
  [formControl]="passwordControl"
  placeholder="••••••••"
  [required]="true"
  [error]="getError('password')">
</iui-input>
```

### Con Prefijo (Salario)
```html
<iui-input
  label="Salario Mensual"
  type="number"
  prefix="$"
  [formControl]="salaryControl"
  placeholder="15000"
  [required]="true"
  [error]="getError('salary')">
</iui-input>
```

### Textarea
```html
<iui-input
  label="Comentarios"
  type="textarea"
  rows="4"
  [formControl]="commentsControl"
  placeholder="Escribe tus comentarios..."
  [error]="getError('comments')">
</iui-input>
```

## 🎨 Estados Visuales

### Error
```html
<iui-input
  error="Este campo es requerido">
</iui-input>
```

### Éxito
```html
<iui-input
  [success]="true"
  successMessage="Validación exitosa">
</iui-input>
```

### Con Ayuda
```html
<iui-input
  hint="Mínimo 8 caracteres, incluye mayúsculas y números">
</iui-input>
```

## 🔧 Validadores Copy-Paste

```typescript
// FormControls con validadores mexicanos
phoneControl = new FormControl('', [
  Validators.required, 
  Validators.pattern(/^\(\d{2}\) \d{4}-\d{4}$/)
]);

rfcControl = new FormControl('', [
  Validators.required, 
  Validators.pattern(/^[A-ZÑ&]{3,4}[0-9]{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01])[A-Z0-9]{3}$/)
]);

curpControl = new FormControl('', [
  Validators.required, 
  Validators.pattern(/^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9]{2}$/)
]);

zipCodeControl = new FormControl('', [
  Validators.required, 
  Validators.pattern(/^\d{5}$/)
]);

employeeControl = new FormControl('', [
  Validators.required, 
  Validators.pattern(/^[A-Z]{3}-\d{4}-\d{4}$/)
]);
```

## 📝 Función de Errores Copy-Paste

```typescript
getError(fieldName: string): string {
  const control = this.form.get(fieldName);
  if (!control || !control.touched) return '';
  
  if (control.hasError('required')) return `${fieldName} es requerido`;
  if (control.hasError('email')) return 'Email debe tener un formato válido';
  if (control.hasError('minlength')) {
    const min = control.getError('minlength').requiredLength;
    return `Mínimo ${min} caracteres`;
  }
  if (control.hasError('pattern')) {
    switch (fieldName) {
      case 'phone': return 'Formato: (55) 1234-5678';
      case 'rfc': return 'RFC debe tener formato válido mexicano';
      case 'curp': return 'CURP debe tener formato válido mexicano';
      case 'zipCode': return 'Código postal debe tener 5 dígitos';
      case 'employeeId': return 'Formato: EMP-2024-0001';
      default: return 'Formato inválido';
    }
  }
  return '';
}
```

## 🎨 Colores IEBEM (automáticos)

```css
/* Se aplican automáticamente con provideIebemTheme() */
--iui-color-primary: #70795b;      /* Verde institucional */
--iui-color-secondary: #b29a7e;    /* Beige institucional */
--iui-color-danger: #EF4444;       /* Rojo errores */
--iui-color-success: #10B981;      /* Verde éxito */
```

## ✅ Checklist de Implementación

- [ ] Instalar `@alejandroorlova/ui-components` y `@angular/cdk`
- [ ] Agregar `provideIebemTheme()` en main.ts
- [ ] Importar `InputComponent` y `ReactiveFormsModule`
- [ ] Crear FormControls con validadores apropiados
- [ ] Implementar función `getError()`
- [ ] Usar máscaras según el tipo de campo
- [ ] Probar estados de error y éxito
- [ ] Verificar que los colores IEBEM se aplican correctamente

---
Guía rápida para el equipo IEBEM 🚀