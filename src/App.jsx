import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SiteLogo from './components/SiteLogo';
import Sidebar from './components/Sidebar';
import Profile from './components/Profile';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Portfolio() {
    return (
        <>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-page">
                Skip to content
            </a>
            {/* A liquid glass bar: at the top on desktop, at the bottom on phones */}
            <SiteLogo />
            <Navbar />
            <main id="main" className="mx-auto max-w-site px-5 pb-20 pt-10 md:px-10 lg:pb-24 lg:pt-[120px]">
                {/* A one-page CV: name, links, skills and education in the sidebar; the rest in the main column,
                    in the same order as the navigation so the selected tab never jumps back */}
                <div id="top" className="flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-16">
                    <Sidebar />
                    <div className="flex min-w-0 flex-1 flex-col gap-14">
                        <Profile />
                        <Experience />
                        <Projects />
                        <Contact />
                    </div>
                </div>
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
