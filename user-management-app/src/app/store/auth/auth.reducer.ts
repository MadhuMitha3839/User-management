import { createReducer, on } from '@ngrx/store';
import { AuthState } from '../../shared/models/auth.model';
import * as AuthActions from './auth.actions';

export const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  error: null,
  loading: false
};

export const authReducer = createReducer(
  initialState,

  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(AuthActions.loginSuccess, (state, { user }) => ({
    ...state,
    isAuthenticated: true,
    user,
    loading: false,
    error: null
  })),

  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    isAuthenticated: false,
    user: null,
    loading: false,
    error
  })),

  on(AuthActions.logout, (state) => ({
    ...state,
    isAuthenticated: false,
    user: null,
    error: null,
    loading: false
  })),

  on(AuthActions.checkAuthStatus, (state) => state)
);