import React, { useState, useEffect, useCallback } from 'react';
import { AspectRatio, ImageStyle, ImageHistoryItem } from './types';
import { generateImage } from './services/geminiService';
import { PromptForm } from './components/PromptForm';
import { ImageDisplay } from './components/ImageDisplay';
import { HistoryGrid } from './components/HistoryGrid';

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.SQUARE);
    const [imageStyle, setImageStyle] = useState<ImageStyle>(ImageStyle.CINEMATIC);
    
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const [history, setHistory] = useState<ImageHistoryItem[]>([]);
    const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);

    useEffect(() => {
        try {
            const storedHistory = localStorage.getItem('imageHistory');
            if (storedHistory) {
                setHistory(JSON.parse(storedHistory));
            }
        } catch (e) {
            console.error("Failed to load history from localStorage", e);
        }
    }, []);

    const saveHistory = (newHistory: ImageHistoryItem[]) => {
        try {
            localStorage.setItem('imageHistory', JSON.stringify(newHistory));
        } catch(e) {
            console.error("Failed to save history to localStorage", e);
        }
    };

    const handleGenerate = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setGeneratedImageUrl(null);
        setSelectedHistoryId(null); // Deselect history item when generating new image

        let finalPrompt = prompt;
        if (imageStyle !== ImageStyle.NONE) {
            finalPrompt = `${imageStyle} style, ${prompt}`;
        }

        try {
            const imageUrl = await generateImage(finalPrompt, aspectRatio);
            setGeneratedImageUrl(imageUrl);

            const newHistoryItem: ImageHistoryItem = {
                id: new Date().toISOString(),
                prompt: prompt, // Save original prompt without style prefix
                imageUrl: imageUrl,
                settings: { aspectRatio, style: imageStyle },
            };

            setHistory(prevHistory => {
                const updatedHistory = [newHistoryItem, ...prevHistory];
                saveHistory(updatedHistory);
                return updatedHistory;
            });

        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
        } finally {
            setIsLoading(false);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [prompt, aspectRatio, imageStyle]);

    const handleDeleteHistoryItem = (id: string) => {
        const wasSelected = selectedHistoryId === id;

        setHistory(prevHistory => {
            const updatedHistory = prevHistory.filter(item => item.id !== id);
            saveHistory(updatedHistory);
            return updatedHistory;
        });

        if (wasSelected) {
            setSelectedHistoryId(null);
            setPrompt('');
            setGeneratedImageUrl(null);
            setError(null);
            setAspectRatio(AspectRatio.SQUARE);
            setImageStyle(ImageStyle.CINEMATIC);
        }
    };

    const handleSelectHistoryItem = (id: string) => {
        if (id === selectedHistoryId) {
            setSelectedHistoryId(null);
            setPrompt('');
            setGeneratedImageUrl(null);
            setError(null);
            setAspectRatio(AspectRatio.SQUARE);
            setImageStyle(ImageStyle.CINEMATIC);
            return;
        }

        const selectedItem = history.find(item => item.id === id);
        if (selectedItem) {
            setPrompt(selectedItem.prompt);
            setAspectRatio(selectedItem.settings.aspectRatio);
            setImageStyle(selectedItem.settings.style);
            setGeneratedImageUrl(selectedItem.imageUrl);
            setSelectedHistoryId(id);
            setIsLoading(false);
            setError(null);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
            <header className="py-4 px-8 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
                    AI Image Generator
                </h1>
            </header>
            
            <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <div className="space-y-6">
                        <PromptForm
                            prompt={prompt}
                            setPrompt={setPrompt}
                            aspectRatio={aspectRatio}
                            setAspectRatio={setAspectRatio}
                            imageStyle={imageStyle}
                            setImageStyle={setImageStyle}
                            isLoading={isLoading}
                            onSubmit={handleGenerate}
                        />
                    </div>
                    <div>
                        <ImageDisplay
                            imageUrl={generatedImageUrl}
                            isLoading={isLoading}
                            error={error}
                            prompt={prompt}
                        />
                    </div>
                </div>

                <HistoryGrid
                    history={history}
                    onDelete={handleDeleteHistoryItem}
                    onSelect={handleSelectHistoryItem}
                    selectedId={selectedHistoryId}
                />
            </main>
        </div>
    );
};

export default App;