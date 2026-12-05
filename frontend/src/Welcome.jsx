import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { PatientContext } from './PatientContext'

function Welcome() {
    const navigate = useNavigate();
    const { setPatient } = useContext(PatientContext);
    const [formData, setFormData] = useState({
        pid:"",
        pname:"",
        p_age:"",
        gender:"",
        email:"",
        date: new Date().toISOString().slice(0, 19)
    })

    const handleChange = (e) =>{
        const{name,value} = e.target;
        setFormData((prev)=>({...prev, [name]:value}))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:8080/patient/create_patient", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...formData,
                    p_age: Number(formData.p_age)
                })
            });

            if (!res.ok) {
                throw new Error("Failed to create patient");
            }

            const data = await res.json();
            setPatient({ pid: data.pid, pname: data.pname || formData.pname });

            navigate("/home", { state: { patient: data, pname: formData.pname } });
        } catch (error) {
            console.error(error);
        }
    }

    
  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Patient Details</h2>
          <p className="text-sm text-slate-500 mt-1">
            Enter your information to get started.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Patient Name
            </label>
            <input
              type="text"
              name="pname"
              value={formData.pname}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Age
              </label>
              <input
                type="number"
                name="p_age"
                value={formData.p_age}
                onChange={handleChange}
                placeholder="Enter your age"
                required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Your Email"
              required
              className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Date
            </label>
            <input
              type="text"
              name="date"
              value={formData.date}
              readOnly
              className="w-full border border-slate-200 bg-slate-50 text-slate-500 rounded-lg px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-sm hover:bg-blue-700 active:scale-[0.99] transition cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
    </>
  )
}

export default Welcome