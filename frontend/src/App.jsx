import { BrowserRouter } from 'react-router-dom';
import { AnimatedRoutes, ScrollToTop } from './components/AnimatedRoutes.jsx';
import { CustomCursor } from './components/CustomCursor.jsx';
import { Footer } from './components/Footer.jsx';
import { Navbar } from './components/Navbar.jsx';
import { StarfieldBackground } from './components/StarfieldBackground.jsx';
import { UltronAssistant } from './components/UltronAssistant.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <StarfieldBackground />
      <CustomCursor />
      <ScrollToTop />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <UltronAssistant />
    </BrowserRouter>
  );
}
