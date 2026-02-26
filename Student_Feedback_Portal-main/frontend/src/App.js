import React, { useState, useEffect } from 'react';
import { Star, LogOut, User, BookOpen, Users, BarChart3 } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('login');
  const [feedbacks, setFeedbacks] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      fetchCurrentUser();
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      if (user.role === 'student') {
        fetchTeachers();
        fetchStudentFeedbacks();
      } else if (user.role === 'teacher') {
        fetchTeacherFeedbacks();
        fetchStats();
      } else if (user.role === 'admin') {
        fetchAllFeedbacks();
      }
    }
  }, [user]);

  const fetchCurrentUser = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        setView('dashboard');
      } else {
        logout();
      }
    } catch (err) {
      logout();
    }
  };

  const fetchAllFeedbacks = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback/all`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setFeedbacks(data);
    } catch (err) {
      setError('Failed to fetch feedbacks');
    }
  };

  const fetchTeacherFeedbacks = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback/teacher`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setFeedbacks(data);
    } catch (err) {
      setError('Failed to fetch feedbacks');
    }
  };

  const fetchStudentFeedbacks = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback/student`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setFeedbacks(data);
    } catch (err) {
      setError('Failed to fetch feedbacks');
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback/teachers`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setTeachers(data);
    } catch (err) {
      setError('Failed to fetch teachers');
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback/stats`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error('Failed to fetch stats');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setView('login');
    setFeedbacks([]);
  };

  const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
      setError('');
      try {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem('token', data.token);
          setToken(data.token);
          setUser(data.user);
          setView('dashboard');
        } else {
          setError(data.error || 'Login failed');
        }
      } catch (err) {
        setError('Network error');
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <BookOpen className="w-16 h-16 mx-auto text-indigo-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-800">Student Feedback Portal</h1>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button
              onClick={handleLogin}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Login
            </button>
          </div>
          <p className="text-center mt-4 text-sm text-gray-600">
            Don't have an account?{' '}
            <button onClick={() => setView('register')} className="text-indigo-600 hover:underline">
              Register
            </button>
          </p>
        </div>
      </div>
    );
  };

  const RegisterForm = () => {
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      password: '',
      role: 'student',
      subject: '',
      rollNumber: '',
      class: ''
    });

    const handleRegister = async () => {
      setError('');
      try {
        const res = await fetch(`${API_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem('token', data.token);
          setToken(data.token);
          setUser(data.user);
          setView('dashboard');
        } else {
          setError(data.error || 'Registration failed');
        }
      } catch (err) {
        setError('Network error');
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md max-h-screen overflow-y-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Register</h1>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            {formData.role === 'teacher' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}
            {formData.role === 'student' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Roll Number</label>
                  <input
                    type="text"
                    value={formData.rollNumber}
                    onChange={(e) => setFormData({...formData, rollNumber: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                  <input
                    type="text"
                    value={formData.class}
                    onChange={(e) => setFormData({...formData, class: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </>
            )}
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <button
              onClick={handleRegister}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Register
            </button>
          </div>
          <p className="text-center mt-4 text-sm text-gray-600">
            Already have an account?{' '}
            <button onClick={() => setView('login')} className="text-indigo-600 hover:underline">
              Login
            </button>
          </p>
        </div>
      </div>
    );
  };

  const StudentDashboard = () => {
    const [showForm, setShowForm] = useState(false);
    const [feedbackForm, setFeedbackForm] = useState({
      teacherId: '',
      subject: '',
      rating: 5,
      comment: '',
      category: 'overall'
    });

    const submitFeedback = async () => {
      try {
        const res = await fetch(`${API_URL}/feedback`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(feedbackForm)
        });
        if (res.ok) {
          setShowForm(false);
          setFeedbackForm({ teacherId: '', subject: '', rating: 5, comment: '', category: 'overall' });
          fetchStudentFeedbacks();
        }
      } catch (err) {
        setError('Failed to submit feedback');
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <User className="w-8 h-8 text-indigo-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-sm text-gray-600">Student - {user.class}</p>
              </div>
            </div>
            <button onClick={logout} className="flex items-center space-x-2 text-gray-600 hover:text-red-600">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-6">
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              {showForm ? 'Cancel' : 'Give Feedback'}
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Submit Feedback</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teacher</label>
                  <select
                    value={feedbackForm.teacherId}
                    onChange={(e) => {
                      const teacher = teachers.find(t => t._id === e.target.value);
                      setFeedbackForm({
                        ...feedbackForm,
                        teacherId: e.target.value,
                        subject: teacher?.subject || ''
                      });
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select a teacher</option>
                    {teachers.map(teacher => (
                      <option key={teacher._id} value={teacher._id}>
                        {teacher.name} - {teacher.subject}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={feedbackForm.category}
                    onChange={(e) => setFeedbackForm({...feedbackForm, category: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="overall">Overall</option>
                    <option value="teaching_quality">Teaching Quality</option>
                    <option value="communication">Communication</option>
                    <option value="course_content">Course Content</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating: {feedbackForm.rating} / 5
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={feedbackForm.rating}
                    onChange={(e) => setFeedbackForm({...feedbackForm, rating: parseInt(e.target.value)})}
                    className="w-full"
                  />
                  <div className="flex justify-center mt-2">
                    {[...Array(feedbackForm.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                  <textarea
                    value={feedbackForm.comment}
                    onChange={(e) => setFeedbackForm({...feedbackForm, comment: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    rows="4"
                  />
                </div>
                <button
                  onClick={submitFeedback}
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Submit Feedback
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">My Feedbacks</h3>
            {feedbacks.length === 0 ? (
              <p className="text-gray-500">No feedbacks yet</p>
            ) : (
              <div className="space-y-4">
                {feedbacks.map(feedback => (
                  <div key={feedback._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold">{feedback.teacher.name}</h4>
                        <p className="text-sm text-gray-600">{feedback.subject}</p>
                      </div>
                      <div className="flex">
                        {[...Array(feedback.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700">{feedback.comment}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(feedback.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const TeacherDashboard = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-sm text-gray-600">Teacher - {user.subject}</p>
              </div>
            </div>
            <button onClick={logout} className="flex items-center space-x-2 text-gray-600 hover:text-red-600">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Feedbacks</p>
                    <p className="text-3xl font-bold text-indigo-600">{stats.total}</p>
                  </div>
                  <BarChart3 className="w-12 h-12 text-indigo-600" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Average Rating</p>
                    <p className="text-3xl font-bold text-yellow-500">{stats.averageRating}</p>
                  </div>
                  <Star className="w-12 h-12 text-yellow-500 fill-yellow-500" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-gray-600 text-sm mb-2">Rating Distribution</p>
                {Object.entries(stats.ratingDistribution).reverse().map(([rating, count]) => (
                  <div key={rating} className="flex items-center space-x-2 text-sm">
                    <span>{rating}⭐</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full"
                        style={{ width: `${stats.total > 0 ? (count / stats.total) * 100 : 0}%` }}
                      />
                    </div>
                    <span className="text-gray-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">Student Feedbacks</h3>
            {feedbacks.length === 0 ? (
              <p className="text-gray-500">No feedbacks yet</p>
            ) : (
              <div className="space-y-4">
                {feedbacks.map(feedback => (
                  <div key={feedback._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold">{feedback.student.name}</h4>
                        <p className="text-sm text-gray-600">
                          {feedback.student.rollNumber} - {feedback.student.class}
                        </p>
                      </div>
                      <div className="flex">
                        {[...Array(feedback.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mb-2 capitalize">{feedback.category.replace('_', ' ')}</p>
                    <p className="text-gray-700">{feedback.comment}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(feedback.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const AdminDashboard = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Users className="w-8 h-8 text-indigo-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                <p className="text-sm text-gray-600">Administrator</p>
              </div>
            </div>
            <button onClick={logout} className="flex items-center space-x-2 text-gray-600 hover:text-red-600">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-4">All Feedbacks</h3>
            {feedbacks.length === 0 ? (
              <p className="text-gray-500">No feedbacks in the system</p>
            ) : (
              <div className="space-y-4">
                {feedbacks.map(feedback => (
                  <div key={feedback._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-2 gap-4 mb-2">
                      <div>
                        <p className="text-sm text-gray-600">Student</p>
                        <p className="font-semibold">{feedback.student.name}</p>
                        <p className="text-sm text-gray-500">
                          {feedback.student.rollNumber} - {feedback.student.class}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Teacher</p>
                        <p className="font-semibold">{feedback.teacher.name}</p>
                        <p className="text-sm text-gray-500">{feedback.teacher.subject}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex">
                        {[...Array(feedback.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 capitalize">
                        ({feedback.category.replace('_', ' ')})
                      </span>
                    </div>
                    <p className="text-gray-700 mb-2">{feedback.comment}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(feedback.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (view === 'register') return <RegisterForm />;
  if (!user) return <LoginForm />;
  
  if (user.role === 'student') return <StudentDashboard />;
  if (user.role === 'teacher') return <TeacherDashboard />;
  if (user.role === 'admin') return <AdminDashboard />;

  return null;
}

export default App;