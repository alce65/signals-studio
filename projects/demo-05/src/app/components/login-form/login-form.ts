import { Component, signal } from '@angular/core';
import { LoginFormModel, LoginRequest } from '../../types/login';
import {
  form,
  FormField,
  FormRoot,
  minLength,
  PathKind,
  required,
  SchemaPathTree,
  validate,
} from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [FormField, FormRoot, JsonPipe],
  selector: 'alc-login-form',
  styles: `
    form {
      display: flex;
      flex-direction: column;
      width: 80vw;
      max-width: 400px;
      .form-control {
        display: flex;
        flex-direction: column;
        &.checkbox {
          flex-direction: row;
          align-items: center;
        }
      }
    }
    input,
    textarea {
      padding: 0.5rem;
      font-size: 1rem;
      color: var(--color-primary-hot);
      background-color: var(--color-background-primary);
      border: none;
      border-block-end: 2px solid var(--color-primary);
      border-radius: 4px;

      &:focus-visible {
        outline: var(--color-primary) auto 1px;
        background-color: var(--color-background);
      }
    }

    span {
      font-size: 0.9rem;
      color: var(--color-primary);
    }

    .textbox {
      padding-block-start: 1.5rem;
      span {
        margin-bottom: 0.2rem;
        position: relative;
        top: -2rem;
      }

      input:focus-visible + span,
      input:not(:placeholder-shown) + span {
        color: var(--color-primary-hot);
        top: -4rem;
      }
    }

    .checkbox {
      padding-block-end: 1rem;
      span {
        padding-inline-start: 0.5rem;
      }
    }

    button {
      padding: 0.5rem 1rem;
      font-size: 1rem;
      color: var(--color-background);
      background-color: var(--color-primary);
      border: none;
      border-radius: 4px;
      cursor: pointer;
      &:disabled {
        background-color: color-mix(in srgb, var(--color-primary) 30%, transparent);
        cursor: not-allowed;
      }
    }
    .error {
      margin-block-start: -0.5rem;
      color: var(--color-tertiary);
      font-size: 0.8rem;
    }
  `,
  template: `
    <form [formRoot]="loginForm">
      <label for="email" class="form-control textbox">
        <input type="email" id="email" placeholder=" " [formField]="loginForm.email" />
        <span>Email:</span>
      </label>
      @let email = loginForm.email();
      @if (email.invalid() && email.touched()) {
        @for (error of email.errors(); track error) {
          <p class="error">{{ error.message }}</p>
        }
      }

      <label for="password" class="form-control textbox">
        <input type="password" id="password" placeholder=" " [formField]="loginForm.password" />
        <span>Password:</span>
      </label>
      @let password = loginForm.password();
      @if (password.invalid() && password.touched()) {
        @for (error of password.errors(); track error) {
          <p class="error">{{ error.message }}</p>
        }
      }

      <label for="confirmPassword" class="form-control textbox">
        <input
          type="password"
          id="confirmPassword"
          placeholder=" "
          [formField]="loginForm.confirmPassword"
        />
        <span>Confirm Password:</span>
      </label>
      @let confirmPassword = loginForm.confirmPassword();
      @if (confirmPassword.invalid() && confirmPassword.touched()) {
        @for (error of confirmPassword.errors(); track error) {
          <p class="error">{{ error.message }}</p>
        }
      }

      <label for="remember" class="form-control checkbox">
        <input type="checkbox" id="remember" [formField]="loginForm.rememberMe" />
        <span>Remember me</span>
      </label>

      <button type="submit" [disabled]="!loginForm().valid()">Login</button>
    </form>
    <pre>{{ loginForm().value() | json }}</pre>
  `,
})
export class LoginForm {
  readonly #initialState: LoginFormModel = {
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false,
  };

  readonly #loginFormModel = signal<LoginFormModel>(this.#initialState);

  readonly loginFormSchema = (path: SchemaPathTree<LoginFormModel, PathKind.Root>) => {
    required(path.email, {
      message: 'Email es obligatorio',
    });
    required(path.password, {
      message: 'Password es obligatorio',
    });
    required(path.confirmPassword, {
      message: 'Confirm Password es obligatorio',
    });
    minLength(path.password, 6, {
      message: 'Password debe tener al menos 6 caracteres',
    });
    minLength(path.confirmPassword, 6, {
      message: 'Confirm Password debe tener al menos 6 caracteres',
    });

    validate(path.confirmPassword, ({ value, valueOf }) => {
      if (value() !== valueOf(path.password)) {
        return {
          kind: 'error',
          message: 'Las contraseñas no coinciden',
        };
      }
      return null;
    });
  };

  protected readonly loginForm = form(this.#loginFormModel, this.loginFormSchema.bind(this), {
    submission: {
      action: async (tree) => {
        if (!tree().valid()) {
          console.log('Form is invalid, cannot submit:', tree().errors());
          return;
        }

        const request: LoginRequest = {
          email: tree().value().email,
          password: tree().value().password,
          rememberMe: tree().value().rememberMe,
        };
        console.log('Form submitted with value:', request);
        this.loginForm().reset(this.#initialState);
      },
    },
  });
}
