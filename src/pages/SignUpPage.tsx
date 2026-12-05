import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { AuthField } from '../features/auth/AuthField';
import { FormErrors, SignUpInput, validateSignUp } from '../features/auth/validation';
import { useReturnTo } from '../features/auth/useReturnTo';

export const SignUpPage: React.FC = () => {
  const { site } = useLanguage();
  const a = site.auth;
  const { user, signUp } = useAuth();
  const navigate = useNavigate();
  const { returnTo, state } = useReturnTo();
  const [form, setForm] = useState<SignUpInput>({ name: '', company: '', contact: '', password: '' });
  const [errors, setErrors] = useState<FormErrors<keyof SignUpInput>>({});

  if (user) return <Navigate to={returnTo} replace />;

  const set = (field: keyof SignUpInput) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateSignUp(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    signUp(form);
    navigate(returnTo, { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="font-serif auth-title">{a.signUpTitle}</h1>
        <p className="auth-intro">{a.signUpIntro}</p>

        <form className="auth-form" onSubmit={submit} noValidate>
          <AuthField
            label={a.name}
            value={form.name}
            onChange={set('name')}
            error={errors.name && a.errors[errors.name]}
            autoComplete="name"
            autoFocus
          />
          <AuthField
            label={a.company}
            value={form.company}
            onChange={set('company')}
            error={errors.company && a.errors[errors.company]}
            autoComplete="organization"
          />
          <AuthField
            label={a.contact}
            value={form.contact}
            onChange={set('contact')}
            hint={a.contactHint}
            error={errors.contact && a.errors[errors.contact]}
            autoComplete="username"
            inputMode="email"
          />
          <AuthField
            label={a.password}
            type="password"
            value={form.password}
            onChange={set('password')}
            hint={a.passwordHint}
            error={errors.password && a.errors[errors.password]}
            autoComplete="new-password"
            showLabel={a.showPassword}
            hideLabel={a.hidePassword}
          />
          <button type="submit" className="btn-primary auth-submit">
            {a.submitSignUp}
          </button>
        </form>

        <p className="auth-switch">
          {a.haveAccount}{' '}
          <Link to="/sign-in" state={state}>
            {a.signIn}
          </Link>
        </p>
        <p className="auth-demo-note">
          <Info size={14} aria-hidden="true" />
          {a.demoNote}
        </p>
      </div>
    </div>
  );
};
