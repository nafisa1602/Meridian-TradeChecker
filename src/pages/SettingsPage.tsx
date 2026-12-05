import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Building2, Check, Info, LogOut, Lock, SlidersHorizontal, UserRound } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { AuthField } from '../features/auth/AuthField';
import {
  FormErrors,
  PasswordChangeInput,
  ProfileInput,
  validatePasswordChange,
  validateProfile,
} from '../features/auth/validation';

/** "Saved" tick that fades after a moment. */
function useFlash(): [boolean, () => void] {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => setOn(false), 2500);
    return () => clearTimeout(t);
  }, [on]);
  return [on, () => setOn(true)];
}

const Saved: React.FC<{ show: boolean; text: string }> = ({ show, text }) => (
  <span className={`settings-saved ${show ? 'is-on' : ''}`} role="status">
    {show && (
      <>
        <Check size={15} aria-hidden="true" />
        {text}
      </>
    )}
  </span>
);

const Section: React.FC<{ icon: React.ReactNode; title: string; desc: string; children: React.ReactNode }> = ({
  icon,
  title,
  desc,
  children,
}) => (
  <section className="settings-card" aria-label={title}>
    <header className="settings-card-head">
      <span className="settings-card-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <h2>{title}</h2>
        <p>{desc}</p>
      </div>
    </header>
    {children}
  </section>
);

