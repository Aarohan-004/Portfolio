export const Hobbies = ({ hobbiesdetails }) => {
  const { hobbies } = hobbiesdetails;
  return (
    <div className="hobbies">
      <p className="card-title h5 border-bottom pb-1">Hobbies</p>
      <ul>
        <li>
          <b>Hobbies:</b> {hobbies.join(", ")}
        </li>
      </ul>
    </div>
  );
};
