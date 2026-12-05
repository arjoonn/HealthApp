import React, { useState, useEffect, useContext } from 'react';
import { PatientContext } from './PatientContext';

const FIELDS = [
  { name: 's_bp', label: 'Systolic BP', unit: 'mmHg' },
  { name: 'd_bp', label: 'Diastolic BP', unit: 'mmHg' },
  { name: 'pulse', label: 'Pulse Rate', unit: 'bpm', min: 60, max: 100 },
  { name: 'temp', label: 'Temperature', unit: '°C', min: 36.1, max: 37.2, step: '0.1' },
  { name: 'spo2', label: 'SpO₂', unit: '%', min: 95, max: 100 },
  { name: 'resp_rate', label: 'Respiratory Rate', unit: 'breaths/min', min: 12, max: 20 },
  { name: 'glucose', label: 'Blood Glucose', unit: 'mg/dL', min: 70, max: 140 },
];

const getStatus = (val, min, max) => (val > max ? 'HIGH' : val < min ? 'LOW' : 'NORMAL');

const BADGE = {
  HIGH: 'bg-red-600 text-white',
  LOW: 'bg-amber-400 text-amber-950',
  NORMAL: 'bg-emerald-100 text-emerald-700',
};

function evaluateRecord(rec) {
  const sBp = Number(rec.s_bp);
  const dBp = Number(rec.d_bp);
  const bpStatus =
    sBp > 120 || dBp > 80 ? 'HIGH' : sBp < 90 || dBp < 60 ? 'LOW' : 'NORMAL';

  const rows = [
    { label: 'Blood Pressure', value: `${sBp} / ${dBp} mmHg`, status: bpStatus },
    ...FIELDS.slice(2).map((f) => {
      const val = Number(rec[f.name]);
      return {
        label: f.label,
        value: `${val} ${f.unit}`,
        status: getStatus(val, f.min, f.max),
      };
    }),
  ];

  return {
    rows,
    hasAbnormal: rows.some((r) => r.status !== 'NORMAL'),
  };
}

function User() {
  const { pid, pname, p_age, gender } = useContext(PatientContext);
  const [records, setRecords] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [formData, setFormData] = useState(null);
  const [report, setReport] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!pid) return;
    fetch(`http://localhost:8080/vitalsign/patient/${pid}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load vital sign records');
        return res.json();
      })
      .then((data) => {
        setRecords(data);
        if (data.length > 0) {
          const first = data[0];
          const id = first.id ?? first.vid;
          setSelectedId(String(id));
          setFormData(first);
          setReport(evaluateRecord(first));
        }
      })
      .catch((err) => setError(err.message));
  }, [pid]);

  const handleSelectDate = (e) => {
    const id = e.target.value;
    setSelectedId(id);
    setMessage('');
    setError('');
    const rec = records.find((r) => String(r.id ?? r.vid) === id);
    if (rec) {
      setFormData(rec);
      setReport(evaluateRecord(rec));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const payload = {
        s_bp: Number(formData.s_bp),
        d_bp: Number(formData.d_bp),
        pulse: Number(formData.pulse),
        temp: Number(formData.temp),
        spo2: Number(formData.spo2),
        resp_rate: Number(formData.resp_rate),
        glucose: Number(formData.glucose),
        recordedAt: formData.recordedAt,
        patientId: Number(pid),
      };

      const res = await fetch(`http://localhost:8080/vitalsign/update_vital_sign/${selectedId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to update vital signs');
      const updated = await res.json();

      setRecords((prev) =>
        prev.map((r) => (String(r.id ?? r.vid) === selectedId ? { ...r, ...updated } : r))
      );
      setReport(evaluateRecord(payload));
      setMessage('Vital signs updated!');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Header + Date Selector */}
        <div className="bg-blue-700 text-white rounded-xl px-6 py-4 shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Patient History</h1>
            <p className="text-blue-100 text-sm">View &amp; update previous vital signs</p>
          </div>
          {records.length > 0 && (
            <select
              value={selectedId}
              onChange={handleSelectDate}
              className="bg-blue-600 text-white border border-blue-500 rounded-lg px-3 py-2 text-sm focus:outline-none"
            >
              {records.map((r) => {
                const id = r.id ?? r.vid;
                return (
                  <option key={id} value={id}>
                    {r.recordedAt || `Record #${id}`}
                  </option>
                );
              })}
            </select>
          )}
        </div>

        {!pid ? (
          <div className="bg-white rounded-xl p-8 text-center text-slate-500 shadow-sm">
            No patient selected. Please register a patient first.
          </div>
        ) : records.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-slate-500 shadow-sm">
            {error || 'No previous vital sign records found.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Patient Details + Editable Vital Signs */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-blue-50 px-5 py-3 border-b border-slate-200 font-semibold text-blue-800">
                  Patient Details
                </div>
                <div className="p-5 space-y-2 text-sm">
                  {[
                    ['Patient ID', pid],
                    ['Patient Name', pname || '—'],
                    ...(p_age ? [['Age', p_age]] : []),
                    ...(gender ? [['Gender', gender]] : []),
                    ['Recorded At', formData?.recordedAt || '—'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-slate-500">{k}</span>
                      <span className="font-medium text-slate-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {formData && (
                <form onSubmit={handleUpdate} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="bg-blue-50 px-5 py-3 border-b border-slate-200 font-semibold text-blue-800">
                    Update Vital Signs
                  </div>
                  <div className="p-5 space-y-3">
                    {error && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{error}</p>}
                    {message && <p className="text-sm text-emerald-700 bg-emerald-50 p-2 rounded-lg">{message}</p>}

                    {FIELDS.map((f) => (
                      <div key={f.name} className="grid grid-cols-12 items-center gap-2">
                        <label className="col-span-5 text-sm font-medium text-slate-700">{f.label}</label>
                        <input
                          type="number"
                          step={f.step || 'any'}
                          name={f.name}
                          value={formData[f.name] ?? ''}
                          onChange={handleChange}
                          required
                          className="col-span-4 border border-slate-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="col-span-3 text-xs text-slate-500">{f.unit}</span>
                      </div>
                    ))}

                    <button
                      type="submit"
                      className="w-full mt-2 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 cursor-pointer"
                    >
                      Update &amp; Check Alert
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Alert + Report */}
            <div className="lg:col-span-7 space-y-5">
              {report && (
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
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default User;
