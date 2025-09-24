
import React from 'react';

interface ImageDisplayProps {
    imageUrl: string | null;
    isLoading: boolean;
    error: string | null;
    prompt: string;
}

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, isLoading, error, prompt }) => {
    
    const SkeletonLoader: React.FC = () => (
        <div className="w-full aspect-square bg-slate-800 rounded-lg animate-pulse flex flex-col items-center justify-center p-4">
           <div className="w-16 h-16 text-slate-600 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
           </div>
           <p className="text-slate-500 text-center">Generating your vision...</p>
           <p className="text-slate-400 text-sm mt-2 text-center truncate w-full max-w-sm">"{prompt}"</p>
        </div>
    );

    const WelcomePlaceholder: React.FC = () => (
         <div className="w-full aspect-square bg-slate-900 border-2 border-dashed border-slate-700 rounded-lg flex flex-col items-center justify-center p-4">
            <div className="w-20 h-20 text-slate-600 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.375a6.375 6.375 0 1 1 0-12.75 6.375 6.375 0 0 1 0 12.75Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 12.75h.008v.008H12v-.008Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m12.375 8.25-1.5 1.5m0 0 1.5 1.5m-1.5-1.5h-3.375m12.75-3.093a9 9 0 1 0-12.728 0M21.563 4.437a9 9 0 1 1-12.728 0" />
                </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-400">Your AI canvas awaits</h3>
            <p className="text-slate-500 mt-1">Enter a prompt above to create an image.</p>
         </div>
    );

    if (isLoading) {
        return <SkeletonLoader />;
    }

    if (error) {
        return (
            <div className="w-full aspect-square bg-red-900/20 border border-red-500/50 rounded-lg flex flex-col items-center justify-center p-4 text-center">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-400 mb-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <h3 className="text-red-300 font-semibold text-lg">Generation Failed</h3>
                <p className="text-red-400 mt-2 text-sm max-w-md">{error}</p>
            </div>
        );
    }
    
    if (!imageUrl) {
        return <WelcomePlaceholder />;
    }

    return (
        <div className="w-full aspect-square relative group">
            <img src={imageUrl} alt={prompt || "Generated image"} className="w-full h-full object-contain rounded-lg bg-black" />
             <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a
                    href={imageUrl}
                    download={`${prompt.slice(0, 30).replace(/\s+/g, '_') || 'ai_image'}.jpg`}
                    className="bg-slate-800/70 text-white hover:bg-cyan-600 backdrop-blur-sm font-semibold py-2 px-3 rounded-md transition-colors duration-300 flex items-center gap-2"
                >
                    <DownloadIcon />
                    <span>Download</span>
                </a>
            </div>
        </div>
    );
};
