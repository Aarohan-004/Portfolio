import { useState } from 'react';

export const Contact = ({ contactinfo }) => {
  const [contactData, setContactData] = useState(contactinfo);
  const [isEditing, setIsEditing] = useState(false);
  const [tempContact, setTempContact] = useState({ ...contactinfo });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setContactData(tempContact);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempContact(contactData);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setTempContact(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="h5 fw-semibold mb-0">Contact Info</h3>
          {!isEditing ? (
            <button className="btn btn-outline-primary btn-sm" onClick={handleEdit}>
              <i className="bi bi-pencil"></i> Edit
            </button>
          ) : (
            <div className="d-flex gap-2">
              <button className="btn btn-success btn-sm" onClick={handleSave}>
                <i className="bi bi-check"></i> Save
              </button>
              <button className="btn btn-outline-secondary btn-sm" onClick={handleCancel}>
                <i className="bi bi-x"></i> Cancel
              </button>
            </div>
          )}
        </div>
        
        <div className="vstack gap-3">
          <div className="d-flex align-items-center gap-3">
            <i className="bi bi-envelope text-secondary fs-5"></i>
            <div className="flex-grow-1">
              <p className="text-muted small mb-1">Email</p>
              {isEditing ? (
                <input
                  type="email"
                  className="form-control form-control-sm"
                  value={tempContact.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              ) : (
                <p className="mb-0">{contactData.email}</p>
              )}
            </div>
          </div>
          
          <div className="d-flex align-items-center gap-3">
            <i className="bi bi-telephone text-secondary fs-5"></i>
            <div className="flex-grow-1">
              <p className="text-muted small mb-1">Phone</p>
              {isEditing ? (
                <input
                  type="tel"
                  className="form-control form-control-sm"
                  value={tempContact.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              ) : (
                <p className="mb-0">{contactData.phone}</p>
              )}
            </div>
          </div>
          
          <div className="d-flex align-items-center gap-3">
            <i className="bi bi-geo-alt text-secondary fs-5"></i>
            <div className="flex-grow-1">
              <p className="text-muted small mb-1">Location</p>
              {isEditing ? (
                <input
                  type="text"
                  className="form-control form-control-sm"
                  value={tempContact.location}
                  onChange={(e) => handleChange('location', e.target.value)}
                />
              ) : (
                <p className="mb-0">{contactData.location}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};