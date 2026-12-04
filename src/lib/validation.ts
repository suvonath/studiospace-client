/** Client-side validation helpers — all errors are shown inline, never alert(). */

export function validateName(name: string): string | null {
  const value = name.trim();
  if (!value) return "Please enter your name";
  if (value.length < 2) return "Name must be at least 2 characters";
  if (value.length > 60) return "Name must be 60 characters or fewer";
  return null;
}

export function validateEmail(email: string): string | null {
  const value = email.trim();
  if (!value) return "Please enter your email address";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter a valid email address";
  }
  return null;
}

/** Assignment rule: uppercase, lowercase and at least 6 characters. */
export function validatePassword(password: string): string | null {
  if (!password) return "Please enter your password";
  if (password.length < 6) return "Password must be at least 6 characters";
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter";
  }
  return null;
}

/** Sign-in only needs a non-empty password (strength is checked at sign-up). */
export function validateLoginPassword(password: string): string | null {
  if (!password) return "Please enter your password";
  return null;
}
