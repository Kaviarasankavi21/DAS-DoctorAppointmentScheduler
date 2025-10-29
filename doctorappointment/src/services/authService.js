import api from './api';

/**
 * Logs in a user using email or username.
 * Stores the JWT token and user info in localStorage.
 * @param {string} emailOrUsername
 * @param {string} password
 * @returns {Promise<Object>} user data with token
 */
export const login = async (emailOrUsername, password) => {
  if (!emailOrUsername || !password) {
    throw new Error("Email/Username and password are required.");
  }

  const isEmail = emailOrUsername.includes('@');

  // Support multiple casing variants expected by backend
  const body = isEmail
    ? { email: emailOrUsername, Email: emailOrUsername, password, Password: password }
    : { username: emailOrUsername, Username: emailOrUsername, password, Password: password };

  const { data } = await api.post('Auth/login', body);

  if (data?.token) {
    localStorage.setItem('token', data.token);

    // Store user info safely with enhanced patient ID extraction
    if (data?.user) {
      console.log('Login response user data:', data.user);
      
      // Try to extract patient ID from various possible fields
      const patientId = 
        data.user.patientId ?? 
        data.user.Patientid ?? 
        data.user.PatientId ?? 
        data.user.patient_id ??
        data.user.userid ?? 
        data.user.Userid ?? 
        data.user.UserId ?? 
        data.user.userId ?? 
        data.user.user_id ??
        data.user.id ??
        data.user.Id ??
        data.user.ID;

      const user = {
        ...data.user,
        patientId: patientId,
        // Also store original ID for fallback
        originalId: data.user.id,
        // Store all possible ID variations for debugging
        allIds: {
          patientId: data.user.patientId,
          Patientid: data.user.Patientid,
          PatientId: data.user.PatientId,
          patient_id: data.user.patient_id,
          userid: data.user.userid,
          Userid: data.user.Userid,
          UserId: data.user.UserId,
          userId: data.user.userId,
          user_id: data.user.user_id,
          id: data.user.id,
          Id: data.user.Id,
          ID: data.user.ID
        }
      };
      
      console.log('Processed user data for storage:', user);
      localStorage.setItem('user', JSON.stringify(user));
    }
  }

  return data;
};

/**
 * Registers a new user
 * @param {Object} param0
 * @param {string} param0.fullname
 * @param {string} param0.username
 * @param {string} param0.email
 * @param {string} param0.password
 * @param {string} [param0.gender]
 * @param {string} [param0.dateofbirth]
 * @param {string} [param0.phonenumber]
 * @param {string} [param0.address]
 * @param {string} [param0.role]
 * @returns {Promise<Object>} newly created user data
 */
export const register = async ({ fullname, username, email, password, gender, dateofbirth, phonenumber, address, role = 'Patient' }) => {
  if (!username || !password) {
    throw new Error("Username and password are required for registration.");
  }

  const body = {
    username,
    password,
    email,
    role,
    fullname,
    gender,
    dateofbirth,
    phonenumber,
    address
  };

  const { data } = await api.post('Auth/register', body);
  return data;
};

/**
 * Logs out the user by removing token and user info
 */
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

/**
 * Retrieves the currently stored user from localStorage
 * @returns {Object|null} user object or null if not found
 */
export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    const user = JSON.parse(raw);

    // Ensure patientId is always available for booking
    return {
      ...user,
      patientId: user.patientId ?? user.Patientid ?? user.id ?? null,
    };
  } catch {
    return null;
  }
};
