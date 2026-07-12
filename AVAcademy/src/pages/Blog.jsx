import React from "react";

const Blog = () => {
  return (
    <div className="pt-28 pb-20 container">
      <h1 className="text-4xl font-bold">Blog</h1>
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold">Latest News</h3>
          <p className="opacity-70 mt-2">
            Stay updated with our latest announcements.
          </p>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold">Events</h3>
          <p className="opacity-70 mt-2">Upcoming events and workshops.</p>
        </div>
      </div>
    </div>
  );
};

export default Blog;
