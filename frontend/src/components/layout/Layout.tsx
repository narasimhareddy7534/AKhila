import { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Package, Users, Target, Bell, LogOut } from 'lucide-react';
import { useAuthStore } from '../../stores/auth.store';
import { useNotificationStore } from '../../stores/notification.store';

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const location = useLocation();
    const { user, logout } = useAuthStore();
    const unreadCount = useNotificationStore((state) => state.unreadCount);

    const navigation = [
        { name: 'Dashboard', href: '/', icon: Shield },
        { name: 'Inventory', href: '/inventory', icon: Package },
        { name: 'Soldiers', href: '/soldiers', icon: Users },
        { name: 'Missions', href: '/missions', icon: Target },
    ];

    const isActive = (path: string) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar */}
            <div className="fixed inset-y-0 left-0 w-64 bg-background-surface border-r border-gray-700">
                <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-700">
                        <Shield className="w-8 h-8 text-accent" />
                        <div>
                            <h1 className="text-xl font-bold text-gray-50">Army Logistics</h1>
                            <p className="text-xs text-gray-400">Operations Management</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-6 space-y-2">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive(item.href)
                                            ? 'bg-primary text-white'
                                            : 'text-gray-300 hover:bg-background-hover'
                                        }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* User Info */}
                    <div className="px-4 py-4 border-t border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-200">{user?.fullName}</p>
                                <p className="text-xs text-gray-400">{user?.role}</p>
                            </div>
                            <button
                                onClick={logout}
                                className="p-2 text-gray-400 hover:text-gray-200 hover:bg-background-hover rounded-lg transition-all"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="pl-64">
                {/* Top Bar */}
                <div className="sticky top-0 z-10 bg-background-surface border-b border-gray-700 px-8 py-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-50">
                            {navigation.find((item) => isActive(item.href))?.name || 'Dashboard'}
                        </h2>

                        <Link
                            to="/notifications"
                            className="relative p-2 text-gray-400 hover:text-gray-200 hover:bg-background-hover rounded-lg transition-all"
                        >
                            <Bell className="w-6 h-6" />
                            {unreadCount > 0 && (
                                <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-600 rounded-full">
                                    {unreadCount > 9 ? '9+' : unreadCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>

                {/* Page Content */}
                <main className="p-8">{children}</main>
            </div>
        </div>
    );
}
