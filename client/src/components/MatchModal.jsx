import React from 'react';
import { useNavigate } from 'react-router-dom';

const MatchModal = ({ matchedProfile, onClose }) => {
  const navigate = useNavigate();
  const BASE_URL = 'http://localhost:5000';

  const avatarSrc = matchedProfile?.avatar
    ? `${BASE_URL}/uploads/${matchedProfile.avatar}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(matchedProfile?.displayName || '?')}&background=d67a51&color=fff&size=200`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 px-4 backdrop-blur-sm">
      <div className="panel w-full max-w-sm p-7 text-center animate-pop-in sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink text-lg text-linen">
          ✦
        </div>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">It&apos;s a match</h2>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-ink/58">
          You and <span className="font-semibold text-ink">{matchedProfile?.displayName}</span> liked each other.
        </p>

        <div className="mt-6 flex justify-center">
          <img src={avatarSrc} alt={matchedProfile?.displayName} className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-soft" />
        </div>

        <div className="mt-7 flex flex-col gap-2">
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
