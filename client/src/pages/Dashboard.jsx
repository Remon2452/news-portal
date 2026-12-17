import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { setUser } = useAuthStore();
  const [profile, setProfile] = useState({ name: '', photo: '', bio: '' });
  const [myNews, setMyNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingNews, setEditingNews] = useState(null);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/users/profile');
      setProfile({
        name: res.data.user.name || '',
        photo: res.data.user.photo || '',
        bio: res.data.user.bio || '',
      });
      setMyNews(res.data.myNews || []);
    } catch (error) {
      toast.error('ড্যাশবোর্ড ডাটা আনতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/users/profile', profile);
      setUser(res.data);
      toast.success('প্রোফাইল আপডেট হয়েছে!');
    } catch (error) {
      toast.error('প্রোফাইল আপডেট ব্যর্থ হয়েছে');
    }
  };

  const handleDeleteNews = async (id) => {
    if (!window.confirm('আপনি কি নিশ্চিত এই নিউজটি ডিলিট করতে চান?')) return;
    try {
      await api.delete(`/news/${id}`);
      setMyNews(myNews.filter((item) => item._id !== id));
      toast.success('নিউজ ডিলিট হয়েছে!');
    } catch (error) {
      toast.error('ডিলিট করতে সমস্যা হয়েছে');
    }
  };

  const handleUpdateNews = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/news/${editingNews._id}`, {
        title: editingNews.title,
        category: editingNews.category,
        image: editingNews.image,
        description: editingNews.description,
      });
      setMyNews(myNews.map((item) => (item._id === editingNews._id ? res.data : item)));
      setEditingNews(null);
      toast.success('নিউজ আপডেট হয়েছে!');
    } catch (error) {
      toast.error('নিউজ আপডেট ব্যর্থ হয়েছে');
    }
  };

  if (loading) {
    return <p className="text-center text-gray-500 py-20">লোড হচ্ছে...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* প্রোফাইল আপডেট */}
      <div className="bg-white p-6 rounded-lg shadow h-fit">
        <h2 className="text-xl font-bold text-gray-800 mb-4">আমার প্রোফাইল</h2>
        {profile.photo && (
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-20 h-20 rounded-full object-cover mb-4 border"
          />
        )}
        <form onSubmit={handleProfileUpdate} className="space-y-3">
          <input
            type="text"
            placeholder="আপনার নাম"
            className="w-full border px-3 py-2 rounded"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            required
          />
          <input
            type="url"
            placeholder="প্রোফাইল ছবির লিংক (optional)"
            className="w-full border px-3 py-2 rounded"
            value={profile.photo}
            onChange={(e) => setProfile({ ...profile, photo: e.target.value })}
          />
          <textarea
            rows="3"
            placeholder="সংক্ষিপ্ত পরিচিতি (Bio)"
            className="w-full border px-3 py-2 rounded"
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
          />
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-700"
          >
            প্রোফাইল আপডেট করুন
          </button>
        </form>
      </div>

      {/* আমার তৈরি করা নিউজ */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">আমার নিউজ ({myNews.length})</h2>
          <Link
            to="/create-news"
            className="bg-red-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-red-700"
          >
            + নতুন নিউজ
          </Link>
        </div>

        {/* এডিট ফর্ম (যখন Edit বাটনে ক্লিক করা হবে) */}
        {editingNews && (
          <form onSubmit={handleUpdateNews} className="bg-white p-6 rounded-lg shadow space-y-3 border-2 border-red-200">
            <h3 className="font-bold text-lg text-gray-800">নিউজ এডিট করুন</h3>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editingNews.title}
              onChange={(e) => setEditingNews({ ...editingNews, title: e.target.value })}
              required
            />
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editingNews.category}
              onChange={(e) => setEditingNews({ ...editingNews, category: e.target.value })}
              required
            />
            <input
              type="url"
              className="w-full border px-3 py-2 rounded"
              value={editingNews.image}
              onChange={(e) => setEditingNews({ ...editingNews, image: e.target.value })}
              required
            />
            <textarea
              rows="4"
              className="w-full border px-3 py-2 rounded"
              value={editingNews.description}
              onChange={(e) => setEditingNews({ ...editingNews, description: e.target.value })}
              required
            />
            <div className="flex gap-3">
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded font-semibold">
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setEditingNews(null)}
                className="border px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {myNews.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow text-center text-gray-500">
            আপনি এখনো কোনো নিউজ পোস্ট করেননি।
          </div>
        ) : (
          <div className="space-y-4">
            {myNews.map((item) => (
              <div
                key={item._id}
                className="bg-white p-4 rounded-lg shadow flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-16 object-cover rounded"
                  />
                  <div>
                    <span className="text-xs font-semibold text-red-600">{item.category}</span>
                    <h3 className="font-bold text-gray-800">{item.title}</h3>
                    <Link to={`/news/${item._id}`} className="text-xs text-blue-600 hover:underline">
                      দেখুন
                    </Link>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingNews(item)}
                    className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm hover:bg-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteNews(item._id)}
                    className="bg-red-600 text-white px-3 py-1.5 rounded text-sm hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
