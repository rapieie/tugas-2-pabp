'use client';

import { useEffect, useState } from 'react';
import { deleteAccount, getProfile, logout, updateProfile } from '../lib/api';
import { clearTokens, getAccessToken } from '../lib/auth';

const getInitials = (name) => {
  if (!name) return 'U';
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
};

export default function ProfileDrawer({ open, onClose }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open) return;
    if (!getAccessToken()) return;

    setLoading(true);
    getProfile()
      .then((res) => setProfile(res.user))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [open]);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setProfile((prev) => ({ ...prev, profileImage: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await updateProfile({
        name: profile.name,
        profileImage: profile.profileImage,
      });
      setProfile(res.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    clearTokens();
    window.location.href = '/login';
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      'Delete your account? This will remove all tasks and cannot be undone.'
    );
    if (!confirmed) return;

    try {
      await deleteAccount();
    } catch (err) {
      setError(err.message);
      return;
    }

    await logout();
    clearTokens();
    window.location.href = '/register';
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex ${
        open ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      <div
        className={`relative ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
            <p className="text-sm text-slate-500">Update your name and profile photo.</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="flex-1 overflow-auto px-6 py-5">
          {loading ? (
            <p className="text-sm text-slate-500">Loading profile…</p>
          ) : profile ? (
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Profile"
                      className="h-14 w-14 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-lg font-semibold text-brand-700">
                      {getInitials(profile.name)}
                    </div>
                  )}
                  <label className="absolute bottom-0 right-0 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-xs text-slate-700 shadow-sm hover:bg-slate-100">
                    <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
                    +
                  </label>
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-900">{profile.email}</p>
                  <p className="text-xs text-slate-500">Email cannot be changed.</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Name</label>
                <input
                  value={profile.name || ''}
                  onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                />
              </div>

              {error ? (
                <div className="rounded-md bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>
              ) : null}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No profile data available.</p>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || !profile}
            className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save changes'}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
          <button
            type="button"
            onClick={handleDeleteAccount}
            className="w-full rounded-md border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50"
          >
            Delete account
          </button>
        </div>
      </div>
    </div>
  );
}
