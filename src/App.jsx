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
            {/* Same width and padding as the page below, and as tall as the glass bar, so the name lines up with both */}
            <div className="mx-auto max-w-site px-5 md:px-10">
                <div className="mt-4 flex h-10 items-center lg:mt-6 lg:h-12">
                    <a href="#top" className="text-[15px] font-semibold text-ink">Chandan Pathak</a>
                </div>
            </div>
            <main id="main" className="mx-auto max-w-site px-5 md:px-10">
                <Hero />
                {/* Same order as the navigation: About's menu covers About, Experience, Skills and Education */}
                <About />
                <Skills />
                <Projects />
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
