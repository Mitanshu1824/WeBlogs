import React from "react";
import BlogCard from "./BlogCard";

const blogs = [
  {
    id: 1,
    title: "How to write a blog",
    image: "https://images.unsplash.com/photo-1566207462754-97c86c31db3d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTgwfHxibG9nfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    description: "In this blog you will see how to write the blog from beginner.",
    content:"Writing a blog is not just about putting words together it’s about sharing your thoughts in a way that connects with your readers. A good blog post starts with a clear purpose and a catchy title.Begin with a strong introduction that makes readers want to continue. Use short paragraphs, bullet points, and examples to make your ideas easy to understand. Break your writing into sections like introduction, main content, and conclusion for better flow.Always focus on adding value your readers should learn or feel something new after reading. Use simple, friendly language, and if possible, add visuals like images or code snippets to make your post more engaging.Before publishing, check for grammar errors and readability. End with a summary or a call to action such as inviting readers to comment or share your post.Remember, consistency and clarity are the keys to growing as a blogger."
  },
  {
    id: 2,
    title: "Best walpaper for PC's and Laptop's",
    image: "https://images.unsplash.com/photo-1485470733090-0aae1788d5af?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    description: "Best walpaper for pc and laptops are available in this blog.",
    content:"Your wallpaper sets the tone every time you open your computer. A good wallpaper not only looks appealing but can also boost your mood, creativity, or focus.If you love minimalism, go for clean, simple wallpapers with soft colors and geometric patterns. They keep your screen clutter-free and help your eyes relax. For those who prefer nature, high-resolution landscapes or space-themed wallpapers can make your setup feel calm and inspiring.Gamers and tech enthusiasts often enjoy dark-themed or neon wallpapers that match RGB lighting and give a futuristic vibe. For professional setups, neutral backgrounds with soft gradients work great during meetings or design sessions.You can explore free sites like Unsplash, Pexels, and WallpaperHub — they offer thousands of 4K wallpapers for every style. Choose one that reflects your personality and workspace energy. After all, your wallpaper is a small piece of art that speaks about you."
  },
  {
    id: 3,
    title: "How to do a Photography",
    image: "https://plus.unsplash.com/premium_photo-1726711270467-3dc9133c9836?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    description: "In this blog you will see how to go deep in photography from beginner to pro.",
    content: "Photography is about capturing moments — not just images. To start, understand your camera’s basic settings: ISO, shutter speed, and aperture. These three elements control how light interacts with your photos.Natural light is your best friend. Try shooting during the golden hour — early morning or late evening — when the light is soft and warm. Always focus on composition; use the “rule of thirds” to position your subject creatively rather than centering everything.Experiment with different perspectives — shoot from above, below, or close-up angles to find unique viewpoints. Background simplicity also matters; a clean background makes your subject stand outYou don’t need an expensive camera. Even a phone can capture great photos with the right lighting and framing. After shooting, use basic editing tools like Lightroom, Snapseed, or VSCO to enhance colors and contrast.Remember, practice is key. Every photo you take teaches you something about light, focus, and storytelling.Keep experimenting, stay curious,and you’ll see your skills grow with every click."
  }
];

export default function BlogSection () {
    return (
  <section className="px-10 py-16 ">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Latest Articles
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} {...blog} />
        ))}
      </div>
    </section>    )
}