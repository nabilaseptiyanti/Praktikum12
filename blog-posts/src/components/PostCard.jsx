import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {

  return (

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition">

      {/* Badge */}
      <div className="flex items-center justify-between mb-4">

        <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
          Article
        </span>

        <span className="text-xs text-gray-400">
          Today
        </span>

      </div>

      {/* Title */}
      <h2 className="text-xl font-bold text-gray-800 mb-3">
        {post.title}
      </h2>

      {/* Desc */}
      <p className="text-gray-500 text-sm leading-relaxed mb-6">
        {post.article?.slice(0, 120)}...
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">

          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs">
            👤
          </div>

          <span className="text-sm font-medium text-gray-700">
            Admin
          </span>

        </div>

        <Link
          to={`/posts/${post.id}`}
          className="text-blue-600 text-sm font-medium hover:underline"
        >
          Read more →
        </Link>

      </div>

    </div>
  );
};

export default PostCard;