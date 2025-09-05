import { Component, Input, Output, EventEmitter, OnInit, HostListener, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd, NavigationError } from '@angular/router';
import { filter, takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

export interface SidebarMenuItem {
  id: string;
  label: string;
  icon: string;
  route?: string;
  children?: SidebarMenuItem[];
  badge?: string | number;
  disabled?: boolean;
  divider?: boolean;
  hidden?: boolean;
  onClick?: () => void;
  tooltip?: string;
  permission?: string | string[];
  target?: '_blank' | '_self';
}

export interface SidebarLogo {
  icon: string;
  title: string;
  subtitle?: string;
  image?: string;
  onClick?: () => void;
}

export interface SidebarConfig {
  logo?: SidebarLogo;
  version?: string;
  copyright?: string;
  collapsible?: boolean;
  persistCollapsedState?: boolean;
  items: SidebarMenuItem[];
}

@Component({
  selector: 'iui-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SidebarComponent implements OnInit, OnDestroy {
  @Input() 
  set isOpen(value: boolean) {
    this._isOpen = value;
    this.updateBodyScroll();
  }
  
  get isOpen(): boolean {
    return this._isOpen;
  }
  
  private _isOpen = true;
  
  @Input() config: SidebarConfig = {
    logo: {
      icon: 'graduation-cap',
      title: 'IEBEM',
      subtitle: 'Admin Panel'
    },
    version: '1.0.0',
    copyright: 'IEBEM © 2025',
    collapsible: true,
    persistCollapsedState: true,
    items: []
  };
  
  @Output() toggleSidebar = new EventEmitter<void>();
  @Output() itemClick = new EventEmitter<SidebarMenuItem>();
  @Output() collapseChange = new EventEmitter<boolean>();
  @Output() logoClick = new EventEmitter<void>();

  // Variables internas
  isCollapsed = false;
  isDesktop = true;
  expandedItems = new Set<string>();
  currentRoute = '';
  private destroy$ = new Subject<void>();

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Restaurar estado colapsado si está habilitado
    if (this.config.persistCollapsedState) {
      this.restoreCollapsedState();
    }

    // Subscribe to route changes
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd || event instanceof NavigationError),
        takeUntil(this.destroy$)
      )
      .subscribe((event) => {
        if (event instanceof NavigationEnd) {
          this.currentRoute = event.url;
          this.updateExpandedItems();
          
          // Cerrar sidebar en móvil después de navegación
          if (!this.isDesktop && this.isOpen) {
            this.collapseAllSubmenus();
            setTimeout(() => {
              this.closeSidebar();
            }, 100);
          }
        }
      });

    this.currentRoute = this.router.url;
    this.updateExpandedItems();
    this.checkScreenSize();
    this.updateBodyScroll();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    
    // Limpiar estilos del body
    document.body.classList.remove('sidebar-mobile-open');
    document.body.style.overflow = '';
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkScreenSize();
    this.updateBodyScroll();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.isDesktop && this.isOpen) {
      const target = event.target as HTMLElement;
      const sidebar = target.closest('.sidebar-container');
      const headerButton = target.closest('button');
      const header = target.closest('header');
      
      if (!sidebar && !header && !headerButton) {
        this.closeSidebar();
      }
    }
  }

  trackByItemId(index: number, item: SidebarMenuItem): string {
    return item.id;
  }

  hasChildren(item: SidebarMenuItem): boolean {
    return !!(item.children && item.children.length > 0);
  }

  isExpanded(itemId: string): boolean {
    return this.expandedItems.has(itemId);
  }

  isItemActive(item: SidebarMenuItem): boolean {
    if (item.route) {
      return this.currentRoute === item.route || 
             this.currentRoute.startsWith(item.route + '/');
    }
    
    if (item.children) {
      return item.children.some(child => this.isItemActive(child));
    }
    
    return false;
  }

  isItemVisible(item: SidebarMenuItem): boolean {
    return !item.hidden;
  }

  get logoConfig() {
    return this.config.logo || {
      icon: 'graduation-cap',
      title: 'IEBEM',
      subtitle: 'Admin Panel'
    };
  }

  handleItemClick(item: SidebarMenuItem): void {
    if (item.disabled) return;

    // Manejar expansión/colapso
    if (this.hasChildren(item)) {
      this.toggleExpansion(item.id);
    }

    // Ejecutar función onClick
    if (item.onClick) {
      item.onClick();
    }

    // Navegar si tiene ruta
    if (item.route && !this.hasChildren(item)) {
      if (item.target === '_blank') {
        window.open(item.route, '_blank');
      } else {
        this.router.navigate([item.route]);
      }
    }

    this.itemClick.emit(item);
  }

  handleLogoClick(): void {
    if (this.logoConfig.onClick) {
      this.logoConfig.onClick();
    }
    this.logoClick.emit();
  }

  toggleExpansion(itemId: string): void {
    if (!this.isDesktop || !this.isCollapsed) {
      if (this.expandedItems.has(itemId)) {
        this.expandedItems.delete(itemId);
      } else {
        this.expandedItems.clear();
        this.expandedItems.add(itemId);
      }
    }
  }

  toggleCollapse(): void {
    this.isCollapsed = !this.isCollapsed;
    
    if (this.isCollapsed) {
      this.expandedItems.clear();
    } else {
      this.updateExpandedItems();
    }
    
    if (this.config.persistCollapsedState) {
      this.saveCollapsedState();
    }
    
    this.collapseChange.emit(this.isCollapsed);
  }

  closeSidebar(): void {
    if (!this.isDesktop) {
      this.collapseAllSubmenus();
    }
    
    this.toggleSidebar.emit();
    this.updateBodyScroll();
  }

  collapseAllSubmenus(): void {
    this.expandedItems.clear();
  }

  private updateBodyScroll(): void {
    if (!this.isDesktop) {
      if (this.isOpen) {
        document.body.classList.add('sidebar-mobile-open');
        document.body.style.overflow = 'hidden';
        this.collapseAllSubmenus();
      } else {
        document.body.classList.remove('sidebar-mobile-open');
        document.body.style.overflow = '';
      }
    } else {
      document.body.classList.remove('sidebar-mobile-open');
      document.body.style.overflow = '';
    }
  }

  getSidebarLinkClasses(): string {
    return this.isCollapsed 
      ? 'px-3 py-3 justify-center' 
      : 'px-4 py-4';
  }

  getTooltipText(item: SidebarMenuItem): string | null {
    if (this.isCollapsed) {
      return item.tooltip || item.label;
    }
    return item.tooltip || null;
  }

  private updateExpandedItems(): void {
    if (this.isCollapsed && this.isDesktop) return;
    
    let foundActiveParent = false;
    this.config.items.forEach(item => {
      if (item.children && !foundActiveParent) {
        const hasActiveChild = item.children.some(child => this.isItemActive(child));
        if (hasActiveChild) {
          this.expandedItems.clear();
          this.expandedItems.add(item.id);
          foundActiveParent = true;
        }
      }
    });
  }

  private checkScreenSize(): void {
    const wasDesktop = this.isDesktop;
    this.isDesktop = window.innerWidth >= 1024;
    
    if (!this.isDesktop) {
      this.isCollapsed = false;
      if (wasDesktop && !this.isDesktop) {
        this.collapseAllSubmenus();
        this.closeSidebar();
      }
    } else {
      if (!wasDesktop && this.isDesktop && !this.isOpen) {
        this.toggleSidebar.emit();
        setTimeout(() => {
          this.updateExpandedItems();
        }, 100);
      }
    }
  }

  private saveCollapsedState(): void {
    try {
      localStorage.setItem('sidebar-collapsed', JSON.stringify(this.isCollapsed));
    } catch (error) {
      console.warn('Could not save sidebar collapsed state:', error);
    }
  }

  private restoreCollapsedState(): void {
    try {
      const saved = localStorage.getItem('sidebar-collapsed');
      if (saved !== null) {
        this.isCollapsed = JSON.parse(saved);
      }
    } catch (error) {
      console.warn('Could not restore sidebar collapsed state:', error);
    }
  }
}