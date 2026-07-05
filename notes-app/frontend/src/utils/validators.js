const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

export function validateRegisterForm({ name, email, password }) {
  const errors = {};
  if (!name || !name.trim()) errors.name = 'Name is required';
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters';

  if (!email || !email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_REGEX.test(email.trim())) errors.email = 'Enter a valid email address';

  if (!password) errors.password = 'Password is required';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters';

  return errors;
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  if (!email || !email.trim()) errors.email = 'Email is required';
  else if (!EMAIL_REGEX.test(email.trim())) errors.email = 'Enter a valid email address';

  if (!password) errors.password = 'Password is required';

  return errors;
}

export function validateNoteForm({ title, description }) {
  const errors = {};
  if (!title || !title.trim()) errors.title = 'Title is required';
  if (!description || !description.trim()) errors.description = 'Description is required';
  return errors;
}
