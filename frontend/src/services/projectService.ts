import api from './api';

export interface ProjectPayload {
  name: string;
  description?: string;
  docType: string;
}

const projectService = {
  async list() {
    const response = await api.get('/projects');
    return response.data;
  },
  async get(id: number) {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },
  async create(payload: ProjectPayload) {
    const response = await api.post('/projects', {
      name: payload.name,
      description: payload.description,
      document_type: payload.docType,
    });
    return response.data;
  },
};

export default projectService;
