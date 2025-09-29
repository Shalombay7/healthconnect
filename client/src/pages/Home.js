import { useState, useEffect } from 'react';
import axios from 'axios';
import DoctorCard from '../components/DoctorCard';

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState({ specialization: '', location: '', keyword: '' });

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/doctors/search`, { params: search });
        setDoctors(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDoctors();
  }, [search]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Find Herbal Doctors</h1>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Specialization"
          onChange={(e) => setSearch({ ...search, specialization: e.target.value })}
          className="border p-2 mr-2"
        />
        <input
          type="text"
          placeholder="Location"
          onChange={(e) => setSearch({ ...search, location: e.target.value })}
          className="border p-2 mr-2"
        />
        <input
          type="text"
          placeholder="Keyword"
          onChange={(e) => setSearch({ ...search, keyword: e.target.value })}
          className="border p-2"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor._id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}

export default Home;