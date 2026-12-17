import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const AllNews = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllNews = async () => {
      try {
        const res = await api.get('/news');
        setNewsList(res.data);
      } catch (error) {
        console.error('Failed to load news:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAllNews();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 border-l-4 border-red-600 pl-3 mb-8">
        সকল সংবাদ
      </h1>

      {loading ? (
        <p className="text-center text-gray-500 py-10">লোড হচ্ছে...</p>
      ) : newsList.length === 0 ? (
        <p className="text-center text-gray-500 py-10">কোনো নিউজ পাওয়া যায়নি।</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsList.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-red-600 uppercase">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3 flex-grow">
                  {item.description}
                </p>
                <div className="flex justify-between items-center mt-4 pt-3 border-t text-xs text-gray-500">
                  <span>{item.author?.name || 'Admin'}</span>
                  <Link
                    to={`/news/${item._id}`}
                    className="text-red-600 font-semibold hover:underline"
                  >
                    বিস্তারিত পড়ুন →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllNews;
