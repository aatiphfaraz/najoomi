"use client"
import React from 'react';

import { useEffect, useState } from 'react';
import PhoneLink, { bookingMessage } from './PhoneLink';

type Booking = {
  booking_id: string;
  name: string;
  email: string;
  phone: string;
  amount: number;
  practitioner_email: string;
  date: string;
  slot?: string;
  status: string;
};



const BookingsTable: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/bookings')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch bookings');
        return res.json();
      })
      .then(data => {
        setBookings(data.bookings || data || []);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (

    <div className="overflow-x-auto">
      <div className="relative">
        <table className="min-w-full table-auto border border-line-strong bg-paper text-sm text-ink">
          <thead>
            <tr className="bg-sand text-primary">
              <th className="px-4 py-2 border border-line">Name</th>
              <th className="px-4 py-2 border border-line">Email</th>
              <th className="px-4 py-2 border border-line">Phone</th>
              <th className="px-4 py-2 border border-line">Amount</th>
              <th className="px-4 py-2 border border-line">Practitioner</th>
              <th className="px-4 py-2 border border-line">Date</th>
              <th className="px-4 py-2 border border-line">Time</th>
              <th className="px-4 py-2 border border-line">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={8} className="py-8 text-center animate-pulse text-mute">Loading bookings...</td></tr>
            ) : error ? (
              <tr><td colSpan={8} className="py-8 text-center text-red-700">{error}</td></tr>
            ) : bookings.length === 0 ? (
              <tr><td colSpan={8} className="py-8 text-center text-mute">No bookings found.</td></tr>
            ) : (
              bookings.map((b) => {
                // Slot time string (e.g. "02:00 PM - 02:15 PM")
                const time = b.slot ? b.slot : '';
                // Status color logic
                let statusColor = 'text-mute';
                if (["confirmed", "scheduled"].includes(b.status)) statusColor = 'text-green-700';
                else if (b.status === "created") statusColor = 'text-gold-deep';
                else if (["cancelled", "failed"].includes(b.status)) statusColor = 'text-red-700';
                return (
                  <tr key={b.booking_id} className="text-center hover:bg-sand/60">
                    <td className="px-4 py-2 border border-line">{b.name}</td>
                    <td className="px-4 py-2 border border-line">{b.email}</td>
                    <td className="px-4 py-2 border border-line"><PhoneLink phone={b.phone} message={bookingMessage({ name: b.name, date: b.date, slot: time })} /></td>
                    <td className="px-4 py-2 border border-line">₹{b.amount}</td>
                    <td className="px-4 py-2 border border-line">{b.practitioner_email}</td>
                    <td className="px-4 py-2 border border-line">{b.date}</td>
                    <td className="px-4 py-2 border border-line">{time}</td>
                    <td className={`px-4 py-2 border border-line font-semibold ${statusColor}`}>{b.status}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingsTable;
