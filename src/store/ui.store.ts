import { create } from 'zustand';

export interface UiState {
  isSidebarOpen: boolean;
  isMobileMenuOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
}

export const useUiStore = create<UiState>()((set) => ({
  isSidebarOpen: false,
  isMobileMenuOpen: false,

  openSidebar: () => set({ isSidebarOpen: true }),
  closeSidebar: () => set({ isSidebarOpen: false }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));

export const selectIsSidebarOpen = (state: UiState): boolean => state.isSidebarOpen;
export const selectIsMobileMenuOpen = (state: UiState): boolean => state.isMobileMenuOpen;
