import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Portfolio() {
    return (
        <>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-page">
                Skip to content
            </a>
            {/* The navigation floats over the page as a liquid glass bar: at the top on desktop, at the bottom on phones */}
            <Navbar />
            <div className="mx-auto flex h-12 max-w-site items-center px-5 pt-6 box-content md:px-10 lg:pt-7">
                <a href="#top" className="text-[15px] font-semibold text-ink">Chandan Pathak</a>
            </div>
            <main id="main" className="mx-auto max-w-site px-5 md:px-10">
                <Hero />
                <About />
                <Projects />
                <Skills />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

function App() {
    return (
        <Routes>
            <Route path="*" element={<Portfolio />} />
        </Routes>
    );
}

export default App;
