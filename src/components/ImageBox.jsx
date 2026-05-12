import React from "react";

export default function ImageBox({ label, image, onUpload, active, onClick }) {
  return (
    <div
      className={`box image-box ${active ? "active" : ""}`}
      onClick={image ? onClick : undefined}
    >
      <input
        type="file"
        accept="image/*"
        id={`upload-${label}`}
        hidden
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            onUpload(URL.createObjectURL(file));
          }
        }}
      />

      {!image ? (
        <label htmlFor={`upload-${label}`} className="upload-label">
          {label}
        </label>
      ) : (
        <>
          <img src={image} alt={label} />
          <div className="corner-label">{label}</div>
        </>
      )}
    </div>
  );
}
