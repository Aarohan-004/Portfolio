import { useState } from 'react';

export const Experience = ({ experience, location }) => {
  const [expData, setExpData] = useState(experience);
  const [isEditing, setIsEditing] = useState(false);
  const [tempExp, setTempExp] = useState({ ...experience });
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newExp, setNewExp] = useState({
    title: '',
    company: '',
    time: '',
    location: ''
  });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setExpData(tempExp);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempExp(expData);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setTempExp(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddNew = () => {
    if (newExp.title && newExp.company) {
      setExpData(newExp);
      setNewExp({ title: '', company: '', time: '', location: '' });
      setShowAddForm(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this experience?")) {
      setExpData({
        title: 'No experience added',
        company: '',
        time: '',
        location: ''
      });
    }
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0">Experience</h2>
          <div className="d-flex gap-2">
            {!isEditing ? (
              <>
                <button 
                  className="btn btn-outline-primary btn-sm" 
                  onClick={() => setShowAddForm(!showAddForm)}
                >
                  <i className="bi bi-plus"></i> Add
                </button>
                <button className="btn btn-outline-primary btn-sm" onClick={handleEdit}>
                  <i className="bi bi-pencil"></i> Edit
                </button>
                <button className="btn btn-outline-danger btn-sm" onClick={handleDelete}>
                  <i className="bi bi-trash"></i> Delete
                </button>
              </>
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
        </div>
        
        {showAddForm && (
          <div className="card border mb-3">
            <div className="card-body">
              <h5 className="mb-3">Add New Experience</h5>
              <div className="row g-2">
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Job Title"
                    value={newExp.title}
                    onChange={(e) => setNewExp({...newExp, title: e.target.value})}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Company"
                    value={newExp.company}
                    onChange={(e) => setNewExp({...newExp, company: e.target.value})}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Time Period"
                    value={newExp.time}
                    onChange={(e) => setNewExp({...newExp, time: e.target.value})}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Location"
                    value={newExp.location}
                    onChange={(e) => setNewExp({...newExp, location: e.target.value})}
                  />
                </div>
                <div className="col-12">
                  <div className="d-flex gap-2 mt-2">
                    <button className="btn btn-primary btn-sm" onClick={handleAddNew}>
                      Add Experience
                    </button>
                    <button className="btn btn-outline-secondary btn-sm" onClick={() => setShowAddForm(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="d-flex gap-3">
          <div className="bg-light rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '48px', height: '48px' }}>
            <i className="bi bi-briefcase text-secondary fs-4"></i>
          </div>
          <div className="flex-grow-1">
            {isEditing ? (
              <div className="row g-2">
                <div className="col-12">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Job Title"
                    value={tempExp.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                  />
                </div>
                <div className="col-12">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Company"
                    value={tempExp.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Time Period"
                    value={tempExp.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Location"
                    value={tempExp.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                  />
                </div>
              </div>
            ) : (
              <>
                <h3 className="h5 fw-semibold mb-1">{expData.title}</h3>
                <p className="text-secondary mb-1">{expData.company}</p>
                <p className="text-muted small mb-1">{expData.time}</p>
                <p className="text-muted small mb-0">{expData.location}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};