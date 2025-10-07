import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload,
        error: null
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        error: action.payload
      };
    case 'SIGNUP_START':
      return {
        ...state,
        loading: true,
        error: null
      };
    case 'SIGNUP_SUCCESS':
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload,
        error: null
      };
    case 'SIGNUP_FAILURE':
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        error: action.payload
      };
    case 'LOGOUT':
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        error: null
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
    case 'LOAD_USER':
      return {
        ...state,
        isAuthenticated: action.payload ? true : false,
        user: action.payload,
        loading: false
      };
    default:
      return state;
  }
};

const initialState = {
  isAuthenticated: false,
  user: null,
  loading: true, 
  error: null
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize demo user and load saved user
  useEffect(() => {
    // Ensure demo user exists first
    const ensureDemoUser = () => {
      try {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const demoUserExists = users.some(u => u.email === 'admin@gmail.com');
        
        if (!demoUserExists) {
          const demoUser = {
            id: 'demo-user-1',
            firstName: 'Demo',
            lastName: 'User',
            email: 'admin@gmail.com',
            password: 'admin@123',
            createdAt: new Date().toISOString()
          };
          users.push(demoUser);
          localStorage.setItem('users', JSON.stringify(users));
          console.log('Demo user created successfully');
        }
      } catch (error) {
        console.error('Error ensuring demo user:', error);
        // Create fresh users array if localStorage is corrupted
        const demoUser = {
          id: 'demo-user-1',
          firstName: 'Demo',
          lastName: 'User',
          email: 'admin@gmail.com',
          password: 'admin@123',
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('users', JSON.stringify([demoUser]));
      }
    };

    // Load saved user after ensuring demo user exists
    const loadSavedUser = () => {
      try {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          dispatch({ type: 'LOAD_USER', payload: JSON.parse(savedUser) });
        } else {
          dispatch({ type: 'LOAD_USER', payload: null });
        }
      } catch (error) {
        console.error('Error loading saved user:', error);
        dispatch({ type: 'LOAD_USER', payload: null });
      }
    };

    ensureDemoUser();
    loadSavedUser();
  }, []);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('user', JSON.stringify(state.user));
    } else {
      localStorage.removeItem('user');
    }
  }, [state.user]);

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      // Ensure demo user exists before attempting login
      const ensureDemoUser = () => {
        try {
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          const demoUserExists = users.some(u => u.email === 'admin@gmail.com');
          
          if (!demoUserExists) {
            const demoUser = {
              id: 'demo-user-1',
              firstName: 'Demo',
              lastName: 'User',
              email: 'admin@gmail.com',
              password: 'admin@123',
              createdAt: new Date().toISOString()
            };
            users.push(demoUser);
            localStorage.setItem('users', JSON.stringify(users));
            console.log('Demo user created during login');
          }
        } catch (error) {
          console.error('Error ensuring demo user during login:', error);
          // Create fresh users array if localStorage is corrupted
          const demoUser = {
            id: 'demo-user-1',
            firstName: 'Demo',
            lastName: 'User',
            email: 'admin@gmail.com',
            password: 'admin@123',
            createdAt: new Date().toISOString()
          };
          localStorage.setItem('users', JSON.stringify([demoUser]));
        }
      };

      ensureDemoUser();

      // Get users from localStorage
      let users;
      try {
        users = JSON.parse(localStorage.getItem('users') || '[]');
      } catch (error) {
        console.error('Error parsing users from localStorage:', error);
        throw new Error('Unable to access user data. Please try again.');
      }

      // Find user with matching credentials
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        const { password: _, ...userWithoutPassword } = user;
        dispatch({ type: 'LOGIN_SUCCESS', payload: userWithoutPassword });
        return { success: true };
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const signup = async (userData) => {
    dispatch({ type: 'SIGNUP_START' });
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const { firstName, lastName, email, password } = userData;
      
      if (!firstName || !lastName || !email || !password) {
        throw new Error('All fields are required');
      }

      // Ensure demo user exists before signup
      const ensureDemoUser = () => {
        try {
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          const demoUserExists = users.some(u => u.email === 'admin@gmail.com');
          
          if (!demoUserExists) {
            const demoUser = {
              id: 'demo-user-1',
              firstName: 'Demo',
              lastName: 'User',
              email: 'admin@gmail.com',
              password: 'admin@123',
              createdAt: new Date().toISOString()
            };
            users.push(demoUser);
            localStorage.setItem('users', JSON.stringify(users));
          }
        } catch (error) {
          console.error('Error ensuring demo user during signup:', error);
          // Create fresh users array if localStorage is corrupted
          const demoUser = {
            id: 'demo-user-1',
            firstName: 'Demo',
            lastName: 'User',
            email: 'admin@gmail.com',
            password: 'admin@123',
            createdAt: new Date().toISOString()
          };
          localStorage.setItem('users', JSON.stringify([demoUser]));
        }
      };

      ensureDemoUser();

      // Get users from localStorage
      let users;
      try {
        users = JSON.parse(localStorage.getItem('users') || '[]');
      } catch (error) {
        console.error('Error parsing users from localStorage:', error);
        throw new Error('Unable to access user data. Please try again.');
      }

      // Check if user already exists
      const existingUser = users.find(u => u.email === email);
      
      if (existingUser) {
        throw new Error('User with this email already exists');
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        firstName,
        lastName,
        email,
        password, 
        createdAt: new Date().toISOString()
      };
      
      // Add new user to users array
      users.push(newUser);
      
      try {
        localStorage.setItem('users', JSON.stringify(users));
      } catch (error) {
        console.error('Error saving user to localStorage:', error);
        throw new Error('Unable to save user data. Please try again.');
      }
      
      const { password: _, ...userWithoutPassword } = newUser;
      dispatch({ type: 'SIGNUP_SUCCESS', payload: userWithoutPassword });
      return { success: true };
    } catch (error) {
      dispatch({ type: 'SIGNUP_FAILURE', payload: error.message });
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value = {
    ...state,
    login,
    signup,
    logout,
    clearError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
