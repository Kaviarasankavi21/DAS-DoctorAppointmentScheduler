import api from './api';

export const getDoctors = async (params = {}) => {
  const { data } = await api.get('Doctor', { params });
  return data;
};

export const getDoctor = async (id) => {
  const { data } = await api.get(`Doctor/${id}`);
  return data;
};

export const getDoctorAvailabilityByDoctor = async (doctorId) => {
  const { data } = await api.get(`DoctorAvailability/by-doctor/${doctorId}`);
  return Array.isArray(data) ? data : (data?.items || []);
};

export const createDoctor = async (payload) => {
  console.log('➕ Creating new doctor');
  console.log('📤 Payload:', payload);

  if (!payload || typeof payload !== 'object') {
    throw new Error('Valid payload is required for doctor creation');
  }

  // Validate required fields
  if (!payload.firstname?.trim()) {
    throw new Error('First name is required');
  }
  if (!payload.lastname?.trim()) {
    throw new Error('Last name is required');
  }
  if (!payload.specialization?.trim()) {
    throw new Error('Specialization is required');
  }

  try {
    const response = await api.post('Doctor', payload);
    console.log('✅ Doctor created successfully:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Doctor creation failed:', error);

    if (error.response?.status === 400) {
      const errorMessage = error.response?.data?.message || error.response?.data || error.message;
      if (errorMessage.includes('duplicate') || errorMessage.includes('already exists')) {
        throw new Error('A doctor with this information already exists');
      } else if (errorMessage.includes('validation') || errorMessage.includes('required')) {
        throw new Error(`Validation error: ${errorMessage}`);
      } else {
        throw new Error(`Bad request: ${errorMessage}`);
      }
    } else if (error.response?.status === 409) {
      throw new Error('Doctor already exists with this information');
    } else {
      throw new Error(`Failed to create doctor: ${error.message}`);
    }
  }
};

export const updateDoctor = async (id, payload) => {
  console.log(`🔄 Updating doctor with ID: ${id}`);
  console.log('📤 Payload:', payload);

  if (!id) {
    throw new Error('Doctor ID is required for update operation');
  }

  if (!payload || typeof payload !== 'object') {
    throw new Error('Valid payload is required for update operation');
  }

  // Try different endpoint patterns and payload structures
  const updatePatterns = [
    // Pattern 1: Standard PUT with ID in URL
    {
      url: `Doctor/${id}`,
      payload: payload,
      method: 'PUT'
    },
    // Pattern 2: PUT with ID included in payload
    {
      url: `Doctor/${id}`,
      payload: { ...payload, id: id, doctorId: id, doctorid: id },
      method: 'PUT'
    },
    // Pattern 3: PATCH method (partial update)
    {
      url: `Doctor/${id}`,
      payload: payload,
      method: 'PATCH'
    },
    // Pattern 4: Different URL structure
    {
      url: `Doctor/update/${id}`,
      payload: payload,
      method: 'PUT'
    },
    // Pattern 5: Try with different ID formats
    {
      url: `Doctor/${id}`,
      payload: { ...payload, doctorId: parseInt(id), id: parseInt(id) },
      method: 'PUT'
    }
  ];

  let lastError;

  for (let i = 0; i < updatePatterns.length; i++) {
    const pattern = updatePatterns[i];

    try {
      console.log(`🧪 Trying update pattern ${i + 1}: ${pattern.method} ${pattern.url}`);

      let response;
      if (pattern.method === 'PUT') {
        response = await api.put(pattern.url, pattern.payload);
      } else if (pattern.method === 'PATCH') {
        response = await api.patch(pattern.url, pattern.payload);
      }

      console.log(`✅ Doctor update successful with pattern ${i + 1}:`, response.data);
      return response.data;

    } catch (error) {
      console.log(`❌ Pattern ${i + 1} failed:`, error.response?.status, error.response?.data || error.message);
      lastError = error;

      // If it's not an ID mismatch error, don't try other patterns
      if (error.response?.data !== 'ID mismatch' && error.response?.status !== 400) {
        break;
      }
    }
  }

  // If all patterns failed, provide detailed error information
  console.error('❌ All doctor update patterns failed. Last error:', lastError);

  if (lastError.response?.data === 'ID mismatch') {
    throw new Error(`ID mismatch: The provided doctor ID (${id}) does not match the expected format. Please try refreshing the page and selecting the doctor again.`);
  } else if (lastError.response?.status === 400) {
    throw new Error(`Bad request: ${lastError.response?.data || 'Invalid data provided'}`);
  } else if (lastError.response?.status === 404) {
    throw new Error(`Doctor not found: The doctor with ID ${id} could not be found`);
  } else {
    throw new Error(`Failed to update doctor: ${lastError.message}`);
  }
};

export const deleteDoctor = async (id) => {
  const { data } = await api.delete(`Doctor/${id}`);
  return data;
};
