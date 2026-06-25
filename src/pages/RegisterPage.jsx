import { UserPlus } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/common/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { usePageMeta } from '../utils/seo.js';
import { AuthShell, Field } from './LoginPage.jsx';

export default function RegisterPage() {
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const { register } = useAuth();
  const { showToast } = useToast();

  usePageMeta('Register', 'Create a CommerceHub account.');

  const handleChange = (event) => {
    setValues((currentValues) => ({ ...currentValues, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    try {
      register(values);
    } catch (error) {
      showToast({ title: 'Unable to register', message: error.message, type: 'error' });
    }
  };

  return (
    <AuthShell
      cta="Sign in"
      ctaTo="/login"
      subtitle="Create a customer profile and keep your wishlist and dashboard organized."
      title="Create your account"
    >
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <Field error={errors.name} label="Full name" name="name" onChange={handleChange} placeholder="Your name" value={values.name} />
        <Field
          error={errors.email}
          label="Email"
          name="email"
          onChange={handleChange}
          placeholder="you@example.com"
          type="email"
          value={values.email}
        />
        <Field
          error={errors.password}
          label="Password"
          name="password"
          onChange={handleChange}
          placeholder="Create a password"
          type="password"
          value={values.password}
        />
        <Field
          error={errors.confirmPassword}
          label="Confirm password"
          name="confirmPassword"
          onChange={handleChange}
          placeholder="Repeat your password"
          type="password"
          value={values.confirmPassword}
        />
        <Button className="mt-2" size="lg" type="submit">
          <UserPlus aria-hidden="true" className="h-5 w-5" />
          Register
        </Button>
      </form>
    </AuthShell>
  );
}

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}
