import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { CartProvider } from './context/CartContext';
import { GenderPaletteProvider } from './context/GenderPaletteContext';
import { LanguageProvider } from './context/LanguageContext';
import { ModalProvider } from './context/ModalContext';
import { ThemeProvider } from './context/ThemeContext';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/rtl.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <GenderPaletteProvider>
          <CartProvider>
            <ModalProvider>
              <App />
            </ModalProvider>
          </CartProvider>
        </GenderPaletteProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
