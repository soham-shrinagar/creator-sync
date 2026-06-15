import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { Badge, money, requiredPostCount } from '../../components/campaignUtils';

const MyCampaignsPage = () => {
  const [items, setItems] = useState([]);
  const [tab, setTab] = useState('active');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/campaigns/creator/all')
      .then(({ data }) => setItems(data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load campaigns'));
  }, []);

  const filtered = useMemo(() => items.filter(({ application, campaign }) => {
    if (tab === 'active') return application.status === 'accepted' && campaign?.status !== 'completed';
    if (tab === 'applied') return application.status === 'pending';
    return campaign?.status === 'completed' || application.paymentStatus === 'paid';
  }), [items, tab]);

  return (
    <div className="page-shell">
      <div className="border-b border-ink/10 pb-6">
        <div className="eyebrow">Creator Campaigns</div>
        <h1 className="mt-4 page-title">My Campaigns</h1>
      </div>
      <div className="mt-6 flex gap-2">{['active', 'applied', 'completed'].map((item) => <button key={item} className={`rounded-full px-4 py-2 text-sm font-bold capitalize ${tab === item ? 'bg-ink text-white' : 'border border-ink/10 bg-white'}`} type="button" onClick={() => setTab(item)}>{item}</button>)}</div>
      {error ? <div className="mt-5 rounded-lg border border-[#d64f4f]/25 bg-[#fff0ef] px-4 py-3 text-sm font-bold text-[#a8322b]">{error}</div> : null}
      <div className="panel mt-6 overflow-x-auto p-5">
        {filtered.length ? (
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-ink/45"><tr><th className="py-3">Campaign</th><th>Status</th><th>Posts</th><th>Amount</th><th>Workspace</th></tr></thead>
            <tbody>
              {filtered.map(({ application, campaign, posts }) => (
                <tr key={application._id} className="border-t border-ink/10">
                  <td className="py-3 font-bold">{campaign?.title || 'Campaign'}<p className="text-xs text-ink/45">{campaign?.brand?.name || 'Brand'}</p></td>
                  <td><Badge status={application.status} /></td>
                  <td>{posts.length} / {requiredPostCount(campaign)}</td>
                  <td>{money(application.totalAgreedAmount)} <span className="text-ink/45">({application.paymentStatus})</span></td>
                  <td>{application.status === 'accepted' ? <Link className="btn-secondary px-3 py-1.5" to={`/creator/campaigns/${campaign._id}/workspace`}>Open Workspace</Link> : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-8 text-center font-bold text-ink/55">No {tab} campaigns yet.</div>
        )}
      </div>
    </div>
  );
};

export default MyCampaignsPage;
