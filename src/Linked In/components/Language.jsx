import { useState } from 'react';

export const Language = ({ languages }) => {
  const [languageList, setLanguageList] = useState(languages);
  const [editingId, setEditingId] = useState(null);
  const [tempLang, setTempLang] = useState({});
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLang, setNewLang] = useState({
    name: '',
    proficiency: ''
  });

  const handleAdd = () => {
    if (newLang.name && newLang.proficiency) {
      setLanguageList([...languageList, { ...newLang, id: Date.now() }]);
      setNewLang({ name: '', proficiency: '' });
      setShowAddForm(false);
    }
  };

  const handleEditStart = (lang) => {
    setEditingId(lang.id);
    setTempLang({ ...lang });
  };

  const handleSave = (id) => {
    setLanguageList(languageList.map(lang => 
      lang.id === id ? tempLang : lang
    ));
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this language?")) {
      setLanguageList(languageList.filter(lang => lang.id !== id));
    }
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="h5 fw-semibold mb-0">Languages</h3>
          <button 
            className="btn btn-outline-primary btn-sm"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <i className="bi bi-plus"></i> Add
          </button>
        </div>
        
        {/* Add Language Form */}
        {showAddForm && (
          <div className="card border mb-3">
            <div className="card-body">
              <h5 className="mb-3">Add New Language</h5>
              <div className="row g-2">
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Language Name"
                    value={newLang.name}
                    onChange={(e) => setNewLang({...newLang, name: e.target.value})}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Proficiency Level"
                    value={newLang.proficiency}
                    onChange={(e) => setNewLang({...newLang, proficiency: e.target.value})}
                  />
                </div>
                <div className="col-12">
                  <div className="d-flex gap-2 mt-2">
                    <button className="btn btn-primary btn-sm" onClick={handleAdd}>
                      Add Language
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
        
        {/* Languages List */}
        <div className="vstack gap-2">
          {languageList.map((lang) => (
            <div key={lang.id} className="d-flex justify-content-between align-items-center">
              {editingId === lang.id ? (
                <div className="row g-2 w-100">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Language Name"
                      value={tempLang.name}
                      onChange={(e) => setTempLang({...tempLang, name: e.target.value})}
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Proficiency Level"
                      value={tempLang.proficiency}
                      onChange={(e) => setTempLang({...tempLang, proficiency: e.target.value})}
                    />
                  </div>
                  <div className="col-12">
                    <div className="d-flex gap-2 mt-1">
                      <button className="btn btn-success btn-sm" onClick={() => handleSave(lang.id)}>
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
                  <div>
                    <p className="fw-medium mb-0">{lang.name}</p>
                    <p className="text-muted small mb-0">{lang.proficiency}</p>
                  </div>
                  <div className="d-flex gap-1">
                    <button 
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => handleEditStart(lang)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button 
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(lang.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
          
          {languageList.length === 0 && (
            <div className="text-center text-muted py-2">
              No languages added yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
};