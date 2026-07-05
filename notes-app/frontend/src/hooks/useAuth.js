import { useAuthContext } from '../context/AuthContext.jsx';

/**
 * Thin re-export so components can `import { useAuth } from '../hooks/useAuth'`
 * without knowing the context lives in AuthContext.jsx.
 */
export const useAuth = useAuthContext;
