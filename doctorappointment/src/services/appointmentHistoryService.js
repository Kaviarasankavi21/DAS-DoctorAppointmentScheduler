import api from './api';

/**
 * AppointmentHistory Service
 * Handles all appointment history related API calls
 */

// Get all appointment histories
export const getAppointmentHistories = async (params = {}) => {
  const { data } = await api.get('AppointmentHistory', { params });
  return data;
};

// Create new appointment history
export const createAppointmentHistory = async (historyData) => {
  const { data } = await api.post('AppointmentHistory', historyData);
  return data;
};

// Get appointment history by ID
export const getAppointmentHistory = async (id) => {
  const { data } = await api.get(`AppointmentHistory/${id}`);
  return data;
};

// Update appointment history
export const updateAppointmentHistory = async (id, historyData) => {
  const { data } = await api.put(`AppointmentHistory/${id}`, historyData);
  return data;
};

// Delete appointment history
export const deleteAppointmentHistory = async (id) => {
  const { data } = await api.delete(`AppointmentHistory/${id}`);
  return data;
};

// Get appointment history by patient ID
export const getAppointmentHistoryByPatient = async (patientId) => {
  const { data } = await api.get(`AppointmentHistory/patient/${patientId}`);
  return data;
};

// Get appointment history by doctor ID
export const getAppointmentHistoryByDoctor = async (doctorId) => {
  try {
    console.log('🔄 Fetching history for doctor ID:', doctorId);

    // Validate input and API availability
    if (!doctorId) {
      console.warn('⚠️ No doctor ID provided to getAppointmentHistoryByDoctor');
      return [];
    }

    if (!api) {
      console.error('❌ API client not available in appointmentHistoryService');
      throw new Error('API client not initialized');
    }

    // Try the new doctor-specific endpoint first
    try {
      console.log('📡 Trying doctor-specific endpoint: AppointmentHistory/doctor/{doctorId}');
      const { data } = await api.get(`AppointmentHistory/doctor/${doctorId}`);
      console.log('✅ Doctor-specific history endpoint succeeded:', data);
      return data;
    } catch (endpointError) {
      console.log('⚠️ Doctor-specific history endpoint failed:', endpointError.response?.status, endpointError.message);
      console.log('📡 Using fallback: fetching all history and filtering by doctor ID');

      // Always use fallback for now since backend endpoints may not be available
      try {
        // Get all history and filter
        const { data } = await api.get('AppointmentHistory');

        // Get all appointments to match history with doctor IDs
        const appointmentsResponse = await api.get('Appointment');
        const allAppointments = Array.isArray(appointmentsResponse.data) ? appointmentsResponse.data : appointmentsResponse.data?.items || [];

        // Filter appointments by doctor ID first
        const doctorAppointments = allAppointments.filter(appointment => {
          const appointmentDoctorId = appointment.doctorid ?? appointment.Doctorid ?? appointment.doctorId ?? appointment.DoctorId ?? appointment.doctor_id;
          return appointmentDoctorId?.toString() === doctorId?.toString();
        });

        // Get appointment IDs for this doctor
        const doctorAppointmentIds = doctorAppointments.map(apt => apt.appointmentid ?? apt.Appointmentid ?? apt.id).filter(id => id);

        // Filter history by appointment IDs
        const allHistory = Array.isArray(data) ? data : data?.items || [];
        const doctorHistory = allHistory.filter(history => {
          const historyAppointmentId = history.appointmentid ?? history.Appointmentid ?? history.appointmentId ?? history.AppointmentId ?? history.appointment_id;
          return doctorAppointmentIds.includes(historyAppointmentId);
        });

        console.log(`✅ Found ${doctorHistory.length} history records for doctor ${doctorId} via fallback`);
        return doctorHistory;
      } catch (fallbackError) {
        console.error('❌ Fallback method also failed:', fallbackError);
        return [];
      }
    }
  } catch (error) {
    console.error('❌ Error fetching doctor history:', error);

    // Provide more specific error information
    if (error.message === 'api is not defined') {
      console.error('🔧 API import issue detected in appointmentHistoryService');
      console.error('💡 This is likely a browser cache or module loading problem');
    }

    // If all else fails, return empty array to prevent dashboard crash
    console.log('📭 Returning empty history array');
    return [];
  }
};
