import { useState } from "react";
import ChildCard from "./components/ChildCard";

export default function App() {
  const [user, setUser] = useState({ name: "", dob: "", address: "", fee: "" });
  const [children, setChildren] = useState([]);
  const [submitted, setSubmitted] = useState(false);


  const handleChildrenCount = (countStr) => {
    const count = Math.max(0, Number(countStr));
    setChildren(
      Array.from({ length: count }, (_, i) => children[i] || { name: "", dob: "" })
    );
  };

  const handleChildChange = (index, field, value) => {
    const updated = [...children];
    updated[index] = { ...updated[index], [field]: value };
    setChildren(updated);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-slate-100 min-h-screen text-slate-900">
      {/* HEADER */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-grey mb-2" style={{ color: '#4B5563' }}>User Registration </h1>
        <p className="text-sm text-slate-600">Fill out your profile details and your children's information below.</p>
      </header>

      {}
      <form 
        onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} 
        className="bg-white p-6 rounded-xl border border-slate-300 shadow-sm space-y-5 mb-8"
      >
        <h2 className="text-xl font-bold text-black border-b pb-2" style={{ color: '#4B5563' }}>1. Personal Information</h2>
        
        <div>
          <label className="block text-sm font-bold text-black mb-1">Full Name</label>
          <input
            type="text"
            placeholder=" magacaga halkan geli"
            className="w-full border-2 border-slate-400 p-2.5 rounded text-black focus:border-indigo-600 outline-none"
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-black mb-1">Date of Birth</label>
            <input
              type="date"
              className="w-full border-2 border-slate-400 p-2.5 rounded text-black focus:border-indigo-600 outline-none"
              value={user.dob}
              onChange={(e) => setUser({ ...user, dob: e.target.value })}
             />
          </div>
          <div>
            <label className="block text-sm font-bold text-black mb-1">Fee ($)</label>
            <input
              type="number"
              placeholder="0.00"
              className="w-full border-2 border-slate-400 p-2.5 rounded text-black focus:border-indigo-600 outline-none"
              value={user.fee}
              onChange={(e) => setUser({ ...user, fee: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-black mb-1">Number of Children</label>
          <input
            type="number"
            min="0"
            placeholder="0"
            className="w-full border-2 border-slate-400 p-2.5 rounded text-black focus:border-indigo-600 outline-none"
            value={children.length || ""}
            onChange={(e) => handleChildrenCount(e.target.value)}
          />
        </div>

        {}
        {children.length > 0 && (
          <div className="pt-4 border-t border-slate-200">
            <h2 className="text-xl font-bold text-black mb-4">2. Children Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {children.map((child, index) => (
                <div key={index} className="border-2 border-slate-300 p-4 rounded-lg bg-slate-50 space-y-3">
                  <p className="font-bold text-sm text-indigo-700">Child #{index + 1}</p>
                  <input
                    type="text"
                    placeholder="Child's Name"
                    className="w-full border border-slate-400 p-2 rounded text-black bg-white text-sm"
                    value={child.name}
                    onChange={(e) => handleChildChange(index, "name", e.target.value)}
                  />
                  <input
                    type="date"
                    className="w-full border border-slate-400 p-2 rounded text-black bg-white text-sm"
                    value={child.dob}
                    onChange={(e) => handleChildChange(index, "dob", e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <button type="submit" className="w-full bg-black hover:bg-slate-800 text-white p-3 rounded-lg font-bold transition-colors">
          Submit
        </button>
      </form>

      {}
      {submitted && (
        <div className="space-y-6">
          {}
          <div className="bg-white p-6 rounded-xl border border-slate-300 shadow-sm">
            <h2 className="text-xl font-bold text-black border-b pb-2 mb-4" style={{ color: '#4B5563' }}>User Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <p><strong className="text-black block text-xs uppercase text-slate-500">Full Name:</strong> <span className="text-base font-medium">{user.name || "—"}</span></p>
              <p><strong className="text-black block text-xs uppercase text-slate-500">Date of Birth:</strong> <span className="text-base font-medium">{user.dob || "—"}</span></p>
              <p><strong className="text-black block text-xs uppercase text-slate-500">Fee Remitted:</strong> <span className="text-base font-bold text-emerald-700">${user.fee || "0.00"}</span></p>
            </div>
          </div>

          {}
          {children.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-black mb-4 font-black" style={{ color: '#4B5563' }}>Children Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {children.map((child, index) => (
                  <ChildCard key={index} child={child} index={index} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}