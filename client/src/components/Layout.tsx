import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { logout } from '../store/slices/authSlice';
import cookies from 'js-cookie';
import { useGetUserByIdQuery } from '../store/api/authApi';
interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isAuthenticated,   setIsAuthenticated] = useState(cookies.get("token") || null);
  const router = useNavigate();
const user = JSON.parse(cookies.get("user") || '{}')
  useEffect(() => {
    setIsAuthenticated(cookies.get("token") || null);
  }, [router]);

  
  const userId = user?.id;
  
  // Fetch user details if authenticated and we have userId
  const { data: userData } = useGetUserByIdQuery(userId, {
    skip: !isAuthenticated || !userId,
  });

  // Use fetched user data or fallback to Redux state
  const currentUser = userData?.data || user;

  console.log("currentUser", currentUser, user );
  
  const handleLogout = () => {
    logout();
    cookies.remove('token');
    cookies.remove('refreshToken');
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="text-xl font-bold text-primary-600">
              E-Commerce
            </Link>
            
            <nav className="flex items-center space-x-8">
              <Link to="/products" className="text-gray-700 hover:text-primary-600">
                Products
              </Link>
              
              {isAuthenticated && currentUser?.role === 'admin' ? (
                <div className="flex items-center space-x-4">
                  <Link to="/admin" className="text-gray-700 hover:text-primary-600">
                    Admin Dashboard
                  </Link>
                  
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-gray-600" />
                    <span className="text-sm text-gray-700">
                      Admin: {currentUser?.firstName} {currentUser?.lastName}
                    </span>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-700 hover:text-red-600"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : isAuthenticated ? (
                <div className="flex items-center space-x-4">
                  <Link to="/cart" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600">
                    <ShoppingCart className="h-5 w-5" />
                    <span>Cart</span>
                  </Link>
                  
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-gray-600" />
                    <span className="text-sm text-gray-700">
                      {currentUser?.firstName} {currentUser?.lastName}
                    </span>
                  </div>
                  
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-gray-700 hover:text-red-600"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-primary-600"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
                  >
                    Register
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p>&copy; 2024 E-Commerce Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
