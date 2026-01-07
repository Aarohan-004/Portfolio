const PersonalDetails = ({ userdetails, onToggleActive }) => {
  const {
    firstName,
    lastName,
    profilePicture,
    education,
    age,
    occupation,
    address,
    skills,
    fathersName,
    mothersName,
    grandFathersName,
    grandMothersName,
    martialStatus,
    company,
    experience,
    hobbies,
    isActive,
  } = userdetails;

  return (
    <div className="col-sm-12 col-md-6 col-lg-4 mb-4">
      <div className={`card h-100 shadow-sm ${!isActive ? "opacity-75" : ""}`}>
        <div className="card-header d-flex justify-content-between align-items-center">
          <div className="text-center flex-grow-1">
            <h3 className="mb-0">
              {firstName} {lastName}
            </h3>
          </div>
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id={`activeSwitch-${userdetails.id}`}
              checked={isActive}
              onChange={onToggleActive}
              style={{ transform: "scale(1.2)" }}
            />
            <label
              className="form-check-label"
              htmlFor={`activeSwitch-${userdetails.id}`}
            >
              <span
                className={`badge ${isActive ? "bg-success" : "bg-secondary"}`}
              >
                {isActive ? "Active" : "Inactive"}
              </span>
            </label>
          </div>
        </div>

        <div className="text-center mt-3">
          <img
            src={profilePicture}
            className="rounded-circle"
            alt={`${firstName} ${lastName}`}
            style={{ width: "150px", height: "150px", objectFit: "cover" }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=random`;
            }}
          />
        </div>

        <div className="card-body">
          <h5 className="card-title border-bottom pb-2">Personal Details</h5>
          <ul className="list-unstyled">
            <li>
              <strong>Age:</strong> {age}
            </li>
            <li>
              <strong>Education:</strong> {education}
            </li>
            <li>
              <strong>Occupation:</strong> {occupation}
            </li>
            <li>
              <strong>Address:</strong> {address.street}, {address.city},{" "}
              {address.state}, {address.country}
            </li>
            <li>
              <strong>Marital Status:</strong> {martialStatus}
            </li>
            <li>
              <strong>Company:</strong> {company}
            </li>
            <li>
              <strong>Experience:</strong> {experience} years
            </li>
            <li>
              <strong>Skills:</strong>{" "}
              {Array.isArray(skills) ? skills.join(", ") : skills}
            </li>
            <li>
              <strong>Hobbies:</strong>{" "}
              {Array.isArray(hobbies) ? hobbies.join(", ") : hobbies}
            </li>
            <li>
              <strong>Status:</strong>
              <span
                className={`ms-3 badge ${
                  isActive ? "bg-success" : "bg-secondary"
                }`}
              >
                {isActive ? "Active User" : "Inactive User"}
              </span>
            </li>
          </ul>

          <h5 className="card-title border-bottom pb-2 mt-3">Family Details</h5>
          <ul className="list-unstyled">
            <li>
              <strong>Father:</strong> {fathersName}
            </li>
            <li>
              <strong>Mother:</strong> {mothersName}
            </li>
            <li>
              <strong>Grandfather:</strong> {grandFathersName}
            </li>
            <li>
              <strong>Grandmother:</strong> {grandMothersName}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PersonalDetails;
