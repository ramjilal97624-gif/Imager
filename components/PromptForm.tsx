
import React from 'react';
import { AspectRatio, ImageStyle } from '../types';

interface PromptFormProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    aspectRatio: AspectRatio;
    setAspectRatio: (ratio: AspectRatio) => void;
    imageStyle: ImageStyle;
    setImageStyle: (style: ImageStyle) => void;
    isLoading: boolean;
    onSubmit: () => void;
}

const AspectRatioIcon: React.FC<{ ratio: AspectRatio }> = ({ ratio }) => {
    const styles = {
        "1:1": { width: '20px', height: '20px' },
        "16:9": { width: '28px', height: '16px' },
        "9:16": { width: '16px', height: '28px' },
        "4:3": { width: '24px', height: '18px' },
        "3:4": { width: '18px', height: '24px' },
    };
    return <div style={styles[ratio]} className="border-2 border-current rounded-sm flex-shrink-0"></div>;
};

export const PromptForm: React.FC<PromptFormProps> = ({
    prompt,
    setPrompt,
    aspectRatio,
    setAspectRatio,
    imageStyle,
    setImageStyle,
    isLoading,
    onSubmit,
}) => {
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;
        onSubmit();
    };

    return (
        <form onSubmit={handleFormSubmit} className="space-y-6">
            <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-cyan-200 mb-2">
                    Enter your prompt
                </label>
                <div className="relative">
                    <textarea
                        id="prompt"
                        rows={4}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., A cinematic shot of a raccoon astronaut on a neon-lit alien planet"
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-4 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="absolute bottom-3 right-3 bg-cyan-600 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-500 disabled:bg-slate-700 disabled:cursor-not-allowed transition-colors duration-300 flex items-center gap-2"
                    >
                        {isLoading ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                            </svg>
                        )}
                        <span>{isLoading ? 'Generating...' : 'Generate'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-cyan-200 mb-2">Aspect Ratio</label>
                    <div className="grid grid-cols-5 gap-2">
                        {Object.values(AspectRatio).map((ratio) => (
                            <button
                                key={ratio}
                                type="button"
                                onClick={() => setAspectRatio(ratio)}
                                disabled={isLoading}
                                className={`p-2 border-2 rounded-lg flex flex-col items-center justify-center gap-1.5 transition-colors duration-200 ${
                                    aspectRatio === ratio ? 'border-cyan-500 text-cyan-400 bg-slate-700' : 'border-slate-600 text-gray-400 hover:border-slate-500 hover:text-gray-200'
                                } disabled:opacity-50`}
                            >
                                <AspectRatioIcon ratio={ratio} />
                                <span className="text-xs font-mono">{ratio}</span>
                            </button>
                        ))}
                    </div>
                </div>
                 <div>
                    <label className="block text-sm font-medium text-cyan-200 mb-2">Image Style</label>
                    <select
                        value={imageStyle}
                        onChange={(e) => setImageStyle(e.target.value as ImageStyle)}
                        disabled={isLoading}
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2.5 text-gray-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 disabled:opacity-50"
                    >
                        {Object.values(ImageStyle).map((style) => (
                            <option key={style} value={style}>{style}</option>
                        ))}
                    </select>
                </div>
            </div>
        </form>
    );
};
