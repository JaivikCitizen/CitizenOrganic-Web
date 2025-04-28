"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
interface Blog {
  id: number;
  title: string;
  thumbnail: string;
  content: React.FunctionComponent;
}
interface BlogModalProps {
  blogs: Blog[];
}

export const BlogModal: React.FC<BlogModalProps> = ({
  blogs,
}: BlogModalProps) => {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  console.log(selectedBlog);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            onClick={() => setSelectedBlog(blog)}
            className="cursor-pointer rounded-xl overflow-hidden shadow-l 
            hover:shadow-xl dark:shadow-green-400
            shadow-neutral-900
            transition duration-300 bg-white dark:bg-neutral-800 pt-3 "
          >
            <Image
              src={blog.thumbnail}
              alt={blog.title}
              width={500}
              height={300}
              className="w-full h-48 object-contain rounded-3xl bg-transparent"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                {blog.title}
              </h3>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            key="modal"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBlog(null)}
          >
            <motion.div
              className="bg-white dark:bg-neutral-900 w-[90%] max-w-4xl max-h-[90vh] overflow-auto rounded-xl p-6 relative"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-4 right-4 text-lg font-bold text-gray-500 hover:text-red-500"
              >
                ×
              </button>
              <h2 className="text-2xl font-bold mb-4 text-neutral-800 dark:text-neutral-100">
                {selectedBlog.title}
              </h2>
              <div className="flex flex-col md:flex-row items-center justify-center mb-4 gap-6">
                <Image
                  src={selectedBlog.thumbnail}
                  alt={selectedBlog.title}
                  width={500}
                  height={100}
                  className="w-fit rounded-lg mb-4 lg:w-1/4"
                />
                <span className="flex text-justify lg:w-3/4 text-neutral-700 dark:text-neutral-200 my-2">
                  <selectedBlog.content />
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
