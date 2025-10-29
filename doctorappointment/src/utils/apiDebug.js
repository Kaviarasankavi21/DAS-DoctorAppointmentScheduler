import api from '../services/api';

// Debug function to test API endpoints and understand expected payload structure
export const debugAppointmentAPI = async () => {
  console.log('=== API Debug Information ===');
  
  try {
    // Test GET endpoints first
    console.log('1. Testing GET /api/Doctor...');
    const doctors = await api.get('Doctor');
    console.log('Doctors response:', doctors.data);
    
    console.log('2. Testing GET /api/Patient...');
    const patients = await api.get('Patient');
    console.log('Patients response:', patients.data);
    
    console.log('3. Testing GET /api/Appointment...');
    const appointments = await api.get('Appointment');
    console.log('Appointments response:', appointments.data);
    
    // If we have existing appointments, show their structure
    if (appointments.data && appointments.data.length > 0) {
      console.log('Sample appointment structure:', appointments.data[0]);
    }
    
    return {
      doctors: doctors.data,
      patients: patients.data,
      appointments: appointments.data
    };
  } catch (error) {
    console.error('API Debug Error:', error);
    return null;
  }
};

// Test appointment booking with minimal payload
export const testAppointmentBooking = async (doctorId, patientId) => {
  console.log('=== Testing Appointment Booking ===');
  
  const testPayloads = [
    // Test 1: Minimal required fields
    {
      Doctorid: Number(doctorId),
      Patientid: Number(patientId),
      AppointmentDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], // Tomorrow
      StartTime: '10:00:00',
      EndTime: '11:00:00'
    },
    // Test 2: With additional fields
    {
      Doctorid: Number(doctorId),
      Patientid: Number(patientId),
      AppointmentDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      StartTime: '10:00:00',
      EndTime: '11:00:00',
      Notes: 'Test appointment',
      Status: 'Scheduled'
    },
    // Test 3: Different casing
    {
      DoctorId: Number(doctorId),
      PatientId: Number(patientId),
      AppointmentDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      StartTime: '10:00:00',
      EndTime: '11:00:00'
    }
  ];
  
  for (let i = 0; i < testPayloads.length; i++) {
    try {
      console.log(`Testing payload ${i + 1}:`, testPayloads[i]);
      const response = await api.post('Appointment', testPayloads[i]);
      console.log(`Payload ${i + 1} SUCCESS:`, response.data);
      return response.data;
    } catch (error) {
      console.log(`Payload ${i + 1} FAILED:`, error.response?.data || error.message);
    }
  }
  
  console.log('All test payloads failed');
  return null;
};

// Check what patient IDs exist in the database
export const checkPatientIds = async () => {
  console.log('=== Checking Available Patient IDs ===');
  
  try {
    const patients = await api.get('Patient');
    console.log('Patients response:', patients.data);
    
    if (patients.data && Array.isArray(patients.data)) {
      const patientIds = patients.data.map(p => ({
        id: p.patientId ?? p.Patientid ?? p.PatientId ?? p.id,
        name: `${p.firstName ?? p.firstname ?? ''} ${p.lastName ?? p.lastname ?? ''}`.trim(),
        email: p.email ?? p.Email ?? '',
        allFields: Object.keys(p)
      }));
      
      console.log('Available Patient IDs:', patientIds);
      return patientIds;
    }
  } catch (error) {
    console.error('Error checking patient IDs:', error);
  }
  
  return [];
};

// Check what status values are used in existing appointments
export const checkAppointmentStatuses = async () => {
  console.log('=== Checking Appointment Status Values ===');
  
  try {
    const appointments = await api.get('Appointment');
    console.log('Appointments response:', appointments.data);
    
    if (appointments.data && Array.isArray(appointments.data)) {
      const statuses = [...new Set(appointments.data.map(a => a.status ?? a.Status).filter(Boolean))];
      console.log('Used status values:', statuses);
      
      // Also show sample appointment structure
      if (appointments.data.length > 0) {
        console.log('Sample appointment structure:', appointments.data[0]);
        console.log('Sample appointment keys:', Object.keys(appointments.data[0]));
      }
      
      return statuses;
    }
  } catch (error) {
    console.error('Error checking appointment statuses:', error);
  }
  
  return [];
};

// Check current user data in localStorage
export const checkUserData = () => {
  console.log('=== Current User Data ===');
  
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  console.log('Token exists:', !!token);
  console.log('Token value:', token);
  
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      console.log('User data:', user);
      console.log('User keys:', Object.keys(user));
      
      // Try to extract patient ID
      const patientId = 
        user.patientId ?? 
        user.Patientid ?? 
        user.PatientId ?? 
        user.patient_id ??
        user.userid ?? 
        user.Userid ?? 
        user.UserId ?? 
        user.userId ?? 
        user.user_id ??
        user.id ??
        user.Id ??
        user.ID;
        
      console.log('Extracted patient ID:', patientId);
      return { user, patientId };
    } catch (e) {
      console.error('Error parsing user data:', e);
    }
  } else {
    console.log('No user data found in localStorage');
  }
  
  return null;
};

// Add this to window for easy access in browser console
if (typeof window !== 'undefined') {
  window.debugAppointmentAPI = debugAppointmentAPI;
  window.testAppointmentBooking = testAppointmentBooking;
  window.checkPatientIds = checkPatientIds;
  window.checkAppointmentStatuses = checkAppointmentStatuses;
  window.checkUserData = checkUserData;
}
