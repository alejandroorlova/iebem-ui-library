import { Component, signal, OnInit, inject, ViewEncapsulation } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { 
  InputComponent,
  ButtonComponent,
  SidebarComponent,
  ThemeConfigService,
  SidebarConfig,
  SidebarMenuItem
} from 'iebem-ui-components';

type DemoSection = 'inputs';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    ButtonComponent,
    SidebarComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  encapsulation: ViewEncapsulation.None
})
export class App implements OnInit {
  protected readonly title = signal('IEBEM UI Library Demo');
  private themeService = inject(ThemeConfigService);
  
  protected cssVariables: { [key: string]: string } = {};
  protected currentSection: DemoSection = 'inputs';
  protected sidebarCollapsed = false;
  
  // Form controls para inputs con máscaras y validaciones
  protected nameControl = new FormControl('', [Validators.required, Validators.minLength(2)]);
  protected emailControl = new FormControl('', [Validators.required, Validators.email]);
  protected phoneControl = new FormControl('', [Validators.required, Validators.pattern(/^\(\d{2}\) \d{4}-\d{4}$/)]);
  protected rfcControl = new FormControl('', [Validators.required, Validators.pattern(/^[A-ZÑ&]{3,4}[0-9]{2}(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01])[A-Z0-9]{3}$/)]);
  protected curpControl = new FormControl('', [Validators.required, Validators.pattern(/^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9]{2}$/)]);
  protected salaryControl = new FormControl('', [Validators.required, Validators.min(1)]);
  protected zipCodeControl = new FormControl('', [Validators.required, Validators.pattern(/^\d{5}$/)]);
  protected employeeNumberControl = new FormControl('', [Validators.required, Validators.pattern(/^[A-Z]{3}-\d{4}-\d{4}$/)]);
  protected passwordControl = new FormControl('', [Validators.required, Validators.minLength(8)]);
  protected commentsControl = new FormControl('', [Validators.maxLength(500)]);

  // Configuración del sidebar (sin propiedad 'active' que no existe)
  protected sidebarConfig: SidebarConfig = {
    logo: {
      icon: 'fas fa-graduation-cap',
      title: 'IEBEM UI',
      subtitle: 'Component Library'
    },
    collapsible: true,
    persistCollapsedState: true,
    items: [
      {
        id: 'inputs',
        label: 'Inputs y Máscaras',
        icon: 'fas fa-edit'
      }
    ]
  };
  
  ngOnInit(): void {
    setTimeout(() => {
      this.themeService.applyThemeToDocument();
      this.getCSSVariables();
    }, 100);
  }
  
  private getCSSVariables(): void {
    const root = getComputedStyle(document.documentElement);
    this.cssVariables = {
      '--iui-color-primary': root.getPropertyValue('--iui-color-primary').trim() || '#70795b',
      '--iui-color-secondary': root.getPropertyValue('--iui-color-secondary').trim() || '#a8b584',
      '--iui-color-bg-primary': root.getPropertyValue('--iui-color-bg-primary').trim() || '#FFFFFF'
    };
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  navigateToSection(menuItem: SidebarMenuItem): void {
    if (menuItem && typeof menuItem === 'object' && menuItem.id) {
      this.currentSection = menuItem.id as DemoSection;
      console.log('Navegando a sección:', menuItem.id);
    }
  }

  validateAllFields(): void {
    // Marcar todos los controles como tocados para mostrar validaciones
    this.nameControl.markAsTouched();
    this.emailControl.markAsTouched();
    this.phoneControl.markAsTouched();
    this.rfcControl.markAsTouched();
    this.curpControl.markAsTouched();
    this.salaryControl.markAsTouched();
    this.zipCodeControl.markAsTouched();
    this.employeeNumberControl.markAsTouched();
    this.passwordControl.markAsTouched();
    this.commentsControl.markAsTouched();
    
    console.log('Todos los campos marcados como tocados para mostrar validaciones');
  }

  onButtonClick(): void {
    console.log('Botón clickeado en demo');
  }

  // Helper methods for validation
  protected getFieldError(control: FormControl, fieldName: string): string {
    if (control.hasError('required')) {
      return `${fieldName} es requerido`;
    }
    if (control.hasError('email')) {
      return 'Email debe tener un formato válido';
    }
    if (control.hasError('pattern')) {
      if (fieldName === 'Teléfono') {
        return 'Teléfono debe tener formato (55) 1234-5678';
      }
      if (fieldName === 'RFC') {
        return 'RFC debe tener formato válido mexicano';
      }
      if (fieldName === 'CURP') {
        return 'CURP debe tener formato válido mexicano';
      }
      if (fieldName === 'Código Postal') {
        return 'Código Postal debe tener 5 dígitos';
      }
      if (fieldName === 'Número de Empleado') {
        return 'Formato: EMP-2024-0001';
      }
    }
    if (control.hasError('minlength')) {
      const requiredLength = control.getError('minlength').requiredLength;
      return `${fieldName} debe tener al menos ${requiredLength} caracteres`;
    }
    if (control.hasError('maxlength')) {
      const maxLength = control.getError('maxlength').requiredLength;
      return `${fieldName} no puede tener más de ${maxLength} caracteres`;
    }
    if (control.hasError('min')) {
      const min = control.getError('min').min;
      return `${fieldName} debe ser mayor a ${min}`;
    }
    return '';
  }
}