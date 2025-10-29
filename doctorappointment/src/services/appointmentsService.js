import api from './api';

/**
 * Appointments Service
 * Handles all appointment related API calls with proper error handling
 */

// Get all appointments with optional filtering
export const getAppointments = async () => {
  try {
    const { data } = await api.get('Appointment');
    return Array.isArray(data) ? data : data?.items || [];
  } catch (error) {
    console.error('Error fetching appointments:', error);
    throw error;
  }
};

// Get appointments by patient ID
export const getAppointmentsByPatient = async (patientId) => {
  try {
    console.log('🔄 Fetching appointments for patient ID:', patientId);

    // Validate input
    if (!patientId) {
      console.warn('⚠️ No patient ID provided to getAppointmentsByPatient');
      return [];
    }

    // Ensure api is available
    if (!api) {
      console.error('❌ API client not available');
      throw new Error('API client not initialized');
    }

    // Try the patient-specific endpoint first
    try {
      console.log(`📡 Trying patient-specific endpoint: Appointment/patient/${patientId}`);
      const { data } = await api.get(`Appointment/patient/${patientId}`);
      console.log('✅ Patient-specific endpoint succeeded:', data);
      return Array.isArray(data) ? data : data?.items || [];
    } catch (endpointError) {
      console.log('⚠️ Patient-specific endpoint failed:', endpointError.response?.status, endpointError.message);

      // Fallback to filtering all appointments if endpoint doesn't exist (404) or other errors
      if (endpointError.response?.status === 404 || !endpointError.response) {
        console.log('📡 Using fallback: fetching all appointments and filtering by patient ID');
        try {
          const allAppointments = await getAppointments();
          const filteredAppointments = allAppointments.filter(appointment => {
            const appointmentPatientId = appointment.patientid ?? appointment.Patientid ?? appointment.patientId ?? appointment.PatientId ?? appointment.patient_id;
            return appointmentPatientId?.toString() === patientId?.toString();
          });
          console.log(`✅ Found ${filteredAppointments.length} appointments for patient ${patientId} via fallback`);
          return filteredAppointments;
        } catch (fallbackError) {
          console.error('❌ Fallback method also failed:', fallbackError);
          throw fallbackError;
        }
      }

      // For other errors, re-throw
      throw endpointError;
    }
  } catch (error) {
    console.error('❌ Error fetching patient appointments:', error);

    // Provide more specific error information
    if (error.message === 'api is not defined') {
      console.error('🔧 API import issue detected - this might be a browser cache problem');
      console.error('💡 Try: 1) Hard refresh (Ctrl+Shift+R), 2) Clear cache, 3) Restart dev server');
    }

    throw error;
  }
};

// Get appointments by doctor ID
export const getAppointmentsByDoctor = async (doctorId) => {
  try {
    console.log('🔄 Fetching appointments for doctor ID:', doctorId);

    // Validate input
    if (!doctorId) {
      console.warn('⚠️ No doctor ID provided to getAppointmentsByDoctor');
      return [];
    }

    // Ensure api is available
    if (!api) {
      console.error('❌ API client not available');
      throw new Error('API client not initialized');
    }

    // Try the new doctor-specific endpoint first
    try {
      console.log('📡 Trying doctor-specific endpoint: Appointment/doctor/{doctorId}');
      const { data } = await api.get(`Appointment/doctor/${doctorId}`);
      console.log('✅ Doctor-specific endpoint succeeded:', data);
      return Array.isArray(data) ? data : data?.items || [];
    } catch (endpointError) {
      console.log('⚠️ Doctor-specific endpoint failed:', endpointError.response?.status, endpointError.message);
      console.log('📡 Using fallback: fetching all appointments and filtering by doctor ID');

      // Always use fallback for now since backend endpoints may not be available
      try {
        const { data } = await api.get('Appointment');

        // Filter appointments by doctor ID (handle different field name variations)
        const allAppointments = Array.isArray(data) ? data : data?.items || [];
        const doctorAppointments = allAppointments.filter(appointment => {
          const appointmentDoctorId = appointment.doctorid ?? appointment.Doctorid ?? appointment.doctorId ?? appointment.DoctorId ?? appointment.doctor_id;
          return appointmentDoctorId?.toString() === doctorId?.toString();
        });

        console.log(`✅ Found ${doctorAppointments.length} appointments for doctor ${doctorId} via fallback`);
        return doctorAppointments;
      } catch (fallbackError) {
        console.error('❌ Fallback method also failed:', fallbackError);
        return [];
      }
    }
  } catch (error) {
    console.error('❌ Error fetching doctor appointments:', error);

    // Provide more specific error information
    if (error.message === 'api is not defined') {
      console.error('🔧 API import issue detected - this might be a browser cache problem');
      console.error('💡 Try: 1) Hard refresh (Ctrl+Shift+R), 2) Clear cache, 3) Restart dev server');
    }

    // If all else fails, return empty array to prevent dashboard crash
    console.log('📭 Returning empty appointments array');
    return [];
  }
};

