import type { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(maximum: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === '') {
      return null;
    }

    const demande = Number(control.value);
    return demande <= maximum ? null : { placesDisponibles: { maximum, demande } };
  };
}
