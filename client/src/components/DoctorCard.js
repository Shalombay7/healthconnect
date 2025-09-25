import { Link } from 'react-router-dom';

function DoctorCard({ doctor }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-bold">{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p>{doctor.location}</p>
      <p>Rating: {doctor.rating} ⭐</p>
      <Link to={`/doctor/${doctor._id}`} className="text-blue-500">View Profile</Link>
    </div>
  );
}

export default DoctorCard;