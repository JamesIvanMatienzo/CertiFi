// Mock backend service for frontend-only development
const mockDelay = () => new Promise(resolve => setTimeout(resolve, 500));

// Document Service
export const documentService = {
  uploadDocument: async (request) => {
    await mockDelay();
    return { id: "mock-doc-1", status: "success" };
  },

  getDocument: async (id) => {
    await mockDelay();
    return {
      id,
      title: "Mock Document",
      content: "This is a mock document",
      status: "verified",
      createdAt: new Date().toISOString()
    };
  },

  getDocuments: async (filters) => {
    await mockDelay();
    return [{
      id: "mock-doc-1",
      title: "Mock Document 1",
      status: "verified",
      createdAt: new Date().toISOString()
    }];
  },

  verifyDocument: async (id) => {
    await mockDelay();
    return { status: "verified", timestamp: new Date().toISOString() };
  },

  deleteDocument: async (id) => {
    await mockDelay();
    return { status: "success" };
  }
};

// User Service
export const userService = {
  registerUser: async (request) => {
    await mockDelay();
    return { id: "mock-user-1", status: "success" };
  },

  getUser: async (id) => {
    await mockDelay();
    return {
      id,
      name: "Mock User",
      email: "mock@example.com",
      role: "user"
    };
  },

  updateUser: async (id, request) => {
    await mockDelay();
    return { status: "success" };
  },

  deleteUser: async (id) => {
    await mockDelay();
    return { status: "success" };
  }
};

// Institution Service
export const institutionService = {
  createInstitution: async (request) => {
    await mockDelay();
    return { id: "mock-inst-1", status: "success" };
  },

  getInstitution: async (id) => {
    await mockDelay();
    return {
      id,
      name: "Mock Institution",
      type: "university",
      status: "active"
    };
  },

  updateInstitution: async (id, request) => {
    await mockDelay();
    return { status: "success" };
  },

  deleteInstitution: async (id) => {
    await mockDelay();
    return { status: "success" };
  }
}; 