import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Info, UserRound } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { AuthField } from '../features/auth/AuthField';
import { FormErrors, SignInInput, validateSignIn } from '../features/auth/validation';
import { useReturnTo } from '../features/auth/useReturnTo';

export const SignInPage: React.FC = () => {
  const { site } = useLanguage();
  const a = site.auth;
  const { user, signIn, signInDemo } = useAuth();
  const navigate = useNavigate();
  const { returnTo, state } = useReturnTo();
  const [form, setForm] = useState<SignInInput>({ contact: '', password: '' });
  const [errors, setErrors] = useState<FormErrors<keyof SignInInput>>({});

  if (user) return <Navigate to={returnTo} replace />;

  const set = (field: keyof SignInInput) => (value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateSignIn(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    signIn(form.contact);
    navigate(returnTo, { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="font-serif auth-title">{a.signInTitle}</h1>
        <p className="auth-intro">{a.signInIntro}</p>

        <form className="auth-form" onSubmit={submit} noValidate>
          <AuthField
            label={a.contact}
            value={form.contact}
            onChange={set('contact')}
            hint={a.contactHint}
            error={errors.contact && a.errors[errors.contact]}
            autoComplete="username"
            inputMode="email"
            autoFocus
          />
          <AuthField
            label={a.password}
            type="password"
            value={form.password}
            onChange={set('password')}
            error={errors.password && a.errors[errors.password]}
            autoComplete="current-password"
            showLabel={a.showPassword}
            hideLabel={a.hidePassword}
          />
          <button type="submit" className="btn-primary auth-submit">
            {a.submitSignIn}
          </button>
        </form>

        <div className="auth-or" aria-hidden="true">
          <span>{a.or}</span>
        </div>
        <button
          type="button"
          className="btn-secondary auth-demo-btn"
          onClick={() => {
            signInDemo();
            navigate(returnTo, { replace: true });
          }}
          aria-describedby="demo-login-hint"
        >
          <UserRound size={17} aria-hidden="true" />
          {a.demoBtn}
        </button>
        <p id="demo-login-hint" className="auth-demo-hint">
          {a.demoHint}
        </p>

        <p className="auth-switch">
          {a.noAccount}{' '}
          <Link to="/sign-up" state={state}>
            {a.signUp}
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
