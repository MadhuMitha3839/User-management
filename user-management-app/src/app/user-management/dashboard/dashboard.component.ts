import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../shared/models/user.model';
import { loadUsers, deleteUser } from '../../store/user/user.actions';
import { selectAllUsers, selectUsersLoading } from '../../store/user/user.selectors';
import { UserFormComponent } from '../user-form/user-form.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  users$: Observable<User[]>;
  loading$: Observable<boolean>;
  displayedColumns: string[] = ['id', 'username', 'email', 'jobRole', 'actions'];

  constructor(
    private store: Store,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.users$ = this.store.select(selectAllUsers);
    this.loading$ = this.store.select(selectUsersLoading);
  }

  ngOnInit(): void {
    this.store.dispatch(loadUsers());
  }

  addUser(): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      width: '500px',
      data: { user: null, mode: 'add' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.showSnackBar('User added successfully!', 'success');
      }
    });
  }

  editUser(user: User): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      width: '500px',
      data: { user, mode: 'edit' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.showSnackBar('User updated successfully!', 'success');
      }
    });
  }

  deleteUser(user: User): void {
    const confirmed = confirm(`Are you sure you want to delete user "${user.username}"?`);

    if (confirmed && user.id) {
      this.store.dispatch(deleteUser({ id: user.id }));
      this.showSnackBar('User deleted successfully!', 'success');
    }
  }

  private showSnackBar(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: type === 'success' ? 'success-snackbar' : 'error-snackbar'
    });
  }

  getJobRoleDisplayName(jobRole: string): string {
    const roleMap: { [key: string]: string } = {
      'tech': 'Technology',
      'qa': 'Quality Assurance',
      'gd': 'Graphic Design',
      'id': 'Interior Design'
    };
    return roleMap[jobRole] || jobRole;
  }
}