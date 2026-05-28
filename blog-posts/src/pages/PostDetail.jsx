import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import { postsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DefaultAvatar from '../components/DefaultAvatar';

const PostDetail = () => {

  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);

      const response = await postsAPI.getById(id);

      setPost(response.data);
      setError('');

    } catch (err) {

      setError('Gagal memuat post');

      console.error(err);

    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      <Navbar />

      <main className="flex-1 p-6">

        <Link to="/posts" className="text-blue-600">
          ← Back
        </Link>

        <div className="bg-white p-6 mt-4 rounded-lg shadow">

          <h1 className="text-2xl font-bold mb-4">
            {post?.title}
          </h1>

          <p className="text-gray-700">
            {post?.article}
          </p>

          <div className="mt-4 text-sm text-gray-500">
            Author: {post?.author}
          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
};

export default PostDetail;