// button.component.ts
import { 
  Component, 
  Input, 
  Output, 
  EventEmitter, 
  ChangeDetectionStrategy,
  ViewEncapsulation
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'accent' 
  | 'success' 
  | 'warning' 
  | 'danger' 
  | 'info'
  | 'dark'
  | 'light'
  | 'outline-primary'
  | 'outline-secondary'
  | 'outline-danger'
  | 'ghost'
  | 'link'
  | 'gradient';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'iui-button',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() type: ButtonType = 'button';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Input() fullWidth: boolean = false;
  @Input() icon: string = '';
  @Input() iconPosition: 'left' | 'right' = 'left';
  @Input() rounded: boolean = false;
  @Input() shadow: boolean = true;
  @Input() href: string = '';
  @Input() target: string = '';
  @Input() ariaLabel: string = '';
  @Input() tooltip: string = '';
  @Input() label: string = ''; // Property for button text
  
  @Output() click = new EventEmitter<Event>();

  get buttonClasses(): string {
    return [
      'inline-flex items-center justify-center',
      'font-medium transition-colors duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      this.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
      this.sizeClasses,
      this.variantClasses,
      this.shapeClasses,
      this.widthClasses,
      this.shadowClasses
    ].join(' ');
  }

  get sizeClasses(): string {
    const sizes = {
      xs: 'px-2.5 py-1.5 text-xs',
      sm: 'px-3 py-2 text-sm',
      md: 'px-4 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
      xl: 'px-8 py-4 text-lg'
    };
    return sizes[this.size];
  }

  get variantClasses(): string {
    const variants = {
      primary: 'bg-blue-500 text-white border border-transparent hover:bg-blue-600 focus:ring-blue-500',
      secondary: 'bg-gray-500 text-white border border-transparent hover:bg-gray-600 focus:ring-gray-500',
      accent: 'bg-indigo-500 text-white border border-transparent hover:bg-indigo-600 focus:ring-indigo-500',
      success: 'bg-green-500 text-white border border-transparent hover:bg-green-600 focus:ring-green-500',
      warning: 'bg-yellow-500 text-white border border-transparent hover:bg-yellow-600 focus:ring-yellow-500',
      danger: 'bg-red-500 text-white border border-transparent hover:bg-red-600 focus:ring-red-500',
      info: 'bg-blue-500 text-white border border-transparent hover:bg-blue-600 focus:ring-blue-500',
      dark: 'bg-gray-800 text-white border border-transparent hover:bg-gray-700 focus:ring-gray-800',
      light: 'bg-gray-100 text-gray-800 border border-blue-500 hover:bg-gray-200 focus:ring-blue-500',
      'outline-primary': 'bg-transparent text-blue-500 border-2 border-blue-500 hover:bg-blue-500 hover:text-white focus:ring-blue-500',
      'outline-secondary': 'bg-transparent text-gray-500 border-2 border-gray-500 hover:bg-gray-500 hover:text-white focus:ring-gray-500',
      'outline-danger': 'bg-transparent text-red-500 border-2 border-red-500 hover:bg-red-500 hover:text-white focus:ring-red-500',
      ghost: 'bg-transparent text-blue-500 border border-transparent hover:bg-blue-50 focus:ring-blue-500',
      link: 'bg-transparent text-blue-500 border-none hover:underline focus:ring-blue-500 p-0',
      gradient: 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white border border-transparent hover:shadow-lg focus:ring-blue-500'
    };
    return variants[this.variant];
  }

  get shapeClasses(): string {
    return this.rounded ? 'rounded-full' : 'rounded-xl';
  }

  get widthClasses(): string {
    return this.fullWidth ? 'w-full' : '';
  }

  get shadowClasses(): string {
    if (!this.shadow || this.variant === 'link' || this.variant === 'ghost') {
      return '';
    }
    return 'shadow-sm hover:shadow-md';
  }

  onClick(event: Event): void {
    if (!this.disabled && !this.loading) {
      if (event.type === 'keydown') {
        event.preventDefault();
      }
      this.click.emit(event);
    }
  }
}