import { Component, Input, forwardRef, ViewChild, ElementRef, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy } from '@angular/core';
import { FormControlBase } from '../../utils/form-control.base';
import { InputType } from '../../types/common.types';

@Component({
  selector: 'iui-input',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InputComponent extends FormControlBase implements OnInit {
  @Input() label = '';
  @Input() type: InputType = 'text';
  @Input() placeholder = '';
  @Input() set disabled(value: boolean) {
    this._disabled = value;
  }
  
  get disabled(): boolean {
    return this._disabled;
  }
  @Input() readonly = false;
  @Input() required = false;
  @Input() error = '';
  @Input() hint = '';
  @Input() success = false;
  @Input() successMessage = '';
  @Input() icon = '';
  @Input() suffixIcon = '';
  @Input() id = '';
  @Input() mask = '';
  @Input() prefix = '';
  @Input() rows = 3;

  @ViewChild('inputElement') inputElement!: ElementRef;

  showPassword = false;

  ngOnInit(): void {
    if (!this.id) {
      this.id = this.generateId();
    }
  }

  getPlaceholderText(): string {
    return this.placeholder;
  }

  getInputType(): string {
    if (this.type === 'password') {
      return this.showPassword ? 'text' : 'password';
    }
    return this.type;
  }

  get inputClasses(): string {
    const baseClasses = 'block w-full rounded-xl border-2 shadow-sm transition-all duration-200 focus:outline-none text-gray-900 placeholder:text-gray-400';
    
    let iconPadding = '!pl-4';
    if (this.prefix) {
      const prefixLength = this.prefix.length;
      iconPadding = prefixLength > 1 ? '!pl-12' : '!pl-8';
    } else if (this.icon) {
      iconPadding = '!pl-10';
    }
    
    const suffixPadding = (this.suffixIcon || this.type === 'password') ? '!pr-10' : '!pr-4';
    const verticalPadding = this.type === 'textarea' ? '!py-3' : '!py-3';
    const padding = `${verticalPadding} ${iconPadding} ${suffixPadding}`;
    
    let stateClasses = '';
    if (this.error) {
      stateClasses = 'iui-input-error';
    } else if (this.success) {
      stateClasses = 'iui-input-success';
    } else {
      stateClasses = 'iui-input-primary border-gray-300 bg-white';
    }

    const disabledClasses = this.disabled ? 'bg-gray-100 text-gray-500 cursor-not-allowed border-gray-200' : '';

    return `${baseClasses} ${padding} ${stateClasses} ${disabledClasses}`;
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    let value = target.value;
    
    if (this.mask) {
      const cursorPos = target.selectionStart || 0;
      const oldValue = this.value || '';
      const oldLength = oldValue.length;
      const isDeleting = value.length < oldLength;
      
      value = this.applyMask(value, this.mask, cursorPos, oldValue);
      target.value = value;
      
      // Restore cursor position after applying mask
      setTimeout(() => {
        const newCursorPos = this.calculateAdvancedCursorPosition(cursorPos, oldValue, value, isDeleting);
        target.setSelectionRange(newCursorPos, newCursorPos);
      }, 0);
    }
    
    this.onInputHandler(value);
  }

  private applyMask(value: string, mask: string, cursorPos: number, oldValue: string): string {
    // Check if user is deleting (value is shorter than oldValue)
    const isDeleting = value.length < oldValue.length;
    
    // Apply specific mask patterns
    if (mask === '(00) 0000-0000') {
      // Phone mask - only allow digits
      let cleanValue = value.replace(/\D/g, '').substring(0, 10);
      
      if (cleanValue.length === 0) {
        return '';
      } else if (cleanValue.length <= 2) {
        return `(${cleanValue}`;
      } else if (cleanValue.length <= 6) {
        return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2)}`;
      } else {
        return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2, 6)}-${cleanValue.substring(6)}`;
      }
    } else if (mask === 'AAAA000000AAA') {
      // RFC mask
      let cleanValue = value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().substring(0, 13);
      return cleanValue;
    } else if (mask === 'AAAA000000AAAAAA00') {
      // CURP mask
      let cleanValue = value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().substring(0, 18);
      return cleanValue;
    } else if (mask === '00000') {
      // ZIP code mask
      let cleanValue = value.replace(/\D/g, '').substring(0, 5);
      return cleanValue;
    } else if (mask === 'AAA-0000-0000') {
      // Employee number mask
      let cleanValue = value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().substring(0, 11);
      
      if (cleanValue.length === 0) {
        return '';
      } else if (cleanValue.length <= 3) {
        return cleanValue;
      } else if (cleanValue.length <= 7) {
        return `${cleanValue.substring(0, 3)}-${cleanValue.substring(3)}`;
      } else {
        return `${cleanValue.substring(0, 3)}-${cleanValue.substring(3, 7)}-${cleanValue.substring(7)}`;
      }
    }
    
    return value;
  }

  private calculateAdvancedCursorPosition(cursorPos: number, oldValue: string, newValue: string, isDeleting: boolean): number {
    if (this.mask === '(00) 0000-0000') {
      return this.calculatePhoneCursorPosition(cursorPos, oldValue, newValue, isDeleting);
    } else if (this.mask === 'AAA-0000-0000') {
      return this.calculateEmployeeCursorPosition(cursorPos, oldValue, newValue, isDeleting);
    }
    
    // Default behavior for other masks
    return Math.min(cursorPos, newValue.length);
  }

  private calculatePhoneCursorPosition(cursorPos: number, oldValue: string, newValue: string, isDeleting: boolean): number {
    if (isDeleting) {
      // When deleting, just ensure cursor doesn't go past the new value length
      return Math.min(cursorPos, newValue.length);
    }
    
    // When typing, we need to handle automatic character insertion
    const oldCleanDigits = oldValue.replace(/\D/g, '').length;
    const newCleanDigits = newValue.replace(/\D/g, '').length;
    
    if (newCleanDigits > oldCleanDigits) {
      // User typed a new digit
      switch (newCleanDigits) {
        case 1: 
          // First digit typed, cursor after '('
          return 2;
        case 2: 
          // Second digit typed, cursor after ') '
          return 5;
        case 3:
        case 4:
        case 5:
        case 6:
          // Digits 3-6, cursor should be at end
          return newValue.length;
        case 7:
        case 8:
        case 9:
        case 10:
          // Digits 7-10, cursor at end (after '-' is added automatically)
          return newValue.length;
        default:
          return newValue.length;
      }
    }
    
    // Fallback: maintain current position
    return Math.min(cursorPos, newValue.length);
  }

  private calculateEmployeeCursorPosition(cursorPos: number, oldValue: string, newValue: string, isDeleting: boolean): number {
    if (isDeleting) {
      return Math.min(cursorPos, newValue.length);
    }
    
    // Count alphanumeric characters only
    const oldCleanChars = oldValue.replace(/[^A-Za-z0-9]/g, '').length;
    const newCleanChars = newValue.replace(/[^A-Za-z0-9]/g, '').length;
    
    if (newCleanChars > oldCleanChars) {
      // User typed a new character
      switch (newCleanChars) {
        case 1:
        case 2:
        case 3:
          // First 3 characters, cursor at end
          return newValue.length;
        case 4:
          // 4th character typed, cursor after first '-'
          return 5;
        case 5:
        case 6:
        case 7:
          // Characters 5-7, cursor at end
          return newValue.length;
        case 8:
          // 8th character typed, cursor after second '-'
          return 10;
        default:
          return newValue.length;
      }
    }
    
    return Math.min(cursorPos, newValue.length);
  }

  onBlur(): void {
    this.onBlurHandler();
  }

  onFocus(): void {
    this.onFocusHandler();
  }

  override writeValue(value: string): void {
    super.writeValue(value);
  }
}