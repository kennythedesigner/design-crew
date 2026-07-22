import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../client';

const ROLES = ['Product Designer', 'UX Researcher', 'Design Systems Engineer', 'PM'];
const SENIORITIES = ['Junior', 'Mid', 'Senior', 'Lead'];
const TOOLS = ['Figma', 'Sketch', 'Framer', 'Penpot'];

function EditCrewmate() {
  const { id } = useParams();
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [seniority, setSeniority] = useState('');
  const [tool, setTool] = useState('');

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

      setName(data.name);
      setRole(data.role);
      setSeniority(data.seniority);
      setTool(data.tool);
    };

    fetchCrewmate();
  }, [id]);

  const updateCrewmate = async () => {
    const { error } = await supabase
      .from('crewmates')
      .update({ name: name, role: role, seniority: seniority, tool: tool })
      .eq('id', id);

    if (error) {
      console.log(error);
      return;
    }

    window.location = '/gallery';
  };

  const deleteCrewmate = async () => {
    const { error } = await supabase
      .from('crewmates')
      .delete()
      .eq('id', id);

    if (error) {
      console.log(error);
      return;
    }

    window.location = '/gallery';
  };

  return (
    <div className="page">
      <h2>Edit Crewmate</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h3>Role</h3>
      {ROLES.map((option) => (
        <button
          key={option}
          className={role === option ? 'selected' : ''}
          onClick={() => setRole(option)}
        >
          {option}
        </button>
      ))}

      <h3>Seniority</h3>
      {SENIORITIES.map((option) => (
        <button
          key={option}
          className={seniority === option ? 'selected' : ''}
          onClick={() => setSeniority(option)}
        >
          {option}
        </button>
      ))}

      <h3>Tool</h3>
      {TOOLS.map((option) => (
        <button
          key={option}
          className={tool === option ? 'selected' : ''}
          onClick={() => setTool(option)}
        >
          {option}
        </button>
      ))}

      <br />
      <button onClick={updateCrewmate}>Update Crewmate</button>
      <button onClick={deleteCrewmate}>Delete Crewmate</button>
    </div>
  );
}

export default EditCrewmate;