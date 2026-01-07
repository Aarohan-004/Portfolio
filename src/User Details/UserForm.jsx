import { useState } from "react";

const UserForm = ({ onAddUser, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    profilePicture: "",
    education: "",
    age: "",
    occupation: "",
    address: {
      street: "",
      city: "",
      state: "",
      country: "",
    },
    fathersName: "",
    mothersName: "",
    grandFathersName: "",
    grandMothersName: "",
    martialStatus: "",
    company: "",
    experience: "",
    skills: [],
    hobbies: "",
    isActive: true, // Added isActive field with default true
  });

  const changeHandler = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.startsWith("address.")) {
      const key = name.split(".")[1];
      setFormData({
        ...formData,
        address: {
          ...formData.address,
          [key]: value,
        },
      });
    } else if (name === "skills") {
      setFormData({
        ...formData,
        skills: value.split(",").map((s) => s.trim()),
      });
    } else if (type === "checkbox") {
      setFormData({
        ...formData,
        [name]: checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    onAddUser(formData);
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">First Name</label>
          <input
            type="text"
            name="firstName"
            className="form-control"
            value={formData.firstName}
            onChange={changeHandler}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Last Name</label>
          <input
            type="text"
            name="lastName"
            className="form-control"
            value={formData.lastName}
            onChange={changeHandler}
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Profile Picture (URL)</label>
        <input
          type="text"
          name="profilePicture"
          className="form-control"
          value={formData.profilePicture}
          onChange={changeHandler}
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Education</label>
          <input
            type="text"
            name="education"
            className="form-control"
            value={formData.education}
            onChange={changeHandler}
            required
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Age</label>
          <input
            type="number"
            name="age"
            className="form-control"
            value={formData.age}
            onChange={changeHandler}
            required
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Occupation</label>
        <input
          type="text"
          name="occupation"
          className="form-control"
          value={formData.occupation}
          onChange={changeHandler}
          required
        />
      </div>

      <p className="fw-bold border-bottom">Address</p>
      <div className="row">
        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="address.street"
            placeholder="Street"
            className="form-control"
            value={formData.address.street}
            onChange={changeHandler}
            required
          />
        </div>
        
        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="address.city"
            placeholder="City"
            className="form-control"
            value={formData.address.city}
            onChange={changeHandler}
            required
          />
        </div>
      </div>
      
      <div className="row">
        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="address.state"
            placeholder="State"
            className="form-control"
            value={formData.address.state}
            onChange={changeHandler}
            required
          />
        </div>
        
        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="address.country"
            placeholder="Country"
            className="form-control"
            value={formData.address.country}
            onChange={changeHandler}
            required
          />
        </div>
      </div>

      <p className="fw-bold border-bottom">Family Details</p>
      <div className="row">
        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="fathersName"
            placeholder="Father's Name"
            className="form-control"
            value={formData.fathersName}
            onChange={changeHandler}
          />
        </div>

        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="mothersName"
            placeholder="Mother's Name"
            className="form-control"
            value={formData.mothersName}
            onChange={changeHandler}
          />
        </div>

        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="grandFathersName"
            placeholder="Grandfather's Name"
            className="form-control"
            value={formData.grandFathersName}
            onChange={changeHandler}
          />
        </div>

        <div className="col-md-6 mb-3">
          <input
            type="text"
            name="grandMothersName"
            placeholder="Grandmother's Name"
            className="form-control"
            value={formData.grandMothersName}
            onChange={changeHandler}
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Marital Status</label>
          <select
            name="martialStatus"
            className="form-select"
            value={formData.martialStatus}
            onChange={changeHandler}
            required
          >
            <option value="">Select</option>
            <option value="Single">Single</option>
            <option value="Married">Married</option>
            <option value="Divorced">Divorced</option>
            <option value="Engaged">Engaged</option>
            <option value="Unmarried">Unmarried</option>
          </select>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Company</label>
          <input
            type="text"
            name="company"
            className="form-control"
            value={formData.company}
            onChange={changeHandler}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Experience (years)</label>
        <input
          type="number"
          name="experience"
          className="form-control"
          value={formData.experience}
          onChange={changeHandler}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Skills (comma separated)</label>
        <input
          type="text"
          name="skills"
          className="form-control"
          placeholder="React, Node, SQL"
          onChange={changeHandler}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Hobbies</label>
        <input
          type="text"
          name="hobbies"
          className="form-control"
          value={formData.hobbies}
          onChange={changeHandler}
        />
      </div>

      {/* Active Status Checkbox */}
      <div className="mb-3 form-check">
        <input
          type="checkbox"
          className="form-check-input"
          id="isActive"
          name="isActive"
          checked={formData.isActive}
          onChange={changeHandler}
        />
        <label className="form-check-label" htmlFor="isActive">
          Active User
        </label>
        <div className="form-text">
          Active users will be visible and selectable in the system.
        </div>
      </div>

      <div className="text-end">
        <button type="submit" className="btn btn-success me-2">
          Save User
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default UserForm;