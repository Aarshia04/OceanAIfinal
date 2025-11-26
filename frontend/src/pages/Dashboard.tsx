import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import projectService from '../services/projectService';

interface Project {
  id: number;
  name: string;
}

function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [docType, setDocType] = useState('docx');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const loadProjects = async () => {
    try {
      const data = await projectService.list();
      setProjects(data);
      setError(null);
    } catch (err: any) {
      console.error(err);
      if (err?.response?.status === 401) {
        navigate('/login');
      } else {
        setError('Could not load projects.');
      }
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const created = await projectService.create({
        name,
        description,
        docType,
      });
      setProjects((prev) => [...prev, created]);
      setName('');
      setDescription('');
      setDocType('docx');
      setError(null);
    } catch (err: any) {
      console.error(err);
      if (err?.response?.status === 401) {
        navigate('/login');
      } else {
        setError('Could not create project.');
      }
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Projects</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {projects.length === 0 ? (
          <p>No projects yet. Create your first one below.</p>
        ) : (
          <ul>
            {projects.map((project) => (
              <li key={project.id}>
                <Link to={`/projects/${project.id}`}>{project.name}</Link>
              </li>
            ))}
          </ul>
        )}
        <hr style={{ margin: '1.5rem 0' }} />
        <h3>Create new project</h3>
        <form onSubmit={handleCreate}>
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label>Description (optional)</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <label>Document type</label>
          <select
            value={docType}
            onChange={(e) => setDocType(e.target.value)}
          >
            <option value="docx">DOCX</option>
            <option value="pptx">PPTX</option>
          </select>
          <button className="button" type="submit" style={{ marginTop: '1rem' }}>
            Create project
          </button>
        </form>
      </div>
    </div>
  );
}

export default Dashboard;
