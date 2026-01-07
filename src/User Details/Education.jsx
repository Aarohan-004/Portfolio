const Education = ({ education }) => {
  return (
    <div className="education-section mb-3">
      <h5 className="card-title h5 border-bottom pb-1">Education</h5>
      <ul>
        {education.map((edu, index) => (
          <li key={index}>
            <b>{edu.level}:</b> {edu.institution}{" "}
            {edu.stream ? `- ${edu.stream}` : ""}{" "}
            {edu.degree ? `- ${edu.degree}` : ""}{" "}
            {edu.grade ? `- Grade: ${edu.grade}` : ""}
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Education;
