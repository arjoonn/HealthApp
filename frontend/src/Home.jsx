import React, { useState, useContext } from 'react';
import { PatientContext } from './PatientContext';

const FIELDS = [
  { name: 's_bp', label: 'Systolic BP', unit: 'mmHg', ph: '90-120' },
  { name: 'd_bp', label: 'Diastolic BP', unit: 'mmHg', ph: '60-80' },
  { name: 'pulse', label: 'Pulse Rate', unit: 'bpm', ph: '60-100', min: 60, max: 100 },
  { name: 'temp', label: 'Temperature', unit: '°C', ph: '36.1-37.2', min: 36.1, max: 37.2, step: '0.1' },
  { name: 'spo2', label: 'SpO₂', unit: '%', ph: '95-100', min: 95, max: 100 },
  { name: 'resp_rate', label: 'Respiratory Rate', unit: 'breaths/min', ph: '12-20', min: 12, max: 20 },
  { name: 'glucose', label: 'Blood Glucose', unit: 'mg/dL', ph: '70-140', min: 70, max: 140 },
];

const getStatus = (val, min, max) => (val > max ? 'HIGH' : val < min ? 'LOW' : 'NORMAL');

const BADGE = {
  HIGH: 'bg-red-600 text-white',
  LOW: 'bg-amber-400 text-amber-950',
  NORMAL: 'bg-emerald-100 text-emerald-700',
};

const INITIAL = { s_bp: '', d_bp: '', pulse: '', temp: '', spo2: '', resp_rate: '', glucose: '' };

