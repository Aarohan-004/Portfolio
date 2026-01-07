import { useState } from 'react';

export const Projects = ({ projects }) => {
  const [projectList, setProjectList] = useState(projects);
  const [editingId, setEditingId] = useState(null);
  const [tempProject, setTempProject] = useState({});
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    tech: []
  });
  const [newTech, setNewTech] = useState('');

  const handleAddProject = () => {
    if (newProject.name && newProject.description) {
      setProjectList([...projectList, { ...newProject, id: Date.now() }]);
      setNewProject({ name: '', description: '', tech: [] });
      setShowAddForm(false);
    }
  };

  const handleAddTech = () => {
    if (newTech.trim()) {
      setNewProject({
        ...newProject,
        tech: [...newProject.tech, newTech.trim()]
      });
      setNewTech('');
    }
  };

  const removeTech = (techToRemove) => {
    setNewProject({
      ...newProject,
      tech: newProject.tech.filter(t => t !== techToRemove)
    });
  };

  const handleEditStart = (project) => {
    setEditingId(project.id);
    setTempProject({ ...project });
  };

  const handleSaveEdit = (id) => {
    setProjectList(projectList.map(proj => 
      proj.id === id ? tempProject : proj
    ));
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDeleteProject = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjectList(projectList.filter(proj => proj.id !== id));
    }
  };

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0">Projects</h2>
          <button 
            className="btn btn-outline-primary btn-sm"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <i className="bi bi-plus"></i> Add
          </button>
        </div>
        
        {/* Add Project Form */}
        {showAddForm && (
          <div className="card border mb-3">
            <div className="card-body">
              <h5 className="mb-3">Add New Project</h5>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control form-control-sm mb-2"
                  placeholder="Project Name"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                />
                <textarea
                  className="form-control form-control-sm mb-2"
                  placeholder="Project Description"
                  rows="3"
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                />
                <div className="input-group input-group-sm mb-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Add technology"
                    value={newTech}
                    onChange={(e) => setNewTech(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTech()}
                  />
                  <button className="btn btn-outline-primary" onClick={handleAddTech}>
                    Add
                  </button>
                </div>
                <div className="d-flex flex-wrap gap-1">
                  {newProject.tech.map((tech, i) => (
                    <span key={i} className="badge bg-primary bg-opacity-10 text-primary py-1 px-2 d-flex align-items-center gap-1">
                      {tech}
                      <button 
                        className="btn btn-outline-danger btn-sm p-0"
                        onClick={() => removeTech(tech)}
                        style={{ fontSize: '10px' }}
                      >
                        <i className="bi bi-x"></i>
                      </button>
                    </span>
                  ))}
                </div>
              </div>
              <div className="d-flex gap-2">
                <button className="btn btn-primary btn-sm" onClick={handleAddProject}>
                  Add Project
                </button>
                <button className="btn btn-outline-secondary btn-sm" onClick={() => setShowAddForm(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Projects List */}
        <div className="vstack gap-3">
          {projectList.map((project, idx) => (
            <div key={project.id} className="border-bottom pb-3">
              {editingId === project.id ? (
                <div>
                  <input
                    type="text"
                    className="form-control form-control-sm mb-2"
                    placeholder="Project Name"
                    value={tempProject.name}
                    onChange={(e) => setTempProject({...tempProject, name: e.target.value})}
                  />
                  <textarea
                    className="form-control form-control-sm mb-2"
                    placeholder="Project Description"
                    rows="3"
                    value={tempProject.description}
                    onChange={(e) => setTempProject({...tempProject, description: e.target.value})}
                  />
                  <div className="d-flex gap-2">
                    <button className="btn btn-success btn-sm" onClick={() => handleSaveEdit(project.id)}>
                      Save
                    </button>
                    <button className="btn btn-outline-secondary btn-sm" onClick={handleCancelEdit}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h3 className="h5 fw-semibold mb-0">{project.name}</h3>
                    <div className="d-flex gap-1">
                      <button 
                        className="btn btn-outline-primary btn-sm"
                        onClick={() => handleEditStart(project)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button 
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                  <p className="text-secondary mb-2">{project.description}</p>
                  <div className="d-flex flex-wrap gap-1">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="badge bg-primary bg-opacity-10 text-primary py-1 px-2">
                        {tech}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
          
          {projectList.length === 0 && (
            <div className="text-center text-muted py-3">
              No projects added yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
};