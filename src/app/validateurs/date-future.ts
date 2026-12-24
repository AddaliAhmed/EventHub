import type { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function dateFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === '') {
      return null;
    }

    const date = control.value instanceof Date ? control.value : new Date(control.value);
    return Number.isNaN(date.getTime()) || date.getTime() <= Date.now() ? { dateFuture: true } : null;
  };
}
