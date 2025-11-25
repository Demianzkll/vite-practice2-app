import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

import { Home } from "./pages/Home";
import { About } from "./pages/About";

import { useState } from "react";

export function App(){

    const [currentPage, setCurrentPage] = useState('home');

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header 
                activePage={currentPage}
                onNavigate={(page) => setCurrentPage(page)}
            />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-12">
                
                {currentPage === 'home' && <Home />}
                {currentPage === 'about' && <About />}

            </main>
            <Footer />
        </div>
    )
}