import { useState, useEffect } from 'react';
import axios from 'axios';
import DoctorCard from '../components/DoctorCard';

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState({ specialization: '', location: '', keyword: '' });

  useEffect(() => {
    const fetchDoctors = async () => {
      const res = await axios.get('http://localhost:5000/api/doctors/search', { params: search });
      setDoctors(res.data);
    };
    fetchDoctors();
  }, [search]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Find Herbal Doctors</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor._id} doctor={doctor} />
        ))}
      </div>
    </div>
  );
}

export default Home;