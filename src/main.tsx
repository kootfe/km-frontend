import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Acuount Pages
import Me from "./pages/auth/me";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

// Char Sheet
import Sheet from "./pages/sheet/list";
import CrtSheet from "./pages/sheet/create";
import BuildSheet from "./pages/sheet/builder";

// UI
import Root from "./pages/root";
import About from "./pages/aboutme";
import Layout from './comps/layout.tsx';

import "./css/bar.css";
import "./css/main.css";
import "./css/border.css";
import "./css/shb.css";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/auth">
                        <Route path="register" element={<Register />} />
                        <Route path="login" element={<Login />} />
                    </Route>

                    <Route path="/sheet">
                        <Route path="list" element={<Sheet />} />
                        <Route path="create" element={<CrtSheet />} />
                        <Route path="build" element={<BuildSheet />} />
                    </Route>

                    <Route path="/me" element={<Me />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/" element={<Root />} />
                    <Route path="*" element={<p>404 - Kittens got too crazy</p>} />
                </Route>
            </Routes>
        </BrowserRouter>
    </StrictMode>
)
