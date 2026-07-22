import { useState } from 'react';
import { supabase } from '../client';

const ROLES = ['Product Designer', 'UX Researcher', 'Design Systems Engineer', 'PM'];
const SENIORITIES = ['Junior', 'Mid', 'Senior', 'Lead'];
const TOOLS = ['Figma', 'Sketch', 'Framer', 'Penpot'];

function CreateCrewmate() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [seniority, setSeniority] = useState('');
  const [tool, setTool] = useState('');

  const createCrewmate = async () => {
    const { error } = await supabase
      .from('crewmates')
      .insert({ name: name, role: role, seniority: seniority, tool: tool });

    if (error) {
      console.log(error);
      return;
    }

    window.location = '/gallery';
  };

  return (
    <div className="page">
      <h2>Create a Crewmate</h2>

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
      <button onClick={createCrewmate}>Create Crewmate</button>
    </div>
  );
}

export default CreateCrewmate;

