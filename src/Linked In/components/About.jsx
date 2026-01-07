import { useState } from 'react';

export const About = ({ about }) => {
  const [aboutData, setAboutData] = useState(about);
  const [isEditing, setIsEditing] = useState(false);
  const [tempAbout, setTempAbout] = useState({ ...about });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setAboutData(tempAbout);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempAbout(aboutData);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setTempAbout(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0">About</h2>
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
        
        <div className="text-secondary">
          {isEditing ? (
            <>
              <div className="mb-3">
                <label className="form-label">About Paragraph 1</label>
                <textarea 
                  className="form-control"
                  rows="3"
                  value={tempAbout.one}
                  onChange={(e) => handleChange('one', e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">About Paragraph 2</label>
                <textarea 
                  className="form-control"
                  rows="3"
                  value={tempAbout.two}
                  onChange={(e) => handleChange('two', e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <p className="mb-2">{aboutData.one}</p>
              <p className="mb-0">{aboutData.two}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};