import { CompanyDetails } from "./CompanyDetails";
export const FamilyDetails = ({ familydetails }) => {
  const {
    fathersName,
    mothersName,
    grandFathersName,
    grandMothersName,
    martialStatus,
  } = familydetails;
  return (
    <>
      <div className="family-details">
        <p className="card-title h5 border-bottom pb-1">Family Details</p>
        <ul>
          <li>
            <b>Father's Name:</b> {fathersName}
          </li>
          <li>
            <b>Mother's Name:</b> {mothersName}
          </li>
          <li>
            <b>Grand Father's Name:</b> {grandFathersName}
          </li>
          <li>
            <b>Grand Mother's Name:</b> {grandMothersName}
          </li>
          <li>
            <b>Marital Status:</b> {martialStatus}
          </li>
        </ul>
      </div>
      <CompanyDetails companydetails={familydetails} />
    </>
  );
};
