import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const categories = ['Tech', 'Sports', 'Politics', 'Entertainment', 'Business', 'World'];

const Home = () => {
  const [topNews, setTopNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopNews = async () => {
      try {
        const res = await api.get('/news/top');
        setTopNews(res.data);
      } catch (error) {
        console.error('Failed to load top news:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTopNews();
  }, []);

  return (
    <div className="space-y-16 pb-10">
      {/* Section 1: Hero / Banner */}
      <section className="bg-red-600 text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            সর্বশেষ ও নির্ভরযোগ্য সংবাদ সবার আগে
          </h1>
          <p className="text-lg text-red-100 mb-8">
            দেশ-বিদেশের তাজা খবর, প্রযুক্তি, খেলাধুলা ও বিনোদনের সব আপডেট এক জায়গায়।
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/news"
              className="bg-white text-red-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100"
            >
              সব নিউজ পড়ুন
            </Link>
            <Link
              to="/create-news"
              className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-red-700"
            >
              নিউজ লিখুন
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Top 6 News (API Call) */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-red-600 pl-3">
            টপ ৬টি নিউজ
          </h2>
          <Link to="/news" className="text-red-600 font-medium hover:underline">
            সব দেখুন →
          </Link>
        </div>

        {loading ? (
          <p className="text-center text-gray-500 py-10">লোড হচ্ছে...</p>
        ) : topNews.length === 0 ? (
          <p className="text-center text-gray-500 py-10">এখনো কোনো নিউজ পোস্ট করা হয়নি।</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topNews.map((item) => (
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
                  <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2 flex-grow">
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
      </section>

      {/* Section 3: Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 border-l-4 border-red-600 pl-3 mb-6">
          জনপ্রিয় ক্যাটাগরি
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={`/news?category=${cat}`}
              className="bg-white border border-gray-200 rounded-lg py-4 text-center font-semibold text-gray-700 hover:bg-red-600 hover:text-white transition"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Section 4: Why Choose Us */}
      <section className="bg-white py-14 px-4 border-y">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">
            কেন BanglaNews পড়বেন?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-lg text-red-600 mb-2">দ্রুত আপডেট</h3>
              <p className="text-sm text-gray-600">
                প্রতিটি গুরুত্বপূর্ণ ঘটনা ঘটার সাথে সাথেই আমরা খবর প্রকাশ করি।
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-lg text-red-600 mb-2">সত্য ও নিরপেক্ষ</h3>
              <p className="text-sm text-gray-600">
                যাচাইকৃত তথ্যের ভিত্তিতেই আমাদের প্রতিটি প্রতিবেদন তৈরি করা হয়।
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg">
              <h3 className="font-bold text-lg text-red-600 mb-2">কমিউনিটি সাংবাদিকতা</h3>
              <p className="text-sm text-gray-600">
                রেজিস্টার্ড ইউজাররাও সরাসরি নিজেদের সংবাদ এখানে প্রকাশ করতে পারেন।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Newsletter */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-gray-900 text-white rounded-xl p-10">
          <h2 className="text-2xl font-bold mb-2">প্রতিদিনের সেরা খবর পান ইমেইলে</h2>
          <p className="text-gray-400 text-sm mb-6">
            আমাদের নিউজলেটারে সাবস্ক্রাইব করে সব গুরুত্বপূর্ণ আপডেট সবার আগে জানুন।
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="আপনার ইমেইল লিখুন"
              className="px-4 py-2 rounded text-gray-900 flex-grow outline-none"
            />
            <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded font-semibold">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
