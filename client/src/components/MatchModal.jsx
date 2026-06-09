import React from 'react';
import { useNavigate } from 'react-router-dom';

const MatchModal = ({ matchedProfile, onClose }) => {
  const navigate = useNavigate();
  const BASE_URL = 'http://localhost:5000';

  const avatarSrc = matchedProfile?.avatar
    ? `${BASE_URL}/uploads/${matchedProfile.avatar}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(matchedProfile?.displayName || '?')}&background=d67a51&color=fff&size=200`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/25 px-4 backdrop-blur-md">
      <div className="panel w-full max-w-lg p-8 text-center animate-pop-in sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ink text-2xl text-linen">
          ✦
        </div>
        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Mutual interest</p>
        <h2 className="mt-3 font-display text-5xl font-semibold tracking-[-0.05em] text-ink">It&apos;s a match</h2>
        <p className="mx-auto mt-4 max-w-sm text-base leading-7 text-ink/62">
          You and <span className="font-semibold text-ink">{matchedProfile?.displayName}</span> liked each other. The
          conversation can move forward now.
        </p>

        <div className="mt-8 flex justify-center">
          <div className="rounded-full border border-ink/10 bg-white/75 p-2 soft-ring">
            <img src={avatarSrc} alt={matchedProfile?.displayName} className="h-28 w-28 rounded-full object-cover" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => {
              onClose();
              navigate('/matches');
            }}
            className="btn-primary w-full"
          >
            View matches
          </button>
          <button onClick={onClose} className="btn-secondary w-full">
            Keep browsing
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchModal;
