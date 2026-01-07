import { useState } from 'react';

export const Skills = ({ skills }) => {
  const [skillList, setSkillList] = useState(skills);
  const [newSkill, setNewSkill] = useState('');
  
  // For each skill, track if it's being edited
  const [editingStates, setEditingStates] = useState({});
  const [editingTexts, setEditingTexts] = useState({});

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      const newSkillObj = { id: Date.now(), name: newSkill.trim() };
      setSkillList([...skillList, newSkillObj]);
      setNewSkill('');
    }
  };

  const handleDeleteSkill = (id) => {
    if (window.confirm("Are you sure you want to delete this skill?")) {
      setSkillList(skillList.filter(skill => skill.id !== id));
      // Remove editing state if this skill was being edited
      const newEditingStates = { ...editingStates };
      delete newEditingStates[id];
      setEditingStates(newEditingStates);
    }
  };

  const handleEditStart = (skill) => {
    // Set only this skill to editing mode
    setEditingStates({
      ...editingStates,
      [skill.id]: true
    });
    // Set the current text for this skill
    setEditingTexts({
      ...editingTexts,
      [skill.id]: skill.name
    });
  };

  const handleSaveEdit = (id) => {
    const newText = editingTexts[id];
    if (newText && newText.trim()) {
      setSkillList(skillList.map(skill => 
        skill.id === id ? { ...skill, name: newText.trim() } : skill
      ));
      // Remove from editing state
      const newEditingStates = { ...editingStates };
      delete newEditingStates[id];
      setEditingStates(newEditingStates);
    }
  };

  const handleCancelEdit = (id) => {
    // Remove from editing state
    const newEditingStates = { ...editingStates };
    delete newEditingStates[id];
    setEditingStates(newEditingStates);
  };

  const handleEditTextChange = (id, text) => {
    setEditingTexts({
      ...editingTexts,
      [id]: text
    });
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0">Skills</h2>
        </div>
        
        {/* Add Skill Form */}
        <div className="mb-3">
          <div className="input-group input-group-sm">
            <input
              type="text"
              className="form-control"
              placeholder="Add a new skill"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
            />
            <button className="btn btn-primary" onClick={handleAddSkill}>
              <i className="bi bi-plus"></i> Add
            </button>
          </div>
        </div>
        
        {/* Skills List */}
        <div className="d-flex flex-wrap gap-2">
          {skillList.map((skill) => (
            <div key={skill.id} className="position-relative">
              {editingStates[skill.id] ? (
                // Edit mode for this specific skill
                <div className="d-flex gap-1 mb-2">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={editingTexts[skill.id] || ''}
                    onChange={(e) => handleEditTextChange(skill.id, e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(skill.id)}
                    autoFocus
                  />
                  <button 
                    className="btn btn-success btn-sm" 
                    onClick={() => handleSaveEdit(skill.id)}
                  >
                    <i className="bi bi-check"></i>
                  </button>
                  <button 
                    className="btn btn-outline-secondary btn-sm" 
                    onClick={() => handleCancelEdit(skill.id)}
                  >
                    <i className="bi bi-x"></i>
                  </button>
                </div>
              ) : (
                // Display mode for this skill
                <span className="badge bg-light text-dark border skill-tag py-2 px-3 d-flex align-items-center gap-1">
                  {skill.name}
                  <div className="d-flex gap-1">
                    <button 
                      className="btn btn-outline-primary btn-sm p-0"
                      onClick={() => handleEditStart(skill)}
                      style={{ fontSize: '10px' }}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button 
                      className="btn btn-outline-danger btn-sm p-0"
                      onClick={() => handleDeleteSkill(skill.id)}
                      style={{ fontSize: '10px' }}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </span>
              )}
            </div>
          ))}
          
          {skillList.length === 0 && (
            <div className="text-center text-muted w-100 py-2">
              No skills added yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
};