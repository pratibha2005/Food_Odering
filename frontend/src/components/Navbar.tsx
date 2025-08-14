// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { useCart } from '../contexts/CartContext';
// import { ShoppingCart, User, Menu, X, LogOut, Shield } from 'lucide-react';

// const Navbar: React.FC = () => {
//   const { user, logout, isAdmin } = useAuth();
//   const { totalItems } = useCart();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//     setIsMenuOpen(false);
//   };

//   return (
//     <nav className="bg-white shadow-lg sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <Link to="/" className="flex items-center space-x-2">
//             <div className="bg-gradient-[#A60A3D] p-2 rounded-lg">
//               <span className="text-white font-bold text-xl">🍕</span>
//             </div>
//             <span className="text-2xl font-bold bg-gradient-[#A60A3D] bg-clip-text text-transparent">
//               FoodieHub
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-8">
//             <Link to="/" className="text-gray-700 hover:[#A60A3D] transition-colors duration-200">
//               Home
//             </Link>
            
//             {user ? (
//               <>
//                 {!isAdmin && (
//                   <>
//                     <Link to="/orders" className="text-gray-700 hover:[#A60A3D] transition-colors duration-200">
//                       My Orders
//                     </Link>
//                     <Link to="/cart" className="relative text-gray-700 hover:[#A60A3D] transition-colors duration-200">
//                       <ShoppingCart className="w-6 h-6" />
//                       {totalItems > 0 && (
//                         <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs animate-bounce">
//                           {totalItems}
//                         </span>
//                       )}
//                     </Link>
//                   </>
//                 )}
                
//                 {isAdmin && (
//                   <Link to="/admin" className="flex items-center space-x-1 text-gray-700 hover:[#A60A3D] transition-colors duration-200">
//                     <Shield className="w-4 h-4" />
//                     <span>Admin Panel</span>
//                   </Link>
//                 )}
                
//                 <div className="flex items-center space-x-2">
//                   <User className="w-5 h-5 text-gray-700" />
//                   <span className="text-gray-700">{user.name}</span>
//                   <button
//                     onClick={handleLogout}
//                     className="flex items-center space-x-1 text-red-600 hover:text-red-700 transition-colors duration-200"
//                   >
//                     <LogOut className="w-4 h-4" />
//                     <span>Logout</span>
//                   </button>
//                 </div>
//               </>
//             ) : (
//               <div className="flex items-center space-x-4">
//                 <Link
//                   to="/login"
//                   className="text-gray-700 hover:text-[#A60A3D] transition-colors duration-200"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="bg-gradient-[#A60A3D] text-white px-4 py-2 rounded-lg hover:[#A60A3D] transition-all duration-200 transform hover:scale-105"
//                 >
//                   Sign Up
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Mobile menu button */}
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="md:hidden flex items-center justify-center w-8 h-8"
//           >
//             {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white border-t border-gray-200 animate-fade-in">
//           <div className="px-2 pt-2 pb-3 space-y-1">
//             <Link
//               to="/"
//               onClick={() => setIsMenuOpen(false)}
//               className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
//             >
//               Home
//             </Link>
            
//             {user ? (
//               <>
//                 {!isAdmin && (
//                   <>
//                     <Link
//                       to="/orders"
//                       onClick={() => setIsMenuOpen(false)}
//                       className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
//                     >
//                       My Orders
//                     </Link>
//                     <Link
//                       to="/cart"
//                       onClick={() => setIsMenuOpen(false)}
//                       className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
//                     >
//                       Cart ({totalItems})
//                     </Link>
//                   </>
//                 )}
                
//                 {isAdmin && (
//                   <Link
//                     to="/admin"
//                     onClick={() => setIsMenuOpen(false)}
//                     className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
//                   >
//                     Admin Panel
//                   </Link>
//                 )}
                
//                 <div className="px-3 py-2 text-gray-700">
//                   Welcome, {user.name}
//                 </div>
//                 <button
//                   onClick={handleLogout}
//                   className="block w-full text-left px-3 py-2 rounded-md text-red-600 hover:bg-red-50 transition-colors duration-200"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link
//                   to="/login"
//                   onClick={() => setIsMenuOpen(false)}
//                   className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   onClick={() => setIsMenuOpen(false)}
//                   className="block px-3 py-2 rounded-md bg-gradient-[#A60A3D] text-white  transition-all duration-200"
//                 >
//                   Sign Up
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;




import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { ShoppingCart, User, Menu, X, LogOut, Shield } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-[#A60A3D] p-2 rounded-lg">
              <span className="text-white font-bold text-xl">🍕</span>
            </div>
            <span className="text-2xl font-bold text-[#A60A3D]">
              FoodieHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-[#A60A3D] transition-colors duration-200">
              Home
            </Link>
            
            {user ? (
              <>
                {!isAdmin && (
                  <>
                    <Link to="/orders" className="text-gray-700 hover:text-[#A60A3D] transition-colors duration-200">
                      My Orders
                    </Link>
                    <Link to="/cart" className="relative text-gray-700 hover:text-[#A60A3D] transition-colors duration-200">
                      <ShoppingCart className="w-6 h-6" />
                      {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-[#A60A3D] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs animate-bounce">
                          {totalItems}
                        </span>
                      )}
                    </Link>
                  </>
                )}
                
                {isAdmin && (
                  <Link to="/admin" className="flex items-center space-x-1 text-gray-700 hover:text-[#A60A3D] transition-colors duration-200">
                    <Shield className="w-4 h-4" />
                    <span>Admin Panel</span>
                  </Link>
                )}
                
                <div className="flex items-center space-x-2">
                  <User className="w-5 h-5 text-gray-700" />
                  <span className="text-gray-700">{user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-[#A60A3D] hover:text-[#8B0832] transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-[#A60A3D] transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-[#A60A3D] text-white px-4 py-2 rounded-lg hover:bg-[#8B0832] transition-all duration-200 transform hover:scale-105"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex items-center justify-center w-8 h-8"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 animate-fade-in">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            >
              Home
            </Link>
            
            {user ? (
              <>
                {!isAdmin && (
                  <>
                    <Link
                      to="/orders"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      My Orders
                    </Link>
                    <Link
                      to="/cart"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Cart ({totalItems})
                    </Link>
                  </>
                )}
                
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                  >
                    Admin Panel
                  </Link>
                )}
                
                <div className="px-3 py-2 text-gray-700">
                  Welcome, {user.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-md text-[#A60A3D] hover:bg-red-50 transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 rounded-md bg-[#A60A3D] text-white hover:bg-[#8B0832] transition-all duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
