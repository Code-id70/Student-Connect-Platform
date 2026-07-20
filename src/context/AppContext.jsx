import { createContext, useContext, useReducer, useEffect } from 'react';

const initialState = {
  user: null,
  posts: []
};

export const ACTION_TYPES = { // eslint-disable-line react-refresh/only-export-components
  REGISTER_USER: 'REGISTER_USER',
  ADD_POST: 'ADD_POST',
  TOGGLE_LIKE: 'TOGGLE_LIKE',
  DELETE_POST: 'DELETE_POST'
};

const appReducer = (state, action) => {
  switch (action.type) {
    case ACTION_TYPES.REGISTER_USER:
      return {
        ...state,
        user: action.payload
      };
      
    case ACTION_TYPES.ADD_POST:
      return {
        ...state,
        posts: [action.payload, ...state.posts]
      };
      
    case ACTION_TYPES.TOGGLE_LIKE:
      return {
        ...state,
        posts: state.posts.map(post =>
          post.id === action.payload
            ? {
                ...post,
                likes: post.liked ? post.likes - 1 : post.likes + 1,
                liked: !post.liked
              }
            : post
        )
      };
      
    case ACTION_TYPES.DELETE_POST:
      return {
        ...state,
        posts: state.posts.filter(post => post.id !== action.payload)
      };
      
    default:
      return state;
  }
};

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  useEffect(() => {
    const savedUser = localStorage.getItem('student_user');
    const savedPosts = localStorage.getItem('student_posts');
    
    if (savedUser) {
      dispatch({ type: ACTION_TYPES.REGISTER_USER, payload: JSON.parse(savedUser) });
    }
    if (savedPosts) {
      const parsedPosts = JSON.parse(savedPosts);
      parsedPosts.forEach(post => {
        dispatch({ type: ACTION_TYPES.ADD_POST, payload: post });
      });
    }
  }, []);
  
  useEffect(() => {
    if (state.posts.length > 0 || localStorage.getItem('student_posts')) {
      localStorage.setItem('student_posts', JSON.stringify(state.posts));
    }
  }, [state.posts]);
  
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('student_user', JSON.stringify(state.user));
    }
  }, [state.user]);
  
  return (
    <AppContext.Provider value={{ state, dispatch, ACTION_TYPES }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => { // eslint-disable-line react-refresh/only-export-components
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};