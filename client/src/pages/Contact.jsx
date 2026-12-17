import { useState } from 'react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('আপনার মেসেজ পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব।');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">যোগাযোগ করুন</h1>
        <p className="text-gray-600 mb-6">
          যেকোনো প্রশ্ন, মতামত বা সংবাদের জন্য আমাদের সাথে যোগাযোগ করতে পারেন।
        </p>
        <div className="space-y-3 text-gray-700 text-sm">
          <p><strong>ঠিকানা:</strong> ঢাকা, বাংলাদেশ</p>
          <p><strong>ইমেইল:</strong> info@banglanews.com</p>
          <p><strong>ফোন:</strong> +880 1700-000000</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
        <input
          type="text"
          placeholder="আপনার নাম"
          className="w-full border px-4 py-2 rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="আপনার ইমেইল"
          className="w-full border px-4 py-2 rounded"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <textarea
          rows="4"
          placeholder="আপনার মেসেজ লিখুন..."
          className="w-full border px-4 py-2 rounded"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />
        <button
          type="submit"
          className="w-full bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-700"
        >
          মেসেজ পাঠান
        </button>
      </form>
    </div>
  );
};

export default Contact;
