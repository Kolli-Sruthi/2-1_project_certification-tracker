import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Summary from "./components/Summary";
import CertCard from "./components/CertCard";
import ModalForm from "./components/ModalForm";

function App() {
  const [certifications, setCertifications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCert, setEditingCert] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("certifications")) || [
      { id: 1, title: "AWS Solutions Architect", issuer: "Amazon", issued: "2023-01-15", expires: "2026-01-15" },
      { id: 2, title: "Google Cloud Architect", issuer: "Google", issued: "2022-06-10", expires: "2024-06-10" },
    ];
    setCertifications(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("certifications", JSON.stringify(certifications));
  }, [certifications]);

  const openAddModal = () => {
    setEditingCert(null);
    setShowModal(true);
  };

  const handleSave = (cert) => {
    if (editingCert) {
      setCertifications(certifications.map(c => c.id === editingCert.id ? { ...editingCert, ...cert } : c));
    } else {
      setCertifications([...certifications, { ...cert, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const handleEdit = (cert) => {
    setEditingCert(cert);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    setCertifications(certifications.filter(c => c.id !== id));
  };

  const counts = { total: certifications.length, active: 0, expiring: 0, expired: 0 };
  certifications.forEach(cert => {
    const now = new Date();
    const exp = new Date(cert.expires);
    const diffDays = Math.ceil((exp - now) / (1000*60*60*24));
    if (diffDays < 0) counts.expired++;
    else if (diffDays <= 180) counts.expiring++;
    else counts.active++;
  });

  return (
    <div className="App">
      <Header onAdd={openAddModal} />
      <Summary counts={counts} />
      <section>
        <h2>Your Certifications</h2>
        <div className="cert-list">
          {certifications.map(c => (
            <CertCard
              key={c.id}
              cert={c}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>
      <ModalForm
        show={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSave}
        editingCert={editingCert}
      />
    </div>
  );
}

export default App;
