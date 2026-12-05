import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isContact, nameFromContact, validateSignIn, validateSignUp } from './validation.ts';

test('accepts emails and Bangladeshi mobile numbers', () => {
  for (const ok of ['owner@factory.com.bd', '01712345678', '+8801712345678', '017-1234-5678', '8801912345678'])
    assert.ok(isContact(ok), ok);
  for (const bad of ['', 'owner@', '0171234', '02123456789', 'hello']) assert.ok(!isContact(bad), bad);
});

test('sign in errors', () => {
  assert.deepEqual(validateSignIn({ contact: '', password: '' }), { contact: 'required', password: 'required' });
  assert.deepEqual(validateSignIn({ contact: 'abc', password: 'x' }), { contact: 'contact' });
  assert.deepEqual(validateSignIn({ contact: 'a@b.co', password: 'x' }), {});
});

test('sign up errors', () => {
  assert.deepEqual(validateSignUp({ name: ' ', company: '', contact: '01712345678', password: 'short' }), {
    name: 'required',
    company: 'required',
    password: 'passwordShort',
  });
  assert.deepEqual(
    validateSignUp({ name: 'Rahim', company: 'Rahim Knit', contact: 'r@k.com', password: '12345678' }),
    {},
  );
});

test('name from contact', () => {
  assert.equal(nameFromContact('rahim.uddin@knit.com'), 'Rahim Uddin');
  assert.equal(nameFromContact('01712345678'), '01712345678');
});

test('demo account', async () => {
  const { DEMO_ACCOUNT, DEMO_PASSWORD, isDemoContact } = await import('./demo.ts');
  assert.equal(DEMO_ACCOUNT.contact, 'demo@meridian.demo');
  assert.equal(DEMO_PASSWORD, 'demo1234');
  assert.ok(isDemoContact(' Demo@Meridian.demo '));
  assert.ok(!isDemoContact('owner@factory.com'));
});

test('sign in rejects a wrong demo password', () => {
  assert.deepEqual(validateSignIn({ contact: 'demo@meridian.demo', password: 'nope' }), {
    password: 'wrongDemoPassword',
  });
  assert.deepEqual(validateSignIn({ contact: 'demo@meridian.demo', password: 'demo1234' }), {});
});

test('profile errors', async () => {
  const { validateProfile } = await import('./validation.ts');
  assert.deepEqual(validateProfile({ name: '', contact: 'x' }), { name: 'required', contact: 'contact' });
  assert.deepEqual(validateProfile({ name: 'Rahim', contact: '01712345678' }), {});
});

test('password change errors', async () => {
  const { validatePasswordChange } = await import('./validation.ts');
  assert.deepEqual(validatePasswordChange({ current: '', next: 'short', confirm: 'other' }), {
    current: 'required',
    next: 'passwordShort',
    confirm: 'mismatch',
  });
  assert.deepEqual(validatePasswordChange({ current: 'a', next: 'longenough', confirm: 'longenough' }), {});
});
