/**
 * Common types and interfaces for IEBEM UI Components Library
 */

export type ComponentSize = 'sm' | 'md' | 'lg';
export type SystemColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

export interface SelectOption {
  value: any;
  label: string;
  disabled?: boolean;
  icon?: string;
  description?: string;
}

export interface TableColumn {
  key: string;
  header: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface TableAction {
  icon: string;
  label: string;
  action: string;
  color?: SystemColor;
  disabled?: (item: any) => boolean;
}