import { Component, HostListener, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ThemeService } from '../core/services/theme.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, CommonModule],
  templateUrl: './layout.component.html',
})
export class LayoutComponent {
  private readonly SIDEBAR_TRANSITION_MS = 320;
  themeService = inject(ThemeService);
  isSidebarCollapsed = false;
  isSidebarMobileOpen = false;

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  isDarkMode(): boolean {
    return this.themeService.currentTheme() === 'medflow-dark';
  }

  toggleMobileSidebar(): void {
    this.isSidebarMobileOpen = !this.isSidebarMobileOpen;
  }

  closeMobileSidebar(): void {
    this.isSidebarMobileOpen = false;
  }

  toggleSidebarCollapse(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;

    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, this.SIDEBAR_TRANSITION_MS);
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth >= 1024 && this.isSidebarMobileOpen) {
      this.isSidebarMobileOpen = false;
    }
  }
}
