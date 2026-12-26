"use client"
import React, { useState, useEffect } from 'react';
import PractitionersTable from './PractitionersTable';
import Button from '../../components/ui/Button';
import { Practitioner } from '../../constants/practitioners';
import BookingsTable from './BookingsTable';
import QueriesTable from './QueriesTable';

type TabType = 'bookings' | 'queries' | 'availability';

const AdminDashboard = () => {
  const [tab, setTab] = useState<TabType>('bookings');
  const [practitioners, setPractitioners] = useState<Practitioner[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch practitioners from API on mount
  useEffect(() => {
    async function fetchPractitioners() {
      setLoading(true);
      try {
        const res = await fetch('/api/practitioners');
        const data = await res.json();
        setPractitioners(data.practitioners);
        setError(null);
      } catch {
        setError('Failed to load practitioners');
      }
      setLoading(false);
    }
    fetchPractitioners();
  }, []);

  async function handleAddPractitioner(practitioner: Practitioner) {
    const practitionerToAdd = { ...practitioner };
    setLoading(true);
    try {
      const res = await fetch('/api/practitioners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(practitionerToAdd),
      });
      if (!res.ok) throw new Error('Failed to add practitioner');
      // Refetch practitioners
      const updated = await fetch('/api/practitioners');
      const data = await updated.json();
      setPractitioners(data.practitioners);
      setTab('availability');
      setError(null);
    } catch {
      setError('Failed to add practitioner');
    }
    setLoading(false);
  }

  return (
    <div className="under-nav min-h-screen bg-cream relative">
      <div className="max-w-6xl mx-auto py-10 px-4">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold text-primary md:text-4xl">Admin Dashboard</h1>
          <button
            type="button"
            className="link-underline cursor-pointer bg-transparent text-sm"
            onClick={async () => {
              await fetch('/api/admin/logout', { method: 'POST' });
              window.location.reload();
            }}
          >
            Log out
          </button>
        </div>
        <div className="flex flex-wrap mb-6 gap-2 relative">
          <Button
            variant={tab === 'bookings' ? 'primary' : 'outline'}
            onClick={() => setTab('bookings')}
          >
            <svg width="18" height="18" fill="none" className="inline-block text-gold-light"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" /></svg>
            Bookings
          </Button>
          <Button
            variant={tab === 'queries' ? 'primary' : 'outline'}
            onClick={() => setTab('queries')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="inline-block text-gold-light"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" /></svg>
            Queries
          </Button>
          <Button
            variant={tab === 'availability' ? 'primary' : 'outline'}
            onClick={() => setTab('availability')}
          >
            <svg width="18" height="18" fill="none" className="inline-block text-gold-light"><path d="M13 9c0 2.5-2 5-5 5 1.5-1.2 2.5-2.8 2.5-5S9.5 4.2 8 3c2.5 0 5 2.5 5 6z" fill="currentColor" /></svg>
            Availability
          </Button>
        </div>

        <div className="card p-5 md:p-8 min-h-[400px] relative">
          {tab === 'bookings' && <BookingsTable />}
          {tab === 'queries' && <QueriesTable />}
          {tab === 'availability' && <div className="mt-10">
            <h3 className="text-2xl font-semibold mb-4 text-primary flex items-center gap-2 relative">
              <svg width="24" height="24" fill="none" className="inline-block text-gold"><circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1.5" /></svg>
              Practitioners List
            </h3>
            {loading ? (
              <div className="text-mute py-8 flex items-center justify-center gap-2">
                <svg className="animate-spin h-6 w-6 text-primary" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>
                Loading practitioners...
              </div>
            ) : error ? (
              <div className="text-red-700 py-8">{error}</div>
            ) : (
              <PractitionersTable
                practitioners={practitioners}
                onSaveEdit={async (edited) => {
                  try {
                    const res = await fetch('/api/practitioners', {
                      method: 'PUT',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify(edited),
                    });
                    const data = await res.json();
                    if (res.ok && data.success) {
                      setPractitioners(prev => prev.map(p => p._id === edited._id ? data.practitioner : p));
                    } else {
                      alert(data.error || 'Failed to update practitioner.');
                    }
                  } catch {
                    alert('Network error while updating practitioner.');
                  }
                }}
                onAddPractitioner={handleAddPractitioner}
              />
            )}
          </div>}
        </div>
      </div>

      {/* Practitioners List Table */}

    </div>
  );
};

export default AdminDashboard;
