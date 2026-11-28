import {
  accounts, guest, profile, isMember,
  signIn, signOut, resetGuest, storage
} from '../state/store.js';
import { createLearner } from '../patterns/learner-factory.js';
import { escapeHTML } from '../utils/html.js';
import { toast } from '../utils/notifications.js';

let accountMode = 'register';

export function updateHeader() {
  const button = document.querySelector('#profile-button');
  button.innerHTML = isMember()
    ? `${escapeHTML(profile().first)} <span>Log out ↗</span>`
    : 'Make it yours <span>↗</span>';
}

export function openAccount() {
  accountMode = 'register';
  setAccountMode();
  document.querySelector('#account-dialog').showModal();
}

function setAccountMode() {
  const registering = accountMode === 'register';
  const nameFields = document.querySelector('#name-fields');

  nameFields.hidden = !registering;
  nameFields.style.display = registering ? 'flex' : 'none';
  document.querySelectorAll('#name-fields input').forEach(input => {
    input.required = registering;
  });

  document.querySelector('#account-title').textContent = registering
    ? 'Let’s make it personal.'
    : 'Welcome back, curious mind.';
  document.querySelector('#account-description').textContent = registering
    ? 'Create a local profile to keep your learning journey.'
    : 'Use the email and birthday saved in this browser.';
  document.querySelector('#account-submit').textContent = registering
    ? 'Create my profile ↗'
    : 'Log in ↗';
  document.querySelector('#toggle-account').textContent = registering
    ? 'Already have a profile? Log in'
    : 'New here? Create a profile';
  document.querySelector('#account-error').textContent = '';
}

function submitAccount(event, onAccountChange) {
  event.preventDefault();

  const data = new FormData(event.target);
  const email = String(data.get('email')).trim().toLowerCase();
  const dob = String(data.get('dob'));
  const error = document.querySelector('#account-error');

  if (new Date(dob) > new Date()) {
    error.textContent = 'Please enter a birthday in the past.';
    return;
  }

  if (accountMode === 'register') {
    if (accounts.some(account => account.email === email)) {
      error.textContent = 'That email already has a local profile. Choose Log in.';
      return;
    }

    const first = String(data.get('first')).trim();
    const last = String(data.get('last')).trim();
    if (!first || !last) {
      error.textContent = 'Please enter both your first and last name.';
      return;
    }

    // FACTORY CALL: centralized profile creation, then carry over guest work.
    const learner = createLearner('registered', { first, last, email, dob });
    learner.progress = { ...guest.progress };
    learner.drafts = { ...guest.drafts };
    learner.path = [...guest.path];
    learner.completionDate = guest.completionDate;
    accounts.push(learner);
    resetGuest();
  } else {
    const match = accounts.some(account => account.email === email && account.dob === dob);
    if (!match) {
      error.textContent = 'Email and birthday don’t match a profile in this browser.';
      return;
    }
  }

  signIn(email);
  storage.save();
  document.querySelector('#account-dialog').close();
  event.target.reset();
  onAccountChange();
  toast('Welcome to your notebook.');
}

export function initializeAccounts(onAccountChange) {
  document.querySelector('input[name="dob"]').max = new Date().toLocaleDateString('en-CA');

  document.querySelector('#profile-button').onclick = () => {
    if (isMember()) {
      signOut();
      storage.save();
      onAccountChange();
      toast('Logged out. Your profile is saved on this browser.');
    } else {
      openAccount();
    }
  };

  document.querySelector('#close-account').onclick = () => {
    document.querySelector('#account-dialog').close();
  };

  document.querySelector('#toggle-account').onclick = () => {
    accountMode = accountMode === 'register' ? 'login' : 'register';
    setAccountMode();
  };

  document.querySelector('#account-form').onsubmit = event => {
    submitAccount(event, onAccountChange);
  };
}
