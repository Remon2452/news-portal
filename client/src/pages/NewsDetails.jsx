import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

const NewsDetails = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsDetails = async () => {
      try {
        const res = await api.get(`/news/${id}`);
        setNews(res.data);
      } catch (error) {
        console.error('Failed to load news details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNewsDetails();
  }, [id]);

  if (loading) {
    return <p className="text-center text-gray-500 py-20">লোড হচ্ছে...</p>;
  }

  if (!news) {
    return <p className="text-center text-red-600 py-20">নিউজ পাওয়া যায়নি!</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <Link to="/news" className="text-red-600 font-medium hover:underline mb-4 inline-block">
        ← সব নিউজে ফিরে যান
      </Link>

      <article className="bg-white rounded-lg shadow p-6 md:p-8">
        <span className="inline-block bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {news.category}
        </span>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{news.title}</h1>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 border-b pb-4">
          <span>লেখক: <strong>{news.author?.name || 'Admin'}</strong></span>
          <span>•</span>
          <span>{new Date(news.createdAt).toLocaleDateString('bn-BD')}</span>
        </div>

        <img
          src={news.image}
          alt={news.title}
          className="w-full max-h-[450px] object-cover rounded-lg mb-6"
        />

        <p className="text-gray-700 leading-8 whitespace-pre-line text-base">
          {news.description}
        </p>
      </article>
    </div>
  );
};

export default NewsDetails;
