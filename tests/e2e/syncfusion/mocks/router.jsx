import React from 'react';
export function BrowserRouter({ children }) { return <>{children}</>; }
export function Link({ to = '/', children, ...props }) { return <a href={to} {...props}>{children}</a>; }
export function NavLink({ to = '/', children, className, end: _end, ...props }) {
  const activeClass = typeof className === 'function' ? className({ isActive: to === '/dashboard/workouts' }) : className;
  return <a href={to} className={activeClass} {...props}>{children}</a>;
}
export function useLocation() { return { pathname: '/dashboard/workouts', search: '', state: null }; }