/** /settings: profile, company, preferences, security. Signed-in only. */
export const SettingsPage: React.FC = () => {
  const { site, lang, setLang } = useLanguage();
  const a = site.auth;
  const t = site.settings;
  const { user, updateAccount, signOut } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState<ProfileInput>({ name: user?.name ?? '', contact: user?.contact ?? '' });
  const [profileErr, setProfileErr] = useState<FormErrors<keyof ProfileInput>>({});
  const [profileSaved, flashProfile] = useFlash();

  const [company, setCompany] = useState({
    company: user?.company ?? '',
    erc: user?.erc ?? '',
    address: user?.address ?? '',
  });
  const [companySaved, flashCompany] = useFlash();
  const [prefsSaved, flashPrefs] = useFlash();

  const [pw, setPw] = useState<PasswordChangeInput>({ current: '', next: '', confirm: '' });
  const [pwErr, setPwErr] = useState<FormErrors<keyof PasswordChangeInput>>({});
  const [pwSaved, flashPw] = useFlash();

  if (!user) return <Navigate to="/sign-in" replace state={{ from: '/settings' }} />;

  const alerts = user.alerts ?? { email: true, sms: false };

  const saveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateProfile(profile);
    setProfileErr(found);
    if (Object.keys(found).length) return;
    updateAccount({ name: profile.name.trim(), contact: profile.contact.trim() });
    flashProfile();
  };

  const saveCompany = (e: React.FormEvent) => {
    e.preventDefault();
    updateAccount({ company: company.company.trim(), erc: company.erc.trim(), address: company.address.trim() });
    flashCompany();
  };

  const changePassword = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validatePasswordChange(pw);
    setPwErr(found);
    if (Object.keys(found).length) return;
    setPw({ current: '', next: '', confirm: '' });
    flashPw();
  };

  const toggleAlert = (kind: 'email' | 'sms') => {
    updateAccount({ alerts: { ...alerts, [kind]: !alerts[kind] } });
    flashPrefs();
  };

  const err = (key?: keyof typeof a.errors) => (key ? a.errors[key] : undefined);

  return (
    <div className="settings-page">
      <div className="home-wrap">
        <header className="settings-head">
          <h1 className="font-serif page-title">{t.title}</h1>
          <p className="section-intro">{t.intro}</p>
          <p className="auth-demo-note settings-demo-note">
            <Info size={14} aria-hidden="true" />
            {t.demoNote}
          </p>
        </header>

        <div className="settings-grid">
          <Section icon={<UserRound size={18} />} title={t.profile.title} desc={t.profile.desc}>
            <form className="auth-form" onSubmit={saveProfile} noValidate>
              <AuthField
                label={a.name}
                value={profile.name}
                onChange={(v) => setProfile((p) => ({ ...p, name: v }))}
                error={err(profileErr.name)}
                autoComplete="name"
              />
              <AuthField
                label={a.contact}
                value={profile.contact}
                onChange={(v) => setProfile((p) => ({ ...p, contact: v }))}
                hint={a.contactHint}
                error={err(profileErr.contact)}
                autoComplete="username"
                inputMode="email"
              />
              <div className="settings-actions">
                <button type="submit" className="btn-primary">
                  {t.save}
                </button>
                <Saved show={profileSaved} text={t.saved} />
              </div>
            </form>
          </Section>

          <Section icon={<Building2 size={18} />} title={t.company.title} desc={t.company.desc}>
            <form className="auth-form" onSubmit={saveCompany} noValidate>
              <AuthField
                label={a.company}
                value={company.company}
                onChange={(v) => setCompany((c) => ({ ...c, company: v }))}
                autoComplete="organization"
              />
              <AuthField
                label={`${t.erc} (${t.optional})`}
                value={company.erc}
                onChange={(v) => setCompany((c) => ({ ...c, erc: v }))}
                autoComplete="off"
              />
              <AuthField
                label={`${t.address} (${t.optional})`}
                value={company.address}
                onChange={(v) => setCompany((c) => ({ ...c, address: v }))}
                autoComplete="street-address"
              />
              <div className="settings-actions">
                <button type="submit" className="btn-primary">
                  {t.save}
                </button>
                <Saved show={companySaved} text={t.saved} />
              </div>
            </form>
          </Section>

          <Section icon={<SlidersHorizontal size={18} />} title={t.preferences.title} desc={t.preferences.desc}>
            <div className="settings-row">
              <span className="settings-row-label" id="pref-lang">
                {t.language}
              </span>
              <span className="account-lang settings-lang" role="group" aria-labelledby="pref-lang">
                <button type="button" aria-pressed={lang === 'en'} className={lang === 'en' ? 'is-active' : ''} onClick={() => setLang('en')}>
                  English
                </button>
                <button type="button" aria-pressed={lang === 'bn'} className={lang === 'bn' ? 'is-active' : ''} onClick={() => setLang('bn')}>
                  বাংলা
                </button>
              </span>
            </div>
            {(['email', 'sms'] as const).map((kind) => (
              <label key={kind} className="settings-row settings-switch">
                <span className="settings-row-label">{kind === 'email' ? t.alertsEmail : t.alertsSms}</span>
                <input type="checkbox" role="switch" checked={alerts[kind]} onChange={() => toggleAlert(kind)} />
                <span className="switch-track" aria-hidden="true">
                  <span className="switch-thumb" />
                </span>
              </label>
            ))}
            <div className="settings-actions">
              <Saved show={prefsSaved} text={t.saved} />
            </div>
          </Section>

          <Section icon={<Lock size={18} />} title={t.security.title} desc={t.security.desc}>
            <form className="auth-form" onSubmit={changePassword} noValidate>
              <AuthField
                label={t.currentPassword}
                type="password"
                value={pw.current}
                onChange={(v) => setPw((p) => ({ ...p, current: v }))}
                error={err(pwErr.current)}
                autoComplete="current-password"
                showLabel={a.showPassword}
                hideLabel={a.hidePassword}
              />
              <AuthField
                label={t.newPassword}
                type="password"
                value={pw.next}
                onChange={(v) => setPw((p) => ({ ...p, next: v }))}
                hint={a.passwordHint}
                error={err(pwErr.next)}
                autoComplete="new-password"
                showLabel={a.showPassword}
                hideLabel={a.hidePassword}
              />
              <AuthField
                label={t.confirmPassword}
                type="password"
                value={pw.confirm}
                onChange={(v) => setPw((p) => ({ ...p, confirm: v }))}
                error={err(pwErr.confirm)}
                autoComplete="new-password"
                showLabel={a.showPassword}
                hideLabel={a.hidePassword}
              />
              <div className="settings-actions">
                <button type="submit" className="btn-primary">
                  {t.changePassword}
                </button>
                <Saved show={pwSaved} text={t.passwordChanged} />
              </div>
            </form>
            <hr className="settings-divider" />
            <button
              type="button"
              className="btn-secondary settings-signout"
              onClick={() => {
                signOut();
                navigate('/');
              }}
            >
              <LogOut size={16} aria-hidden="true" />
              {t.signOutHere}
            </button>
          </Section>
        </div>
      </div>
    </div>
  );
};
