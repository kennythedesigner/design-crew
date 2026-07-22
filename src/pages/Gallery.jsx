import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';

const ROLE_CLASS = {
  'Product Designer': 'pd',
  'UX Researcher': 'uxr',
  'Design Systems Engineer': 'dse',
  'PM': 'pm',
};

function Gallery() {
  const [crewmates, setCrewmates] = useState([]);

  useEffect(() => {
    const fetchCrewmates = async () => {
      const { data, error } = await supabase
        .from('crewmates')
        .select()
        .order('created_at', { ascending: false });

      if (error) {
        console.log(error);
        return;
      }

      setCrewmates(data);
    };

    fetchCrewmates();
  }, []);

  return (
    <div className="page">
      <h2>Your Crew</h2>

      {crewmates.length === 0 ? (
        <p>No crewmates yet. Go create one!</p>
      ) : (
        crewmates.map((crewmate) => (
          <div key={crewmate.id} className={`card ${ROLE_CLASS[crewmate.role]}`}>
            <h3>{crewmate.name}</h3>
            <p>{crewmate.role} · {crewmate.seniority}</p>
            <Link to={`/crewmate/${crewmate.id}`}>View</Link>
            <Link to={`/edit/${crewmate.id}`}>Edit</Link>
          </div>
        ))
      )}
    </div>
  );
}

export default Gallery;