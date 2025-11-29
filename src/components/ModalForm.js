import React, { useState, useEffect } from "react";

const ModalForm = ({ show, onClose, onSave, editingCert }) => {
  const [form, setForm] = useState({ title: "", issuer: "", issued: "", expires: "", file: "" });

  useEffect(() => {
    if (editingCert) {
      setForm({ ...editingCert });
    } else {
      setForm({ title: "", issuer: "", issued: "", expires: "", file: "" });
    }
  }, [editingCert]);

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === "file") {
      setForm({ ...form, file: files[0] ? URL.createObjectURL(files[0]) : "" });
    } else {
      setForm({ ...form, [id]: value });
    }
  };

  const handleSubmit = () => {
    if (!form.title || !form.issuer || !form.issued || !form.expires) {
      alert("Please fill all fields");
      return;
    }
    if (new Date(form.expires) <= new Date(form.issued)) {
      alert("Expiry date must be after issue date");
      return;
    }
    onSave(form);
    setForm({ title: "", issuer: "", issued: "", expires: "", file: "" });
  };

  if (!show) return null;

  return (
    <div className="modal active">
      <div className="modal-content">
        <h2>{editingCert ? "Edit Certification" : "Add New Certification"}</h2>

        <label>Certification Title</label>
        <input id="title" type="text" value={form.title} onChange={handleChange} />

        <label>Issuer</label>
        <input id="issuer" type="text" value={form.issuer} onChange={handleChange} />

        <label>Issue Date</label>
        <input id="issued" type="date" value={form.issued} onChange={handleChange} />

        <label>Expiry Date</label>
        <input id="expires" type="date" value={form.expires} onChange={handleChange} />

        <label>Certificate File (optional)</label>
        <input id="file" type="file" onChange={handleChange} />

        <button onClick={handleSubmit}>{editingCert ? "Save Changes" : "Save Certification"}</button>
        <button className="cancel-btn" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default ModalForm;
