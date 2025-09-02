# IEBEM UI Components

A comprehensive Angular UI component library with modern design and accessibility features.

## 🚀 Features

- **🎨 Modern Design**: Beautiful, consistent components with smooth animations
- **📱 Responsive**: Mobile-first approach with responsive design
- **♿ Accessible**: WCAG compliant components with proper ARIA support
- **🔧 Configurable**: Highly customizable with extensive input properties
- **📦 Tree-shakeable**: Optimized bundle size with selective imports
- **🎯 TypeScript**: Full TypeScript support with type definitions

## 📦 Installation

```bash
npm install iebem-ui-components
```

### Peer Dependencies

Make sure you have the following peer dependencies installed:

```bash
npm install @angular/common @angular/core @angular/forms @angular/cdk
```

## 🎨 Components

### Form Controls
- **Input Component** - Text inputs with icons, validation, and password toggle
- **Select Component** - Dropdown select with search and multi-select support
- **Checkbox Component** - Checkboxes with indeterminate state and custom styling
- **DatePicker Component** - Full-featured date picker with calendar modal

### UI Components
- **Button Component** - Buttons with multiple variants, sizes, and states
- **Modal Component** - Flexible modal dialogs with overlay
- **Loader Component** - Loading states with various animations
- **Table Component** - Feature-rich data tables with sorting, filtering, and pagination

## 🚀 Quick Start

### 1. Import Components

```typescript
import { InputComponent, ButtonComponent, DatePickerComponent } from 'iebem-ui-components';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [InputComponent, ButtonComponent, DatePickerComponent],
  template: `
    <iui-input label="Name" placeholder="Enter your name"></iui-input>
    <iui-date-picker label="Date" placeholder="Select date"></iui-date-picker>
    <iui-button variant="primary">Submit</iui-button>
  `
})
export class ExampleComponent { }
```

### 2. Form Integration

All form controls implement `ControlValueAccessor` for seamless Angular Forms integration:

```typescript
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { InputComponent, DatePickerComponent } from 'iebem-ui-components';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputComponent, DatePickerComponent],
  template: `
    <form [formGroup]="form">
      <iui-input 
        label="Name" 
        formControlName="name" 
        placeholder="Enter name">
      </iui-input>
      
      <iui-date-picker 
        label="Birth Date" 
        formControlName="birthDate">
      </iui-date-picker>
    </form>
  `
})
export class FormComponent {
  form = this.fb.group({
    name: [''],
    birthDate: [null]
  });

  constructor(private fb: FormBuilder) {}
}
```

## 📚 Component Documentation

### Input Component
```html
<iui-input
  label="Label"
  placeholder="Placeholder text"
  type="text"
  [required]="true"
  [disabled]="false"
  error="Error message"
  hint="Helper text"
  icon="user"
  suffixIcon="search">
</iui-input>
```

### DatePicker Component
```html
<iui-date-picker
  label="Select Date"
  placeholder="Choose a date"
  [required]="true"
  [clearable]="true"
  [minDate]="minDate"
  [maxDate]="maxDate">
</iui-date-picker>
```

### Button Component
```html
<iui-button
  variant="primary"
  size="md"
  [loading]="isLoading"
  [disabled]="false"
  (click)="handleClick()">
  Click me
</iui-button>
```

## 🎨 Styling

The library uses Tailwind CSS classes internally. Make sure your project includes Tailwind CSS or the components may not display correctly.

### Custom Styling

Components use CSS custom properties for theming:

```css
:root {
  --iui-color-primary: #3b82f6;
  --iui-color-primary-hover: #2563eb;
  --iui-border-radius: 0.75rem;
}
```

## 🔧 Development

### Building the Library

```bash
ng build iebem-ui-components
```

### Publishing the Library

Once the project is built, you can publish your library by following these steps:

1. Navigate to the `dist` directory:
   ```bash
   cd dist/iebem-ui-components
   ```

2. Run the `npm publish` command to publish your library to the npm registry:
   ```bash
   npm publish
   ```

### Running Tests

```bash
ng test iebem-ui-components
```

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

- 📧 Email: support@iebem.edu.mx
- 🐛 Issues: [GitHub Issues](https://github.com/iebem/ui-library/issues)
- 📖 Documentation: [Component Storybook](https://iebem.github.io/ui-library)

---

Made with ❤️ by IEBEM Development Team