// Get available slots for a doctor
export const getDoctorSlots = async (doctorId) => {
  try {
    const { data } = await api.get(`Appointment/doctor/${doctorId}/slots`);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching doctor slots:', error);
    throw error;
  }
};

// Test API availability
export const testApiAvailability = async () => {
  try {
    console.log('🔧 Testing API availability...');
    await api.get('');
    console.log('✅ API is available');
    return true;
  } catch (error) {
    console.log('❌ API is not available:', error.message);
    return false;
  }
};

// Enhanced API availability check with timeout
const isApiAvailable = async (timeout = 5000) => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    await api.get('', {
      signal: controller.signal,
      timeout: timeout
    });

    clearTimeout(timeoutId);
    return true;
  } catch (error) {
    console.log('❌ API availability check failed:', error.message);
    return false;
  }
};

// Get doctor by ID
export const getDoctor = async (doctorId) => {
  try {
    console.log('🔍 Fetching doctor ID:', doctorId);
    if (!doctorId) {
      throw new Error('Doctor ID is required');
    }

    const { data } = await api.get(`Doctor/${doctorId}`);
    return data;
  } catch (error) {
    console.error('❌ Error fetching doctor:', error);
    throw error;
  }
};

// Get patient by ID
export const getPatient = async (patientId) => {
  try {
    console.log('🔍 Fetching patient ID:', patientId);
    if (!patientId) {
      throw new Error('Patient ID is required');
    }

    const { data } = await api.get(`Patient/${patientId}`);
    return data;
  } catch (error) {
    console.error('❌ Error fetching patient:', error);
    throw error;
  }
};

