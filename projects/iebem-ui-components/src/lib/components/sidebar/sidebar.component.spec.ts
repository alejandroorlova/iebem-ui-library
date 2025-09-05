import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { SidebarComponent, SidebarConfig } from './sidebar.component';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { Component } from '@angular/core';

@Component({
  template: ''
})
class DummyComponent { }

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;
  let router: Router;

  const mockConfig: SidebarConfig = {
    logo: {
      icon: 'graduation-cap',
      title: 'Test App',
      subtitle: 'Test Subtitle'
    },
    version: '1.0.0',
    copyright: 'Test © 2025',
    collapsible: true,
    persistCollapsedState: false,
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'tachometer-alt',
        route: '/dashboard'
      },
      {
        id: 'users',
        label: 'Users',
        icon: 'users',
        children: [
          {
            id: 'user-list',
            label: 'User List',
            icon: 'list',
            route: '/users/list'
          },
          {
            id: 'user-create',
            label: 'Create User',
            icon: 'plus',
            route: '/users/create'
          }
        ]
      }
    ]
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SidebarComponent,
        CommonModule,
        RouterTestingModule.withRoutes([
          { path: 'dashboard', component: DummyComponent },
          { path: 'users/list', component: DummyComponent },
          { path: 'users/create', component: DummyComponent }
        ])
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    
    component.config = mockConfig;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display logo title', () => {
    const titleElement = fixture.nativeElement.querySelector('.sidebar-logo-title');
    expect(titleElement.textContent.trim()).toBe('Test App');
  });

  it('should display logo subtitle', () => {
    const subtitleElement = fixture.nativeElement.querySelector('.sidebar-logo-subtitle');
    expect(subtitleElement.textContent.trim()).toBe('Test Subtitle');
  });

  it('should show menu items', () => {
    const menuItems = fixture.nativeElement.querySelectorAll('.sidebar-item');
    expect(menuItems.length).toBe(2);
  });

  it('should handle logo click', () => {
    spyOn(component.logoClick, 'emit');
    
    const logoHeader = fixture.nativeElement.querySelector('.sidebar-header');
    logoHeader.click();
    
    expect(component.logoClick.emit).toHaveBeenCalled();
  });

  it('should toggle collapse when collapse button is clicked', () => {
    component.isDesktop = true;
    component.isCollapsed = false;
    fixture.detectChanges();

    spyOn(component.collapseChange, 'emit');

    const collapseBtn = fixture.nativeElement.querySelector('.sidebar-collapse-btn');
    collapseBtn.click();

    expect(component.isCollapsed).toBe(true);
    expect(component.collapseChange.emit).toHaveBeenCalledWith(true);
  });

  it('should expand submenu when parent item is clicked', () => {
    const parentItem = component.config.items[1]; // Users item
    
    component.handleItemClick(parentItem);
    
    expect(component.isExpanded(parentItem.id)).toBe(true);
  });

  it('should collapse submenu when parent item is clicked again', () => {
    const parentItem = component.config.items[1]; // Users item
    
    // First click to expand
    component.handleItemClick(parentItem);
    expect(component.isExpanded(parentItem.id)).toBe(true);
    
    // Second click to collapse
    component.handleItemClick(parentItem);
    expect(component.isExpanded(parentItem.id)).toBe(false);
  });

  it('should emit toggleSidebar when closeSidebar is called', () => {
    spyOn(component.toggleSidebar, 'emit');
    
    component.closeSidebar();
    
    expect(component.toggleSidebar.emit).toHaveBeenCalled();
  });

  it('should identify items with children', () => {
    const itemWithChildren = component.config.items[1]; // Users item
    const itemWithoutChildren = component.config.items[0]; // Dashboard item
    
    expect(component.hasChildren(itemWithChildren)).toBe(true);
    expect(component.hasChildren(itemWithoutChildren)).toBe(false);
  });

  it('should check if item is visible', () => {
    const visibleItem = component.config.items[0];
    const hiddenItem = { ...component.config.items[0], hidden: true };
    
    expect(component.isItemVisible(visibleItem)).toBe(true);
    expect(component.isItemVisible(hiddenItem)).toBe(false);
  });

  it('should handle item click and emit itemClick', () => {
    spyOn(component.itemClick, 'emit');
    
    const item = component.config.items[0];
    component.handleItemClick(item);
    
    expect(component.itemClick.emit).toHaveBeenCalledWith(item);
  });

  it('should not handle click for disabled items', () => {
    const disabledItem = { ...component.config.items[0], disabled: true };
    spyOn(component.itemClick, 'emit');
    
    component.handleItemClick(disabledItem);
    
    expect(component.itemClick.emit).not.toHaveBeenCalled();
  });

  it('should check screen size on window resize', () => {
    spyOn(component, 'checkScreenSize' as any);
    
    // Simulate window resize
    window.dispatchEvent(new Event('resize'));
    
    expect((component as any).checkScreenSize).toHaveBeenCalled();
  });
});