function Home() {
  const { pid, pname, p_age, gender, email, setPatient } = useContext(PatientContext);
  const [formData, setFormData] = useState(INITIAL);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [patientForm, setPatientForm] = useState({ pname: pname || '', p_age: p_age || '', gender: gender || 'Male', email: email || '' });

  const handlePatientSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`http://localhost:8080/patient/update/${pid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pname: patientForm.pname,
          p_age: Number(patientForm.p_age),
          gender: patientForm.gender,
          email: patientForm.email,
        }),
      });
      if (!res.ok) throw new Error('Failed to update patient details');
      const updated = await res.json();
      setPatient({
        pid,
        pname: updated.pname || patientForm.pname,
        p_age: updated.p_age ?? patientForm.p_age,
        gender: updated.gender || patientForm.gender,
        email: updated.email || patientForm.email,
      });
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB');
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = Object.fromEntries(
        Object.entries(formData).map(([k, v]) => [k, Number(v)])
      );
      const res = await fetch('http://localhost:8080/vitalsign/create_vital_sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          recordedAt: new Date().toISOString().slice(0, 19),
          patientId: Number(pid),
        }),
      });
      if (!res.ok) throw new Error('Failed to save vital signs');
      await res.json();

      const bpStatus =
        payload.s_bp > 120 || payload.d_bp > 80
          ? 'HIGH'
          : payload.s_bp < 90 || payload.d_bp < 60
          ? 'LOW'
          : 'NORMAL';

      const rows = [
        { label: 'Blood Pressure', value: `${payload.s_bp} / ${payload.d_bp} mmHg`, status: bpStatus },
        ...FIELDS.slice(2).map((f) => ({
          label: f.label,
          value: `${payload[f.name]} ${f.unit}`,
          status: getStatus(payload[f.name], f.min, f.max),
        })),
      ];

      setReport({
        rows,
        hasAbnormal: rows.some((r) => r.status !== 'NORMAL'),
        dateTime: `${dateStr} ${timeStr}`,
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="bg-blue-700 text-white rounded-xl px-6 py-4 shadow-md flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Health Alert</h1>
            <p className="text-blue-100 text-sm">Patient Vital Signs Monitoring</p>
          </div>
          <span className="text-sm bg-blue-600 px-3 py-1 rounded-lg">ID: {pid || 'N/A'}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-blue-50 px-5 py-3 border-b border-slate-200 flex items-center justify-between">
                <span className="font-semibold text-blue-800">Patient Details</span>
                {!isEditing && (
                  <button
                    type="button"
                    onClick={() => {
                      setPatientForm({ pname: pname || '', p_age: p_age || '', gender: gender || 'Male', email: email || '' });
                      setIsEditing(true);
                    }}
                    className="text-xs font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                  >
                    Edit
                  </button>
                )}
              </div>
              {isEditing ? (
                <form onSubmit={handlePatientSave} className="p-5 space-y-3 text-sm">
                  <input
                    type="text"
                    placeholder="Patient Name"
                    value={patientForm.pname}
                    onChange={(e) => setPatientForm((p) => ({ ...p, pname: e.target.value }))}
                    required
                    className="w-full border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={patientForm.email}
                    onChange={(e) => setPatientForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Age"
                      value={patientForm.p_age}
                      onChange={(e) => setPatientForm((p) => ({ ...p, p_age: e.target.value }))}
                      required
                      className="w-full border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={patientForm.gender}
                      onChange={(e) => setPatientForm((p) => ({ ...p, gender: e.target.value }))}
                      className="w-full border border-slate-300 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button type="submit" className="flex-1 py-1.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 cursor-pointer">
                      Save
                    </button>
                    <button type="button" onClick={() => setIsEditing(false)} className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 cursor-pointer">
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-5 space-y-2 text-sm">
                  {[
                    ['Patient ID', pid || '—'],
                    ['Patient Name', pname || '—'],
                    ...(p_age ? [['Age', p_age]] : []),
                    ...(gender ? [['Gender', gender]] : []),
                    ...(email ? [['Email', email]] : []),
                    ['Date', dateStr],
                    ['Time', timeStr],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-slate-500">{k}</span>
                      <span className="font-medium text-slate-800">{v}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-blue-50 px-5 py-3 border-b border-slate-200 font-semibold text-blue-800">
                Vital Signs
              </div>
              <div className="p-5 space-y-3">
                {error && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{error}</p>}
                {FIELDS.map((f) => (
                  <div key={f.name} className="grid grid-cols-12 items-center gap-2">
                    <label className="col-span-5 text-sm font-medium text-slate-700">{f.label}</label>
                    <input
                      type="number"
                      step={f.step || 'any'}
                      name={f.name}
                      value={formData[f.name]}
                      onChange={handleChange}
                      placeholder={f.ph}
                      readOnly={Boolean(report)}
                      required
                      className={`col-span-4 border rounded-lg px-3 py-1.5 text-sm focus:outline-none ${
                        report
                          ? 'border-slate-200 bg-slate-50 text-slate-500'
                          : 'border-slate-300 focus:ring-2 focus:ring-blue-500'
                      }`}
                    />
                    <span className="col-span-3 text-xs text-slate-500">{f.unit}</span>
                  </div>
                ))}
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={Boolean(report)}
                    className="flex-1 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Check Alert
                  </button>
                  <button type="button" onClick={() => { setFormData(INITIAL); setReport(null); setError(''); }} className="px-4 py-2.5 bg-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-300 cursor-pointer">
                    Reset
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {report ? (
              <>
                {report.hasAbnormal && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center font-bold shrink-0">!</span>
                    <div>
                      <h3 className="font-bold text-red-800">Abnormal Vital Signs Detected!</h3>
                      <p className="text-sm text-red-600">Please review the patient&apos;s condition promptly.</p>
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="bg-blue-50 px-5 py-3 border-b border-slate-200 font-semibold text-blue-800">
                    Patient Vital Signs Report
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="text-sm space-y-1 border-b border-slate-100 pb-3">
                      <p><span className="text-slate-500 inline-block w-28">Patient ID</span>: <span className="font-medium">{pid || '—'}</span></p>
                      <p><span className="text-slate-500 inline-block w-28">Patient Name</span>: <span className="font-medium">{pname || '—'}</span></p>
                      <p><span className="text-slate-500 inline-block w-28">Date &amp; Time</span>: <span className="font-medium">{report.dateTime}</span></p>
                    </div>

                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-500 border-b border-slate-200">
                          <th className="py-2">Vital Sign</th>
                          <th className="py-2">Value</th>
                          <th className="py-2 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {report.rows.map((r) => (
                          <tr key={r.label}>
                            <td className="py-2.5 font-medium text-slate-700">{r.label}</td>
                            <td className="py-2.5 text-slate-800">{r.value}</td>
                            <td className="py-2.5 text-right">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${BADGE[r.status]}`}>
                                {r.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {report.hasAbnormal && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700">
                        <span className="font-bold">Note:</span> One or more vital signs are outside the normal range. Please check the patient and take appropriate action.
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-10 text-center text-slate-500">
                Enter vital signs on the left and click <span className="font-semibold text-blue-600">Check Alert</span> to view the report.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
