import React, {useEffect} from 'react';
import {Route, Routes, useLocation} from 'react-router-dom';
import {AnimatePresence} from 'framer-motion';

// Pages
import Welcome from './pages/Welcome';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Home from './pages/Home';
import UserProfile from './pages/UserProfile';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

// Components
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminRoute from './components/common/AdminRoute';
import Navbar from './components/common/Navbar';

function App() {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const isAuthPage = location.pathname === '/signin' ||
        location.pathname === '/signup' ||
        location.pathname === '/';

    return (
        <div className="flex flex-col min-h-screen">
            {!isAuthPage && <Navbar/>}

            <main className="flex-grow">
                <AnimatePresence mode="wait">
                    <Routes location={location} key={location.pathname}>
                        <Route path="/" element={<Welcome/>}/>
                        <Route path="/signin" element={<SignIn/>}/>
                        <Route path="/signup" element={<SignUp/>}/>
                        <Route path="/home" element={
                            <ProtectedRoute>
                                <Home/>
                            </ProtectedRoute>
                        }/>
                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <UserProfile/>
                            </ProtectedRoute>
                        }/>
                        <Route path="/admin/*" element={
                            <AdminRoute>
                                <AdminDashboard/>
                            </AdminRoute>
                        }/>
                        <Route path="*" element={<NotFound/>}/>
                    </Routes>
                </AnimatePresence>
            </main>

        </div>
    );
}

export default App;
