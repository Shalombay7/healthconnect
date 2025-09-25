import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      const res = await axios.get(`http://localhost:5000/api/doctors/${id}`);
      setDoctor(res.data);
    };
    fetchDoctor();
  }, [id]);

  const handleFollow = async () => {
    await axios.post(`http://localhost:5000/api/doctors/${id}/follow`, { userId: 'user_id' });
  };

  const handleRate = async (rating, comment) => {
    await axios.post(`http://localhost:5000/api/doctors/${id}/rate`, { userId: 'user_id', rating, comment });
  };

  if (!doctor) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">{doctor.name}</h1>
      <p>{doctor.specialization} | {doctor.location}</p>
      <p>Rating: {doctor.rating} ⭐ ({doctor.reviews.length} reviews)</p>
      <button onClick={handleFollow} className="bg-blue-500 text-white px-4 py-2 rounded">Follow</button>
      <Link to={`/chat/${doctor._id}`} className="bg-green-500 text-white px-4 py-2 rounded ml-2">Chat</Link>
    </div>
  );
}

export default DoctorProfile;