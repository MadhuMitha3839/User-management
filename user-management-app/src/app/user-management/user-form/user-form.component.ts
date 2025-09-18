import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { User } from '../../shared/models/user.model';
import { addUser, updateUser } from '../../store/user/user.actions';

interface DialogData {
  user: User | null;
  mode: 'add' | 'edit';
}

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
  userForm: FormGroup;
  jobRoles = [
    { value: 'tech', label: 'Technology' },
    { value: 'qa', label: 'Quality Assurance' },
    { value: 'gd', label: 'Graphic Design' },
    { value: 'id', label: 'Interior Design' }
  ];

  constructor(
    private fb: FormBuilder,
    private store: Store,
    public dialogRef: MatDialogRef<UserFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    this.userForm = this.fb.group({
      username: ['', [
        Validators.required, 
        Validators.minLength(3),
        Validators.maxLength(20),
        Validators.pattern('^[a-zA-Z0-9_]+$')
      ]],
      email: ['', [
        Validators.required, 
        Validators.email,
        Validators.maxLength(50)
      ]],
      jobRole: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.data.user) {
      this.userForm.patchValue(this.data.user);
    }
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      const userData: User = this.userForm.value;

      if (this.data.mode === 'add') {
        this.store.dispatch(addUser({ user: userData }));
      } else {
        const updatedUser = { ...this.data.user, ...userData };
        this.store.dispatch(updateUser({ user: updatedUser }));
      }

      this.dialogRef.close(true);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.userForm.controls).forEach(key => {
      const control = this.userForm.get(key);
      if (control) {
        control.markAsTouched();
      }
    });
  }

  getErrorMessage(field: string): string {
    const control = this.userForm.get(field);

    if (control?.hasError('required')) {
      return `${this.getFieldDisplayName(field)} is required`;
    }

    if (control?.hasError('email')) {
      return 'Please enter a valid email address';
    }

    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength;
      return `${this.getFieldDisplayName(field)} must be at least ${minLength} characters long`;
    }

    if (control?.hasError('maxlength')) {
      const maxLength = control.errors?.['maxlength'].requiredLength;
      return `${this.getFieldDisplayName(field)} cannot exceed ${maxLength} characters`;
    }

    if (control?.hasError('pattern')) {
      return 'Username can only contain letters, numbers, and underscores';
    }

    return '';
  }

  private getFieldDisplayName(field: string): string {
    const fieldMap: { [key: string]: string } = {
      'username': 'Username',
      'email': 'Email',
      'jobRole': 'Job Role'
    };
    return fieldMap[field] || field;
  }

  get isEditMode(): boolean {
    return this.data.mode === 'edit';
  }

  get dialogTitle(): string {
    return this.isEditMode ? 'Edit User' : 'Add New User';
  }
}