import { useState } from 'react';

export const ProfileHeader = ({ data }) => {
  const [profile, setProfile] = useState(data);
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState({ ...data });

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setProfile(tempData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(profile);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setTempData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempData(prev => ({
          ...prev,
          image: { url: reader.result }
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="card border-0 shadow-sm mb-4">
      {/* Banner */}
      <div className="profile-banner bg-primary" style={{ height: '200px' }}>
        {isEditing && (
          <div className="position-absolute top-0 end-0 m-3">
            <button 
              className="btn btn-light btn-sm"
              onClick={() => document.getElementById('bannerUpload').click()}
            >
              <i className="bi bi-camera"></i> Change Banner
            </button>
            <input 
              type="file" 
              id="bannerUpload" 
              className="d-none" 
              accept="image/*"
            />
          </div>
        )}
      </div>
      
      <div className="card-body position-relative">
        {/* Avatar Container - Fixed positioning */}
        <div className="position-absolute top-0 start-0 translate-middle-y ms-4">
          <div 
            className="rounded-circle border-4 border-white bg-light overflow-hidden" 
            style={{ width: '120px', height: '120px' }}
          >
            <img 
              src={profile.image.url} 
              alt={profile.name}
              className="w-100 h-100 object-fit-cover"
            />
          </div>
          {isEditing && (
            <div className="mt-2 text-center">
              <button 
                className="btn btn-outline-secondary btn-sm"
                onClick={() => document.getElementById('avatarUpload').click()}
              >
                <i className="bi bi-camera"></i> Change Photo
              </button>
              <input 
                type="file" 
                id="avatarUpload" 
                className="d-none" 
                accept="image/*"
                onChange={handleImageChange}
              />
            </div>
          )}
        </div>
        
        {/* Edit Button Container - Moved to the right side */}
        <div className="position-absolute top-0 end-0 m-3">
          {!isEditing ? (
            <button className="btn btn-outline-primary" onClick={handleEdit}>
              <i className="bi bi-pencil me-1"></i> Edit Profile
            </button>
          ) : (
            <div className="d-flex flex-column gap-2">
              <button className="btn btn-success" onClick={handleSave}>
                <i className="bi bi-check me-1"></i> Save
              </button>
              <button className="btn btn-outline-secondary" onClick={handleCancel}>
                <i className="bi bi-x me-1"></i> Cancel
              </button>
            </div>
          )}
        </div>
        
        {/* Profile Info - Added margin to avoid overlap */}
        <div className="mt-5 pt-5">
          {isEditing ? (
            <>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={tempData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Headline</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={tempData.headline}
                  onChange={(e) => handleChange('headline', e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <h1 className="h2 fw-bold mb-1">{profile.name}</h1>
              <p className="h5 text-secondary mb-2">{profile.headline}</p>
            </>
          )}
          
          <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
            <span className="text-muted">
              <i className="bi bi-geo-alt me-1"></i>
              {profile.contactinfo.location}
            </span>
            <span className="text-primary fw-semibold">
              {profile.connections}+ connections
            </span>
          </div>
          
          {/* Action Buttons */}
          <div className="d-flex flex-wrap gap-2 mb-3">
            <button className="btn btn-primary px-4 rounded-pill">
              Open to
            </button>
            <button className="btn btn-outline-primary px-4 rounded-pill">
              Add profile section
            </button>
            <button className="btn btn-outline-secondary px-4 rounded-pill">
              More
            </button>
          </div>
          
          {/* Social Links */}
          <div className="d-flex flex-wrap gap-2 pt-3 border-top">
            <a
              href={profile.sociallinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark text-white d-flex align-items-center gap-2 rounded-pill px-4"
            >
              <i className="bi bi-github"></i>
              <span>GitHub</span>
            </a>
            <a
              href={profile.sociallinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary d-flex align-items-center gap-2 rounded-pill px-4"
            >
              <i className="bi bi-linkedin"></i>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}; 