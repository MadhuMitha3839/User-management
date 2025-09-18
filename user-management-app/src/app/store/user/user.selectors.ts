import { createSelector, createFeatureSelector } from '@ngrx/store';
import { UserState } from '../../shared/models/user.model';

export const selectUserState = createFeatureSelector<UserState>('users');

export const selectAllUsers = createSelector(
  selectUserState,
  (state: UserState) => state.users
);

export const selectUsersLoading = createSelector(
  selectUserState,
  (state: UserState) => state.loading
);

export const selectUsersError = createSelector(
  selectUserState,
  (state: UserState) => state.error
);

export const selectUsersCount = createSelector(
  selectAllUsers,
  (users) => users.length
);

export const selectUserById = (id: number) => createSelector(
  selectAllUsers,
  (users) => users.find(user => user.id === id)
);

export const selectUsersByJobRole = (jobRole: string) => createSelector(
  selectAllUsers,
  (users) => users.filter(user => user.jobRole === jobRole)
);