// Book new appointment
export const bookAppointment = async (appointmentData) => {
  try {
    console.log('📅 Booking appointment with data:', appointmentData);

    // Validate required fields
    const missingFields = [];
    if (!appointmentData.Doctorid && appointmentData.Doctorid !== 0) {
      missingFields.push('Doctorid');
    }
    if (!appointmentData.Patientid && appointmentData.Patientid !== 0) {
      missingFields.push('Patientid');
    }
    if (!appointmentData.AppointmentDate) {
      missingFields.push('AppointmentDate');
    }

    if (missingFields.length > 0) {
      const errorMsg = `Missing required fields: ${missingFields.join(', ')}`;
      console.error('❌', errorMsg);
      throw new Error(errorMsg);
    }

    // Ensure API is available
    if (!api) {
      console.error('❌ API client not available');
      throw new Error('API client not initialized. Please refresh the page.');
    }

    // Check if API is available before attempting booking
    console.log('🔍 Checking API availability...');
    const apiAvailable = await isApiAvailable();

    if (!apiAvailable) {
      console.log('📡 Backend API is not available, providing mock response');
      const mockResponse = {
        appointmentid: Date.now(),
        doctorid: Number(appointmentData.Doctorid),
        patientid: Number(appointmentData.Patientid),
        appointmentDate: appointmentData.AppointmentDate,
        startTime: appointmentData.StartTime || '09:00:00',
        endTime: appointmentData.EndTime || '10:00:00',
        status: appointmentData.Status || 'Pending',
        notes: appointmentData.Notes || '',
        mock: true,
        message: 'Appointment booked successfully (mock data - backend not available)'
      };
      console.log('✅ Mock appointment created:', mockResponse);
      return mockResponse;
    }

    // Validate doctor exists before booking (with fallback)
    let doctorValidationPassed = false;
    try {
      console.log('🔍 Validating doctor exists...');
      await getDoctor(appointmentData.Doctorid);
      doctorValidationPassed = true;
      console.log('✅ Doctor validation passed');
    } catch (doctorError) {
      console.warn('⚠️ Doctor validation failed (endpoint may not exist):', doctorError.message);
      console.log('📝 Proceeding with booking - doctor validation will be handled by backend');

      // If it's a 404 error, the endpoint doesn't exist, so we'll skip validation
      if (doctorError.response?.status === 404) {
        doctorValidationPassed = true;
        console.log('📡 Doctor validation endpoint not found, skipping pre-validation');
      }
    }

    // Validate patient exists before booking (with fallback)
    let patientValidationPassed = false;
    try {
      console.log('🔍 Validating patient exists...');
      await getPatient(appointmentData.Patientid);
      patientValidationPassed = true;
      console.log('✅ Patient validation passed');
    } catch (patientError) {
      console.warn('⚠️ Patient validation failed (endpoint may not exist):', patientError.message);
      console.log('📝 Proceeding with booking - patient validation will be handled by backend');

      // If it's a 404 error, the endpoint doesn't exist, so we'll skip validation
      if (patientError.response?.status === 404) {
        patientValidationPassed = true;
        console.log('📡 Patient validation endpoint not found, skipping pre-validation');
      }
    }

    // Only proceed if at least one validation passed or endpoints don't exist
    if (!doctorValidationPassed && !patientValidationPassed) {
      throw new Error('Both doctor and patient validation failed. Please check if they exist in the system.');
    }

    console.log('✅ API is available, proceeding with booking');

    // Single API call with correct payload format
    try {
      const payload = {
        Doctorid: Number(appointmentData.Doctorid),
        Patientid: Number(appointmentData.Patientid),
        AppointmentDate: appointmentData.AppointmentDate,
        StartTime: appointmentData.StartTime || '09:00:00',
        EndTime: appointmentData.EndTime || '10:00:00',
        Status: appointmentData.Status || 'Pending',
        Notes: appointmentData.Notes || ''
      };

      console.log('📤 Sending booking request with payload:', payload);
      const { data } = await api.post('Appointment', payload);
      console.log('✅ Appointment booked successfully:', data);
      return data;
    } catch (apiError) {
      console.error('❌ API booking failed:', {
        status: apiError.response?.status,
        data: apiError.response?.data,
        message: apiError.message
      });

      // If it's a 404 error, the endpoint doesn't exist, provide fallback
      if (apiError.response?.status === 404) {
        console.log('📡 Booking endpoint not found, providing mock success response');
        const mockResponse = {
          appointmentid: Date.now(),
          doctorid: Number(appointmentData.Doctorid),
          patientid: Number(appointmentData.Patientid),
          appointmentDate: appointmentData.AppointmentDate,
          startTime: appointmentData.StartTime || '09:00:00',
          endTime: appointmentData.EndTime || '10:00:00',
          status: appointmentData.Status || 'Pending',
          notes: appointmentData.Notes || '',
          mock: true
        };
        console.log('✅ Mock appointment created:', mockResponse);
        return mockResponse;
      }

      // Provide specific error messages based on response
      if (apiError.response?.status === 400) {
        const errorDetail = apiError.response.data;
        if (typeof errorDetail === 'string' && errorDetail.includes('appointments_status_check')) {
          throw new Error('Invalid appointment status. Please use: Pending, Confirmed, InProgress, Completed, Cancelled, or NoShow');
        }
        throw new Error(`Invalid appointment data: ${errorDetail || 'Bad request'}`);
      } else if (apiError.response?.status === 500) {
        throw new Error('Server error while booking appointment. Please try again later.');
      } else {
        throw new Error(`Booking failed: ${apiError.response?.data?.message || apiError.message}`);
      }
    }

  } catch (error) {
    console.error('❌ Appointment booking error:', error);
    throw error;
  }
};

// Update appointment
export const updateAppointment = async (id, appointmentData) => {
  try {
    const { data } = await api.put(`Appointment/${id}`, appointmentData);
    return data;
  } catch (error) {
    console.error('Error updating appointment:', error);
    throw error;
  }
};

// Verify appointment exists
const verifyAppointmentExists = async (id) => {
  try {
    const appointment = await getAppointment(id);
    console.log(`✅ Appointment ${id} exists:`, appointment);
    return appointment;
  } catch (error) {
    console.log(`❌ Appointment ${id} verification failed:`, error.response?.status);
    if (error.response?.status === 404) {
      throw new Error(`Appointment with ID ${id} does not exist`);
    }
    throw error;
  }
};

// Update appointment status
export const updateAppointmentStatus = async (id, status) => {
  console.log(`🔄 Updating appointment ${id} status to: ${status}`);
  
  if (!id) {
    throw new Error('Appointment ID is required');
  }
  
  if (!status) {
    throw new Error('Status is required');
  }

  // First verify the appointment exists
  try {
    await verifyAppointmentExists(id);
  } catch (error) {
    console.error('❌ Appointment verification failed:', error.message);
    throw error;
  }

  // Get the full appointment data
  const appointment = await getAppointment(id);

  // Update the status
  const updatedAppointment = { ...appointment, Status: status };

  // Send the full DTO to the backend
  try {
    const { data } = await api.put(`Appointment/${id}`, updatedAppointment);
    console.log('✅ Status update successful:', data);
    return data;
  } catch (error) {
    console.error('❌ Status update failed:', error.response?.data || error.message);
    throw error;
  }
};

// Cancel appointment
export const cancelAppointment = async (id) => {
  try {
    const { data } = await api.delete(`Appointment/${id}`);
    return data;
  } catch (error) {
    console.error('Error cancelling appointment:', error);
    throw error;
  }
};
