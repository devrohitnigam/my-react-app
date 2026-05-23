import { Link, useParams } from "react-router-dom";

/* =============================
   BLOG DATA
============================= */

export const blogs = [
  {
    id: 1,
    slug: "top-reactjs-trends-2026",
    title: "Top React.js Trends in 2026",
    description:
      "Explore the latest React trends, tools, and best practices every frontend developer should know.",
    content:
      "React.js continues to evolve rapidly in 2026. Developers are focusing more on performance optimization, server components, AI-powered UI generation, and scalable frontend architectures. Modern React applications now use advanced hooks, lazy loading, reusable UI systems, and optimized API handling to deliver faster and more interactive user experiences.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
    category: "React",
    author: "Rohit Nigam",
    date: "May 16, 2026",
  },

  {
    id: 2,
    slug: "build-fast-websites-with-vite",
    title: "How to Build Fast Websites with Vite",
    description:
      "Learn why Vite is becoming the favorite build tool for modern React developers.",
    content:
      "Vite provides lightning-fast development performance using native ES modules. It significantly improves startup time and hot module replacement speed compared to older bundlers. React developers prefer Vite because it simplifies configuration, improves productivity, and creates optimized production builds.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    category: "Frontend",
    author: "Admin",
    date: "May 10, 2026",
  },

  {
    id: 3,
    slug: "best-ui-design-tips",
    title: "Best UI Design Tips for Beginners",
    description:
      "Simple UI/UX techniques that can instantly improve your website design.",
    content:
      "Good UI design improves user engagement and conversion rates. Beginners should focus on proper spacing, typography, responsiveness, and accessibility. Using consistent layouts and modern design systems helps create professional-looking websites.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?q=80&w=1200&auto=format&fit=crop",
    category: "UI/UX",
    author: "Design Team",
    date: "May 5, 2026",
  },
];

/* =============================
   BLOG LIST PAGE
============================= */

export default function BlogPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Our Blog</h1>

        <p className="text-lg max-w-2xl mx-auto">
          Read the latest articles, tutorials, and insights about web
          development, React.js, UI/UX, and digital trends.
        </p>

        <div className="mt-8 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search blog articles..."
            className="w-full px-5 py-3 rounded-full text-black outline-none"
          />
        </div>
      </section>

      {/* Blog Cards */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold text-gray-800">Latest Posts</h2>

          <select className="px-4 py-2 rounded-lg border border-gray-300 outline-none">
            <option>All Categories</option>
            <option>React</option>
            <option>Frontend</option>
            <option>UI/UX</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Link
              to={`/blog/${blog.slug}`}
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 block"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                    {blog.category}
                  </span>

                  <span className="text-sm text-gray-500">{blog.date}</span>
                </div>

                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  {blog.title}
                </h3>

                <p className="text-gray-600 mb-5 leading-7">
                  {blog.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    By {blog.author}
                  </span>

                  <span className="text-indigo-600 font-semibold">
                    Read More →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

/* =============================
   SINGLE BLOG PAGE
============================= */

export function SingleBlogPage() {
  const { slug } = useParams();

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
        <div className="bg-white p-10 rounded-3xl shadow-lg text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Blog Not Found
          </h2>

          <p className="text-gray-600">
            The blog article you are looking for does not exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Hero */}
      <section className="relative h-[500px] overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 flex items-center justify-center px-6">
          <div className="max-w-4xl text-center text-white">
            <span className="bg-indigo-600 px-4 py-1 rounded-full text-sm inline-block mb-5">
              {blog.category}
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              {blog.title}
            </h1>

            <div className="flex items-center justify-center gap-5 text-sm md:text-base text-gray-200">
              <span>By {blog.author}</span>
              <span>•</span>
              <span>{blog.date}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
          <p className="text-lg leading-9 text-gray-700 mb-8">
            {blog.content}
          </p>

          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-[450px] object-cover rounded-3xl mb-10"
          />

          <h2 className="text-3xl font-bold text-gray-800 mb-5">
            Final Thoughts
          </h2>

          <p className="text-gray-700 leading-8">
            Continue learning modern technologies and improving your frontend
            development skills by building real-world projects.
          </p>
        </div>
      </section>

      {/* Related Blogs */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-4xl font-bold text-gray-800 mb-10">
          Related Blogs
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <Link
                to={`/blog/${item.slug}`}
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition block"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-6">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm inline-block mb-4">
                    {item.category}
                  </span>

                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 mb-5 leading-7">
                    {item.description}
                  </p>

                  <span className="text-indigo-600 font-semibold">
                    Read More →
                  </span>
                </div>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}