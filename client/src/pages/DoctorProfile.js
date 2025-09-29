import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/doctors/${id}`);
        setDoctor(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleFollow = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/doctors/${id}/follow`, { userId: 'test_user' });
      alert('Followed successfully');
    } catch (err) {
      console.error(err);
    }
  };

  const handleRate = async (rating, comment) => {
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/doctors/${id}/rate`, { userId: 'test_user', rating, comment });
      alert('Rated successfully');
    } catch (err) {
      console.error(err);
    }
  };

  if (!doctor) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">{doctor.name}</h1>
      <p>{doctor.specialization} | {doctor.location}</p>
      <p>Rating: {doctor.rating} ⭐ ({doctor.reviews.length} reviews)</p>
      <button onClick={handleFollow} className="bg-blue-500 text-white px-4 py-2 rounded">Follow</button>
      <Link to={`/chat/${doctor._id}`} className="bg-green-500 text-white px-4 py-2 rounded ml-2">Chat</Link>
      <div className="mt-4">
        <h2 className="text-xl font-bold">Rate Doctor</h2>
        <input type="number" min="1" max="5" id="rating" className="border p-2 mr-2" />
        <input type="text" id="comment" placeholder="Comment" className="border p-2 mr-2" />
        <button onClick={() => handleRate(document.getElementById('rating').value, document.getElementById('comment').value)} className="bg-blue-500 text-white px-4 py-2 rounded">Submit Rating</button>
      </div>
    </div>
  );
}

export default DoctorProfile;