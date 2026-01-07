import { useState } from 'react';

export const Education = ({ education }) => {
  const [eduList, setEduList] = useState(education);
  const [editingId, setEditingId] = useState(null);
  const [tempEdu, setTempEdu] = useState({});
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEdu, setNewEdu] = useState({
    institution: '',
    degree: '',
    time: '',
    location: ''
  });

  const handleAdd = () => {
    if (newEdu.institution && newEdu.degree) {
      setEduList([...eduList, { ...newEdu, id: Date.now() }]);
      setNewEdu({ institution: '', degree: '', time: '', location: '' });
      setShowAddForm(false);
    }
  };

  const handleEditStart = (edu, index) => {
    setEditingId(index);
    setTempEdu({ ...edu });
  };

  const handleSave = (index) => {
    const updatedList = [...eduList];
    updatedList[index] = tempEdu;
    setEduList(updatedList);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this education entry?")) {
      const updatedList = eduList.filter((_, i) => i !== index);
      setEduList(updatedList);
    }
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0">Education</h2>
          <button 
            className="btn btn-outline-primary btn-sm"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <i className="bi bi-plus"></i> Add
          </button>
        </div>
        
        {showAddForm && (
          <div className="card border mb-3">
            <div className="card-body">
              <h5 className="mb-3">Add New Education</h5>
              <div className="row g-2">
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Institution"
                    value={newEdu.institution}
                    onChange={(e) => setNewEdu({...newEdu, institution: e.target.value})}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Degree"
                    value={newEdu.degree}
                    onChange={(e) => setNewEdu({...newEdu, degree: e.target.value})}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Time Period"
                    value={newEdu.time}
                    onChange={(e) => setNewEdu({...newEdu, time: e.target.value})}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Location"
                    value={newEdu.location}
                    onChange={(e) => setNewEdu({...newEdu, location: e.target.value})}
                  />
                </div>
                <div className="col-12">
                  <div className="d-flex gap-2 mt-2">
                    <button className="btn btn-primary btn-sm" onClick={handleAdd}>
                      Add Education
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
        
        <div className="vstack gap-3">
          {eduList.map((edu, idx) => (
            <div key={idx} className="d-flex gap-3">
              <div className="bg-light rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '48px', height: '48px' }}>
                <i className="bi bi-mortarboard text-secondary fs-4"></i>
              </div>
              <div className="flex-grow-1">
                {editingId === idx ? (
                  <div className="row g-2">
                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Institution"
                        value={tempEdu.institution}
                        onChange={(e) => setTempEdu({...tempEdu, institution: e.target.value})}
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Degree"
                        value={tempEdu.degree}
                        onChange={(e) => setTempEdu({...tempEdu, degree: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Time Period"
                        value={tempEdu.time}
                        onChange={(e) => setTempEdu({...tempEdu, time: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Location"
                        value={tempEdu.location}
                        onChange={(e) => setTempEdu({...tempEdu, location: e.target.value})}
                      />
                    </div>
                    <div className="col-12">
                      <div className="d-flex gap-2 mt-2">
                        <button className="btn btn-success btn-sm" onClick={() => handleSave(idx)}>
                          Save
                        </button>
                        <button className="btn btn-outline-secondary btn-sm" onClick={handleCancel}>
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h3 className="h5 fw-semibold mb-1">{edu.institution}</h3>
                        <p className="text-secondary mb-1">{edu.degree}</p>
                        <p className="text-muted small mb-1">{edu.time}</p>
                        <p className="text-muted small mb-0">{edu.location}</p>
                      </div>
                      <div className="d-flex gap-1">
                        <button 
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleEditStart(edu, idx)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button 
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(idx)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
          
          {eduList.length === 0 && (
            <div className="text-center text-muted py-3">
              No education added yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
};