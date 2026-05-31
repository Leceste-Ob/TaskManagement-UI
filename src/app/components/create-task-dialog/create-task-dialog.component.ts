import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-create-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './create-task-dialog.component.html',
  styleUrls: ['./create-task-dialog.component.scss']
})
export class CreateTaskDialogComponent {

  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<CreateTaskDialogComponent>);

  isLoading = false;

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(5)]]
  });

  onSubmit() {

    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    if (this.isLoading) return;

    this.isLoading = true;

    this.taskService.createTask({
      title: this.taskForm.value.title!,
      description: this.taskForm.value.description!
    }).subscribe({
      next: () => {

        this.snackBar.open(
          'Tarea creada correctamente',
          'Cerrar',
          {
            duration: 3000
          }
        );

        this.taskForm.reset();

        this.dialogRef.close(true);

        this.isLoading = false;
      },

      error: () => {

        this.snackBar.open(
          'Error al crear la tarea',
          'Cerrar',
          {
            duration: 3000
          }
        );

        this.isLoading = false;
      }
    });
  }

  onCancel() {
    this.dialogRef.close(false);
  }
}