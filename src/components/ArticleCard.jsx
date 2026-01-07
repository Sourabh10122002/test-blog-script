import React from 'react';
import { Calendar, User, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const ArticleCard = ({ article, onClick }) => {
    const isEnhanced = article.source === 'BeyondChats+AI';

    // Format date
    const date = new Date(article.publishedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div
            onClick={onClick}
            className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1 cursor-pointer"
        >
            <div className="p-6 flex flex-col flex-grow relative">
                <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded-md ${isEnhanced ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'}`}>
                        {article.source}
                    </span>
                    {isEnhanced && (
                        <span className="flex items-center gap-1 text-[10px] bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-2 py-1 rounded-full shadow-sm">
                            <Sparkles className="w-3 h-3" /> AI
                        </span>
                    )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                    {article.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                    {article.description || article.content.substring(0, 150) + "..."}
                </p>

                {/* Sources Section */}
                {article.references && article.references.length > 0 && (
                    <div className="mb-4 pt-3 border-t border-gray-50">
                        <p className="text-xs font-semibold text-gray-500 mb-2">Sources:</p>
                        <div className="flex flex-wrap gap-2">
                            {article.references.map((ref, idx) => (
                                <a
                                    key={idx}
                                    href={ref.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[10px] bg-gray-100 hover:bg-gray-200 text-gray-600 px-2 py-1 rounded transition-colors truncate max-w-[150px]"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {ref.title || new URL(ref.url).hostname}
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                <div className="pt-4 border-t border-gray-50 mt-auto flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <User className="w-3 h-3" />
                            {article.author}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <Calendar className="w-3 h-3" />
                            {date}
                        </div>
                    </div>

                    <Link
                        to={`/article/${article._id}`}
                        className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300"
                        title="Read Article"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ArticleCard;
