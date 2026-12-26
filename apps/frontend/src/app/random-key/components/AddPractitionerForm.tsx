import React from "react";

export interface Review {
  text: string;
  name: string;
}

export type PractitionerType = "therapist" | "najoomi";


import AvailabilityManager, { WeeklyAvailability } from './AvailabilityManager';
import { Practitioner } from "@/app/constants/practitioners";
import { defaultWeekly } from "./PractitionersTable";

interface AddPractitionerFormProps {
  newPractitioner: Practitioner;
  setNewPractitioner: React.Dispatch<React.SetStateAction<Practitioner>>;
  handleAddPractitioner: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  loading?: boolean;
  error?: string | null;
}

const AddPractitionerForm: React.FC<AddPractitionerFormProps> = ({
  newPractitioner,
  setNewPractitioner,
  handleAddPractitioner,
  onCancel,
  loading = false,
  error = null,
}) => {
  // --- Add inside AddPractitionerForm component ---
  const [specialtyInput, setSpecialtyInput] = React.useState("");

  function handleAddSpecialty() {
    const val = specialtyInput.trim();
    if (val && !newPractitioner.specialties.includes(val)) {
      setNewPractitioner(p => ({ ...p, specialties: [...p.specialties, val] }));
      setSpecialtyInput("");
    }
  }

  function handleRemoveSpecialty(idx: number) {
    setNewPractitioner(p => ({ ...p, specialties: p.specialties.filter((_, i) => i !== idx) }));
  }

  return (
    <div className="relative">
      <h3 className="text-2xl font-semibold mb-4 text-primary flex items-center gap-2">
        <svg width="22" height="22" fill="none" className="inline-block text-gold"><circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="2" /></svg>
        Add Practitioner
      </h3>
      {error && <div className="text-red-700 py-2 text-sm font-medium">{error}</div>}
      <form onSubmit={handleAddPractitioner} className="flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Name</span>
            <input type="text" value={newPractitioner.name} onChange={e => setNewPractitioner(p => ({ ...p, name: e.target.value }))} className="field" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Email</span>
            <input type="email" value={newPractitioner.email || ''} onChange={e => setNewPractitioner(p => ({ ...p, email: e.target.value }))} className="field" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Phone</span>
            <input type="tel" value={newPractitioner.phone || ''} onChange={e => setNewPractitioner(p => ({ ...p, phone: e.target.value }))} className="field" pattern="[0-9\-\+\s]{10,15}" placeholder="e.g. +91 9876543210" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Title</span>
            <input type="text" value={newPractitioner.title} onChange={e => setNewPractitioner(p => ({ ...p, title: e.target.value }))} className="field" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Image URL</span>
            <input type="text" value={newPractitioner.image} onChange={e => setNewPractitioner(p => ({ ...p, image: e.target.value }))} className="field" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Experience</span>
            <input type="text" value={newPractitioner.experience} onChange={e => setNewPractitioner(p => ({ ...p, experience: e.target.value }))} className="field" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Specialties</span>
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={specialtyInput}
                  onChange={e => setSpecialtyInput(e.target.value)}
                  className="field flex-1"
                  placeholder="Add a specialty (e.g. Astrology)"
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSpecialty();
                    }
                  }}
                />
                <button
                  type="button"
                  className="btn btn-gold btn-sm !px-4 text-lg"
                  onClick={handleAddSpecialty}
                  aria-label="Add specialty"
                >
                  +
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mt-1">
                {newPractitioner.specialties.map((spec, idx) => (
                  <span key={spec + idx} className="chip font-semibold">
                    {spec}
                    <button
                      type="button"
                      className="ml-2 text-red-600 hover:text-red-800 focus:outline-none cursor-pointer"
                      onClick={() => handleRemoveSpecialty(idx)}
                      aria-label={`Remove ${spec}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Rating</span>
            <input type="number" min={1} max={5} step={0.1} value={newPractitioner.rating} onChange={e => setNewPractitioner(p => ({ ...p, rating: parseFloat(e.target.value) }))} className="field" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Price</span>
            <input type="text" value={newPractitioner.price} onChange={e => setNewPractitioner(p => ({ ...p, price: e.target.value }))} className="field" required />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Discount Price</span>
            <input type="text" value={newPractitioner.discountPrice} onChange={e => setNewPractitioner(p => ({ ...p, discountPrice: e.target.value }))} className="field" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Type</span>
            <select value={newPractitioner.type} onChange={e => setNewPractitioner(p => ({ ...p, type: e.target.value as PractitionerType }))} className="field" required>
              <option value="therapist">Therapist</option>
              <option value="najoomi">Najoomi</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-primary">Duration (minutes)</span>
            <input type="text" value={newPractitioner.duration} onChange={e => setNewPractitioner(p => ({ ...p, duration: e.target.value }))} className="field" required />
          </label>
        </div>
        <label className="flex flex-col gap-1">
          <span className="text-sm font-semibold text-primary">Description</span>
          {/*
          WARNING: If newPractitioner.description contains user input, ensure it is sanitized to prevent XSS attacks.
        */}
          <input type="text" value={newPractitioner.description} onChange={e => setNewPractitioner(p => ({ ...p, description: e.target.value }))} className="field" required />
          {/* <div
          className="border rounded px-2 py-1 min-h-[40px] bg-white"
          dangerouslySetInnerHTML={{ __html: newPractitioner.description || '' }}
        /> */}
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" className="h-4 w-4 accent-primary" checked={!!newPractitioner.starPractitioner} onChange={e => setNewPractitioner(p => ({ ...p, starPractitioner: e.target.checked }))} />
          <span className="text-sm font-semibold text-gold-deep">Star Practitioner</span>
        </label>
        {/* Reviews dynamic array */}
        <div className="border border-line rounded-2xl p-4 bg-sand/40">
          <div className="font-semibold text-primary mb-2 flex items-center gap-2">
            <svg width="18" height="18" fill="none" className="inline-block text-gold"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" /></svg>
            Reviews
          </div>
          {newPractitioner.reviews.map((rev, idx) => (
            <div key={idx} className="flex gap-2 mb-2">
              <input type="text" placeholder="Review text" value={rev.text} onChange={e => setNewPractitioner(p => ({ ...p, reviews: p.reviews.map((r, i) => i === idx ? { ...r, text: e.target.value } : r) }))} className="field flex-1" />
              <input type="text" placeholder="Reviewer name" value={rev.name} onChange={e => setNewPractitioner(p => ({ ...p, reviews: p.reviews.map((r, i) => i === idx ? { ...r, name: e.target.value } : r) }))} className="field w-32" />
              <button type="button" className="text-sm font-semibold text-red-600 hover:text-red-800 cursor-pointer" onClick={() => setNewPractitioner(p => ({ ...p, reviews: p.reviews.filter((_, i) => i !== idx) }))}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className="btn btn-outline btn-sm mt-2" onClick={() => setNewPractitioner(p => ({ ...p, reviews: [...p.reviews, { text: '', name: '' }] }))}>
            + Add Review
          </button>
        </div>
        {/* Availability Section */}
        <div className="my-6">
          <h4 className="font-display text-xl font-semibold mb-2 text-primary flex items-center gap-2">
            <svg width="18" height="18" fill="none" className="inline-block text-gold"><circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" /></svg>
            Availability
          </h4>
          <AvailabilityManager
            weekly={newPractitioner.availability || defaultWeekly}
            handleAvailability={(weekly: WeeklyAvailability) => setNewPractitioner(p => ({ ...p, availability: weekly }))}
          />
        </div>
        <div className="flex gap-2 justify-end mt-4">
          <button type="button" className="btn btn-outline btn-sm" onClick={onCancel} disabled={loading}>Cancel</button>
          <button
            type="submit"
            className="btn btn-blue btn-sm"
            disabled={loading}
          >
            {loading && (
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>
            )}
            Add Practitioner
          </button>
        </div>
      </form>
    </div>
  )
};



export default AddPractitionerForm;

