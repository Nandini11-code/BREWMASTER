/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrewSimulator from './components/BrewSimulator';
import BrewingGuides from './components/BrewingGuides';
import About from './components/About';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BrewSimulator />
      <BrewingGuides />
      <About />
      <Footer />
    </main>
  );
}
