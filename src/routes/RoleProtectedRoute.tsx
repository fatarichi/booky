// import { Navigate, Outlet } from 'react-router-dom';
// import { useAppSelector } from '../redux/store/hooks';

// interface Props {
//   allowRoles: Array<'user' | 'admin'>;
// }

// export default function RoleProtectedRoute({ allowRoles }: Props) {
//   const { user, isAuthenticated } = useAppSelector((state) => state.auth);

//   // Belum login → arahkan ke login
//   if (!isAuthenticated) return <Navigate to='/login' replace />;

//   // Role tidak diizinkan → redirect berdasarkan role
//   if (user && !allowRoles.includes(user.role)) {
//     return (
//       <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/'} replace />
//     );
//   }

//   return <Outlet />;
// }
