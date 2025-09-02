import { Component, Input } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';

/**
 * Base class for form controls implementing ControlValueAccessor
 * Provides common functionality for all form control components
 */
@Component({
  template: ''
})
export abstract class FormControlBase implements ControlValueAccessor {
  protected _disabled = false;
  protected _value: any = '';
  protected _focused = false;
  private _onChangeCallback: (value: any) => void = () => {};
  private _onTouchedCallback: () => void = () => {};

  get value(): any {
    return this._value;
  }

  get focused(): boolean {
    return this._focused;
  }

  // ControlValueAccessor implementation
  writeValue(value: any): void {
    this._value = value ?? '';
  }

  registerOnChange(fn: (value: any) => void): void {
    this._onChangeCallback = fn;
  }

  registerOnTouched(fn: () => void): void {
    this._onTouchedCallback = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabled = isDisabled;
  }

  // Protected methods for subclasses
  protected onInputHandler(value: any): void {
    this._value = value;
    this._onChangeCallback(value);
  }

  protected onFocusHandler(): void {
    this._focused = true;
  }

  protected onBlurHandler(): void {
    this._focused = false;
    this._onTouchedCallback();
  }

  protected generateId(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}