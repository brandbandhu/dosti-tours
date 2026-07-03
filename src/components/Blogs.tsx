/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BlogPost } from '../types';
import { INITIAL_BLOGS } from '../data';
import { BookOpen, Calendar, Clock, User, ArrowRight, HelpCircle, X, Check } from 'lucide-react';

interface BlogsProps {
  limit?: number;
  onViewFull?: () => void;
}

export default function Blogs({ limit, onViewFull }: BlogsProps) {
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);

  const displayedBlogs = limit ? INITIAL_BLOGS.slice(0, limit) : INITIAL_BLOGS;

  return (
    <section id="blogs" className="py-24 bg-white relative">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#0E6EFF]">
            <BookOpen className="w-3.5 h-3.5" /> Travel Chronicles
          </div>
          <h3 className="font-serif text-3xl md:text-5xl font-extrabold text-blue-950 tracking-tight leading-tight">
            Latest Guides & <span className="text-blue-600">Travel Stories</span>
          </h3>
          <p className="text-xs md:text-sm text-gray-500 font-sans">
            Sourced by our expert field guides and lead tour coordinators. Equip yourself with essential wisdom before embarking on your holy journey.
          </p>
        </div>

        {/* Blog Post Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedBlogs.map((blog) => (
            <article
              key={blog.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-200/50 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                  {blog.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  
                  {/* Article Metadata Row */}
                  <div className="flex items-center gap-3 text-[11px] text-gray-400 font-semibold font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {blog.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {blog.readTime}
                    </span>
                  </div>

                  {/* Title & Excerpt */}
                  <h4 className="font-serif text-lg font-bold text-blue-950 group-hover:text-blue-600 transition-colors leading-snug line-clamp-2">
                    {blog.title}
                  </h4>
                  <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed font-medium">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Author credit & Read link */}
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-1.5 text-gray-600 font-medium">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-blue-950 font-bold text-[10px]">
                      {blog.author.charAt(0)}
                    </div>
                    <span>{blog.author}</span>
                  </div>

                  <button
                    onClick={() => setActiveBlog(blog)}
                    className="flex items-center gap-1 text-blue-600 font-bold hover:text-blue-800 transition-colors cursor-pointer"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Explore More blogs button for homepage integration */}
        {limit && onViewFull && (
          <div id="blogs-explore-more" className="text-center pt-8">
            <button
              onClick={onViewFull}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white border border-gray-200 text-deep-blue font-extrabold text-xs tracking-wider uppercase shadow-sm hover:shadow hover:bg-slate-50 transition-all active:scale-95 cursor-pointer"
            >
              <span>Read All Travel Guides</span>
              <BookOpen className="w-4 h-4 text-ocean-blue" />
            </button>
          </div>
        )}
      </div>

      {/* FULL DETAILED BLOG ARTICLE READER DRAWER */}
      {activeBlog && (
        <div className="fixed inset-0 bg-blue-950/70 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden text-gray-800 flex flex-col relative max-h-[85vh] animate-scale-up">
            
            {/* Header Area */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-950 p-6 text-white relative">
              <button
                onClick={() => setActiveBlog(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="space-y-1">
                <span className="text-[10px] text-yellow-400 font-mono uppercase tracking-widest block font-bold">
                  {activeBlog.category} Journal
                </span>
                <h4 className="font-serif text-xl md:text-2xl font-bold leading-tight">{activeBlog.title}</h4>
                <div className="flex items-center gap-3 text-xs text-blue-200 font-mono pt-1">
                  <span>Author: {activeBlog.author}</span>
                  <span>•</span>
                  <span>Published: {activeBlog.date}</span>
                </div>
              </div>
            </div>

            {/* Scrollable Article Body content with styled markup representation */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              
              {/* Splash cover */}
              <img
                src={activeBlog.image}
                alt={activeBlog.title}
                className="w-full h-56 rounded-2xl object-cover shadow-sm select-none"
              />

              {/* Editorial content body */}
              <div className="text-gray-700 space-y-4 text-xs md:text-sm leading-relaxed prose prose-blue">
                {/* Break paragraphs dynamically */}
                {activeBlog.content.split('\n\n').map((para, idx) => {
                  if (para.startsWith('###')) {
                    return (
                      <h4 key={idx} className="font-serif text-base font-bold text-blue-950 pt-3 border-b pb-1">
                        {para.replace('###', '').trim()}
                      </h4>
                    );
                  }
                  if (para.match(/^\d+\./)) {
                    // Render simple lists representation
                    return (
                      <div key={idx} className="pl-4 space-y-1 font-medium">
                        {para.split('\n').map((li, i) => (
                          <div key={i} className="flex gap-2 items-start">
                            <span className="text-blue-600 font-bold">{i+1}.</span>
                            <span>{li.replace(/^\d+\./, '').trim()}</span>
                          </div>
                        ))}
                      </div>
                    );
                  }
                  return <p key={idx} className="font-medium">{para}</p>;
                })}
              </div>

              {/* Quality footer seal */}
              <div className="border-t border-slate-100 pt-6 flex justify-between items-center text-xs text-gray-400">
                <span>© 2026 Dosti Travels SEO Desk</span>
                <span>Category: {activeBlog.category}</span>
              </div>
            </div>

            {/* Read finished action */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
              <button
                onClick={() => setActiveBlog(null)}
                className="px-5 py-2 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs tracking-wider uppercase transition-all"
              >
                Close Reader
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
