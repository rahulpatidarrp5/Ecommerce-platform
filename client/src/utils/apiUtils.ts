export const getAuthHeaders = () => {
  // Get token from localStorage as fallback
  const token = localStorage.getItem('token');
  
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const handleApiError = (error: any) => {
  if (error?.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login';
  }
  
  return error?.data?.error || 'Something went wrong';
};
