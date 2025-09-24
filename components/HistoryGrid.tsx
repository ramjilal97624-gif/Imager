import React from 'react';
import { ImageHistoryItem } from '../types';

interface HistoryGridProps {
    history: ImageHistoryItem[];
    onDelete: (id: string) => void;
    onSelect: (id: string) => void;
    selectedId: string | null;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const DeleteIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
);

export const HistoryGrid: React.FC<HistoryGridProps> = ({ history, onDelete, onSelect, selectedId }) => {
    if (history.length === 0) {
        return null; // Don't render anything if there's no history
    }

    return (
        <div className="mt-12">
            <h2 className="text-xl font-bold text-cyan-200 mb-4">Your Creations</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {history.map((item) => (
                    <div
                        key={item.id}
                        className="relative aspect-square group cursor-pointer"
                        onClick={() => onSelect(item.id)}
                    >
                        <img
                            src={item.imageUrl}
                            alt={item.prompt}
                            className={`w-full h-full object-cover rounded-lg transition-all duration-300 ${selectedId === item.id ? 'ring-4 ring-cyan-500' : 'ring-2 ring-transparent'}`}
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center p-2">
                             <p className="text-white text-xs text-center line-clamp-3">{item.prompt}</p>
                        </div>
                       {selectedId === item.id && (
                            <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center gap-4 transition-opacity duration-300">
                                <a
                                    href={item.imageUrl}
                                    download={`${item.prompt.slice(0, 30).replace(/\s+/g, '_') || 'ai_image'}.jpg`}
                                    onClick={(e) => e.stopPropagation()} // Prevent re-triggering the parent onClick
                                    className="bg-slate-700 text-white p-3 rounded-full hover:bg-cyan-600 transition-colors"
                                    title="Download"
                                >
                                    <DownloadIcon />
                                </a>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDelete(item.id);
                                    }}
                                    className="bg-slate-700 text-white p-3 rounded-full hover:bg-red-600 transition-colors"
                                    title="Delete"
                                >
                                    <DeleteIcon />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};