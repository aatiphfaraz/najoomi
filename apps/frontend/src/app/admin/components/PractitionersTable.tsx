import React, { useState } from "react";
import AddPractitionerForm from "./AddPractitionerForm";
import { Practitioner } from "../../constants/practitioners";
import { WeeklyAvailability } from "./AvailabilityManager";
import Image from "next/image";

interface PractitionersTableProps {
  practitioners: Practitioner[];
  onSaveEdit: (practitioner: Practitioner) => void;
  onAddPractitioner: (practitioner: Practitioner) => Promise<void> | void;
}

export const defaultWeekly: WeeklyAvailability = {
  sun: { unavailable: true, slots: [] },
  mon: { unavailable: false, slots: [{ start: "09:00 AM", end: "05:00 PM" }] },
  tue: { unavailable: false, slots: [{ start: "09:00 AM", end: "05:00 PM" }] },
  wed: { unavailable: false, slots: [{ start: "09:00 AM", end: "05:00 PM" }] },
  thu: { unavailable: false, slots: [{ start: "09:00 AM", end: "05:00 PM" }] },
  fri: { unavailable: false, slots: [{ start: "09:00 AM", end: "05:00 PM" }] },
  sat: { unavailable: true, slots: [] },
};

const defaultBlankPractitioner: Omit<Practitioner, "_id"> = {
  name: '',
  title: '',
  image: '',
  experience: '',
  specialties: [],
  rating: 5,
  price: '',
  discountPrice: '',
  type: 'therapist',
  duration: '',
  description: '',
  starPractitioner: false,
  reviews: [],
  availability: defaultWeekly,
  email: "",
  phone: ""
};

const PractitionersTable: React.FC<PractitionersTableProps> = ({ practitioners, onSaveEdit, onAddPractitioner }) => {
  const [practionerData, setPractionerData] = useState<Practitioner>(defaultBlankPractitioner as Practitioner);
  const [showAddForm, setShowAddForm] = useState(false);

  if (showAddForm || practionerData._id) {
    return (
      <div className="my-6">
        <AddPractitionerForm
          newPractitioner={practionerData}
          setNewPractitioner={setPractionerData}
          handleAddPractitioner={async (e) => {
            e.preventDefault();
            if (!practionerData?._id && onAddPractitioner) {
              await onAddPractitioner(practionerData);
            } else if (practionerData?._id && onSaveEdit) {
              console.log(practionerData)
              await onSaveEdit(practionerData);
            }
            setShowAddForm(false);
            setPractionerData(defaultBlankPractitioner as Practitioner);
          }}
          onCancel={() => {
            setPractionerData(defaultBlankPractitioner as Practitioner);
            setShowAddForm(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="card overflow-x-auto my-6 relative">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <span className="font-display font-semibold text-2xl text-primary">Practitioners</span>

        <button
          onClick={() => setShowAddForm(true)}
          className="btn btn-blue btn-sm"
        >
          Add Practitioner
        </button>

      </div>

      <table className="min-w-full text-sm text-ink">
        <thead className="bg-sand text-primary">
          <tr>
            <th className="px-4 py-2 font-semibold text-left">Image</th>
            <th className="px-4 py-2 font-semibold text-left">Name</th>
            <th className="px-4 py-2 font-semibold text-left">Title</th>
            <th className="px-4 py-2 font-semibold text-left">Type</th>
            <th className="px-4 py-2 font-semibold text-left">Experience</th>
            <th className="px-4 py-2 font-semibold text-left">Specialties</th>
            <th className="px-4 py-2 font-semibold text-left">Rating</th>
            <th className="px-4 py-2 font-semibold text-left">Price</th>
            <th className="px-4 py-2 font-semibold text-left">Star</th>
          </tr>
        </thead>


        <tbody>
          {practitioners.map((p) => (
            <tr
              key={p._id}
              className="border-b border-line last:border-b-0 hover:bg-sand/60 transition cursor-pointer"
              onClick={() => {
                setPractionerData({ ...p });
              }}
            >
              <td className="px-4 py-2"><Image src={p.image} alt={p.name} width={48} height={48} className="w-12 h-12 rounded-full object-cover border border-line-strong" /></td>
              <td className="px-4 py-2 font-semibold">{p.name}</td>
              <td className="px-4 py-2">{p.title}</td>
              <td className="px-4 py-2 capitalize">{p.type}</td>
              <td className="px-4 py-2">{p.experience}</td>
              <td className="px-4 py-2 max-w-[200px]">
                <div className="flex flex-wrap gap-1">
                  {p.specialties.map((s, i) => (
                    <span key={i} className="chip !px-2 !py-0.5 text-xs">{s}</span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-2 text-gold-deep font-bold">{p.rating}★</td>
              <td className="px-4 py-2">
                <span className="font-medium">₹{p.price}</span>
                {p.discountPrice && p.discountPrice !== "1" && (
                  <span className="ml-2 text-xs text-primary bg-sand px-2 py-0.5 rounded-full">₹{p.discountPrice}</span>
                )}
              </td>
              <td className="px-4 py-2 text-center">
                {p.starPractitioner && (
                  <span title="Star Practitioner" className="text-gold text-xl">★</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PractitionersTable;
