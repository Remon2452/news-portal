import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import toast from 'react-hot-toast';

const CreateNews = () => {
  const [form, setForm] = useState({
    title: '',
    category: 'Tech',
    image: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/news', form);
      toast.success('নিউজ সফলভাবে পাবলিশ হয়েছে!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'নিউজ পাবলিশ করতে সমস্যা হয়েছে');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">নতুন নিউজ তৈরি করুন</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">নিউজের শিরোনাম</label>
            <input
              type="text"
              placeholder="শিরোনাম লিখুন"
              className="w-full border px-4 py-2 rounded"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ক্যাটাগরি</label>
            <select
              className="w-full border px-4 py-2 rounded"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="Tech">Tech</option>
              <option value="Sports">Sports</option>
              <option value="Politics">Politics</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Business">Business</option>
              <option value="World">World</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ছবির লিংক (Image URL)</label>
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              className="w-full border px-4 py-2 rounded"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">বিস্তারিত বিবরণ</label>
            <textarea
              rows="6"
              placeholder="নিউজের বিস্তারিত লিখুন..."
              className="w-full border px-4 py-2 rounded"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white py-2.5 rounded font-semibold hover:bg-red-700"
          >
            {loading ? 'পাবলিশ হচ্ছে...' : 'Publish News'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateNews;
