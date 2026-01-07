import { Hobbies } from "./Hobbies";

export const CompanyDetails = ({ companydetails }) => {
  const { company, experience } = companydetails;
  return (
    <>
      <div className="company-details">
        <p className="card-title h5 border-bottom pb-1">Work Experience</p>
        <ul>
          <li>
            <b>Company:</b> {company}
          </li>
          <li>
            <b>Experience:</b> {experience}
          </li>
        </ul>
      </div>
      <Hobbies hobbiesdetails={companydetails} />
    </>
  );
};
