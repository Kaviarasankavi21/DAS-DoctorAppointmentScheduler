import { getPatients } from '../services/patientsService';
import { getStoredUser } from '../services/authService';

// Utility to help debug and fix patient ID issues
export const debugPatientId = async () => {
  console.log('=== Patient ID Debug Utility ===');
  
  const user = getStoredUser();
  console.log('Current user data:', user);
  
  if (!user) {
    console.error('No user found in localStorage. Please login first.');
    return null;
  }
  
  // Extract all possible patient ID fields
  const possiblePatientIds = {
    patientId: user.patientId,
    Patientid: user.Patientid,
    PatientId: user.PatientId,
    patient_id: user.patient_id,
    userid: user.userid,
    Userid: user.Userid,
    UserId: user.UserId,
    userId: user.userId,
    user_id: user.user_id,
    id: user.id,
    Id: user.Id,
    ID: user.ID
  };
  
  console.log('All possible patient ID fields:', possiblePatientIds);
  
  // Get the extracted patient ID
  const extractedPatientId = user?.patientId ?? user?.Patientid ?? user?.PatientId ?? user?.patient_id ?? user?.userid ?? user?.Userid ?? user?.UserId ?? user?.userId ?? user?.user_id ?? user?.id ?? user?.Id ?? user?.ID;
  console.log('Extracted patient ID:', extractedPatientId);
  
  try {
    // Get all patients from database
    const patients = await getPatients();
    const patientsList = Array.isArray(patients) ? patients : patients?.items || [];
    console.log('All patients in database:', patientsList);
    
    // Check if extracted patient ID exists
    const matchingPatient = patientsList.find(p => (p.patientId ?? p.id)?.toString() === extractedPatientId?.toString());
    
    if (matchingPatient) {
      console.log('✅ Patient ID found in database:', matchingPatient);
      return {
        status: 'success',
        patientId: extractedPatientId,
        patient: matchingPatient
      };
    } else {
      console.log('❌ Patient ID not found in database');
      console.log('Available patients:', patientsList.map(p => ({
        id: p.patientId ?? p.id,
        name: `${p.firstName ?? p.firstname} ${p.lastName ?? p.lastname}`.trim(),
        email: p.email ?? p.Email
      })));
      
      return {
        status: 'not_found',
        extractedPatientId,
        availablePatients: patientsList.map(p => ({
          id: p.patientId ?? p.id,
          name: `${p.firstName ?? p.firstname} ${p.lastName ?? p.lastname}`.trim(),
          email: p.email ?? p.Email
        }))
      };
    }
  } catch (error) {
    console.error('Error fetching patients:', error);
    return {
      status: 'error',
      error: error.message
    };
  }
};

// Fix patient ID by updating localStorage with a valid patient ID
export const fixPatientId = async (newPatientId) => {
  console.log('=== Fixing Patient ID ===');
  
  try {
    // Verify the new patient ID exists
    const patients = await getPatients();
    const patientsList = Array.isArray(patients) ? patients : patients?.items || [];
    const validPatient = patientsList.find(p => (p.patientId ?? p.id)?.toString() === newPatientId?.toString());
    
    if (!validPatient) {
      console.error('Invalid patient ID provided:', newPatientId);
      return false;
    }
    
    // Update user data in localStorage
    const user = getStoredUser();
    if (user) {
      const updatedUser = {
        ...user,
        patientId: newPatientId,
        // Also update other possible fields for consistency
        Patientid: newPatientId,
        PatientId: newPatientId,
        id: newPatientId
      };
      
      localStorage.setItem('user', JSON.stringify(updatedUser));
      console.log('✅ Patient ID updated in localStorage:', updatedUser);
      console.log('Please refresh the page to see changes.');
      return true;
    } else {
      console.error('No user data found in localStorage');
      return false;
    }
  } catch (error) {
    console.error('Error fixing patient ID:', error);
    return false;
  }
};

// Add to window for easy access in browser console
if (typeof window !== 'undefined') {
  window.debugPatientId = debugPatientId;
  window.fixPatientId = fixPatientId;
}
