import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../client';

function CrewmateDetail() {
  const { id } = useParams();
  const [crewmate, setCrewmate] = useState(null);

  useEffect(() => {
    const fetchCrewmate = async () => {
      const { data, error } = await supabase
        .from('crewmates')
        .select()
        .eq('id', id)
        .single();

      if (error) {
        console.log(error);
        return;
      }

      setCrewmate(data);
    };

    fetchCrewmate();
  }, [id]);

  if (!crewmate) {
    return <p>Loading...</p>;
  }

  return (
    <div className="page">
      <h2>{crewmate.name}</h2>
      <p>Role: {crewmate.role}</p>
      <p>Seniority: {crewmate.seniority}</p>
      <p>Tool of choice: {crewmate.tool}</p>
      <p>Joined the crew: {new Date(crewmate.created_at).toLocaleDateString()}</p>
      <Link to={`/edit/${crewmate.id}`}>Edit this crewmate</Link>
    </div>
  );
}

export default CrewmateDetail;