export function setupMobileViewport() {
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', () => {
      document.documentElement.style.height = `${window.visualViewport.height}px`;
    });
  }
}
