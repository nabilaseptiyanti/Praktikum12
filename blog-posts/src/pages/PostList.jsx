import { useState, useEffect } from 'react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PostCard from '../components/PostCard';

const dummyPosts = [
  {
    id: 1,
    title: 'Pengenalan React JS',
    article:
      'React adalah library JavaScript untuk membangun user interface modern dan interaktif.'
  },
  {
    id: 2,
    title: 'Memahami State dan Props di React',
    article:
      'State dan Props merupakan konsep penting dalam React untuk mengelola data.'
  },
  {
    id: 3,
    title: 'React Hooks: useState dan useEffect',
    article:
      'Hooks mempermudah pengelolaan state dan lifecycle pada functional component.'
  },
  {
    id: 4,
    title: 'Routing di React dengan React Router',
    article:
      'React Router digunakan untuk membuat navigasi halaman pada React.'
  },
];

const PostList = () => {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    setPosts(dummyPosts);
  }, []);

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col">

      <Navbar />

      <main className="flex-1">

        {/* Hero */}
        <section className="text-center py-20 px-6">

          <h1 className="text-5xl font-bold text-gray-900 mb-5">
            Our Blog
          </h1>

          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore our collection of articles about React,
            web development, and more.
          </p>

        </section>

        {/* Posts */}
        <section className="max-w-6xl mx-auto px-6 pb-20">

          <div className="grid md:grid-cols-2 gap-8">

            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
};

export default PostList;