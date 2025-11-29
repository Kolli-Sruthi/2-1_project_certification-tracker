import React from "react";

const CertCard = ({ cert, onEdit, onDelete }) => {
  const now = new Date();
  const expires = new Date(cert.expires);
  const diffDays = Math.ceil((expires - now) / (1000 * 60 * 60 * 24));

  let status = "active";
  if (diffDays < 0) status = "expired";
  else if (diffDays <= 180) status = "expiring";

  return (
    <div className="cert-card">
      <span className={`status ${status}`}>
        {status === "active"
          ? "Active"
          : status === "expiring"
          ? "Expiring Soon"
          : "Expired"}
      </span>
      <h3>{cert.title}</h3>
      <div className="issuer">{cert.issuer}</div>
      <div className="dates">
        <strong>Issued:</strong> {new Date(cert.issued).toLocaleDateString()} <br />
        <strong>Expires:</strong> {new Date(cert.expires).toLocaleDateString()}
      </div>
      {cert.file && (
        <div className="cert-file">
          <a href={cert.file} target="_blank" rel="noopener noreferrer">
            View Certificate
          </a>
        </div>
      )}
      <div className="actions">
        <button onClick={() => onEdit(cert)}>Edit</button>
        <button onClick={() => onDelete(cert.id)}>Delete</button>
      </div>
    </div>
  );
};

export default CertCard;
