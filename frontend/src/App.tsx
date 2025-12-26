import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './stores/auth.store';
import { useNotificationStore } from './stores/notification.store';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Soldiers from './pages/Soldiers';
import Missions from './pages/Missions';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: 1,
        },
    },
});

function PrivateRoute({ children }: { children: React.ReactNode }) {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
    const { isAuthenticated, token } = useAuthStore();
    const { connect, disconnect } = useNotificationStore();

    useEffect(() => {
        if (isAuthenticated && token) {
            connect(token);
        } else {
            disconnect();
        }

        return () => {
            disconnect();
        };
    }, [isAuthenticated, token, connect, disconnect]);

    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Dashboard />
                                </Layout>
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/inventory"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Inventory />
                                </Layout>
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/soldiers"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Soldiers />
                                </Layout>
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/missions"
                        element={
                            <PrivateRoute>
                                <Layout>
                                    <Missions />
                                </Layout>
                            </PrivateRoute>
                        }
                    />
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    );
}

export default App;
