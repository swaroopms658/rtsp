import React, { useState, useEffect } from 'react';
import axios from 'axios';
import OverlayItem from './OverlayItem';
import { Type, Image as ImageIcon, Trash2, X, Play, Pause, Volume2, Settings2 } from 'lucide-react';

const VideoPlayer = ({ rtspUrl }) => {
    const [overlays, setOverlays] = useState([]);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(100);
    const [selectedId, setSelectedId] = useState(null);

    const API_URL = 'http://127.0.0.1:5001';

    useEffect(() => {
        fetchOverlays();
    }, []);

    const fetchOverlays = async () => {
        try {
            const res = await axios.get(`${API_URL}/overlays`);
            setOverlays(res.data);
        } catch (err) {
            console.error("Failed to fetch overlays", err);
        }
    };

    const addOverlay = async (type) => {
        const defaultContent = type === 'text' ? 'New Text' : 'https://via.placeholder.com/150';
        const newOverlay = {
            type,
            content: defaultContent,
            position: { x: 50, y: 50 },
            size: { width: 200, height: type === 'text' ? 50 : 150 },
            style: { color: '#ffffff', fontSize: 32 }
        };

        try {
            const res = await axios.post(`${API_URL}/overlays`, newOverlay);
            const created = { ...newOverlay, id: res.data.id };
            setOverlays([...overlays, created]);
            setSelectedId(created.id);
        } catch (err) {
            console.error("Failed to create overlay", err);
        }
    };

    const updateOverlay = async (id, updatedData) => {
        setOverlays(overlays.map(o => o.id === id ? updatedData : o));
        try {
            await axios.put(`${API_URL}/overlays/${id}`, updatedData);
        } catch (err) {
            console.error("Failed to update overlay", err);
        }
    };

    const deleteOverlay = async (id) => {
        try {
            await axios.delete(`${API_URL}/overlays/${id}`);
            setOverlays(overlays.filter(o => o.id !== id));
            if (selectedId === id) setSelectedId(null);
        } catch (err) {
            console.error("Failed to delete overlay", err);
        }
    };

    const selectedOverlay = overlays.find(o => o.id === selectedId);

    return (
        <div className="flex flex-col lg:flex-row gap-6 items-start h-full">

            {/* Player Container */}
            <div className="flex-1 w-full flex flex-col gap-4">

                {/* Header / Toolbar */}
                <div className="glass-panel p-4 rounded-xl flex justify-between items-center shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                        <span className="font-semibold text-slate-200 tracking-wide">LIVE MONITOR</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg p-1">
                            <input
                                type="range"
                                min="0" max="100"
                                value={volume}
                                onChange={(e) => setVolume(e.target.value)}
                                className="w-24 h-1 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
                            />
                            <Volume2 size={16} className="text-slate-400" />
                        </div>
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className={`p-3 rounded-lg transition-all shadow-lg ${isPlaying ? 'bg-amber-500/20 text-amber-500 hover:bg-amber-500/30' : 'bg-green-500/20 text-green-500 hover:bg-green-500/30'}`}
                        >
                            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                        </button>
                    </div>
                </div>

                {/* Video Stage */}
                <div
                    className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50 group"
                    onClick={() => setSelectedId(null)}
                >
                    {isPlaying && rtspUrl ? (
                        rtspUrl === 'simulate' ? (
                            <video
                                src={`${API_URL}/video_file`}
                                className="w-full h-full object-fill"
                                autoPlay
                                loop
                                ref={(el) => {
                                    if (el) {
                                        el.volume = volume / 100;
                                        if (isPlaying && el.paused) el.play().catch(e => console.error(e));
                                        if (!isPlaying && !el.paused) el.pause();
                                    }
                                }}
                            />
                        ) : (
                            <img
                                src={`${API_URL}/video_feed?url=${encodeURIComponent(rtspUrl)}`}
                                alt="Live Stream"
                                className="w-full h-full object-fill"
                            />
                        )
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 bg-slate-900/50 backdrop-blur-sm">
                            <div className="p-6 rounded-full bg-slate-800/50 mb-4">
                                <Play size={48} className="ml-2 opacity-50" />
                            </div>
                            <p className="text-lg font-light tracking-wide">{rtspUrl ? 'Stream Paused' : 'Ready to Connect'}</p>
                        </div>
                    )}

                    {/* Overlay Layer */}
                    <div className="absolute inset-0 overflow-hidden">
                        {overlays.map(overlay => (
                            <div
                                key={overlay.id}
                                onClick={(e) => { e.stopPropagation(); setSelectedId(overlay.id); }}
                                className={selectedId === overlay.id ? "z-10 relative" : "z-0 relative"}
                            >
                                <OverlayItem
                                    overlay={overlay}
                                    onUpdate={updateOverlay}
                                    onDelete={deleteOverlay}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Floating Add Buttons (Visible on Hover of Video Area) */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                        <button
                            onClick={(e) => { e.stopPropagation(); addOverlay('text'); }}
                            className="glass-panel px-6 py-2 rounded-full hover:bg-white/10 text-white flex items-center gap-2 transition-colors shadow-lg"
                        >
                            <Type size={18} /> <span className="text-sm font-semibold">Text</span>
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); addOverlay('image'); }}
                            className="glass-panel px-6 py-2 rounded-full hover:bg-white/10 text-white flex items-center gap-2 transition-colors shadow-lg"
                        >
                            <ImageIcon size={18} /> <span className="text-sm font-semibold">Image</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Column: Properties Editor (Glass Pane) */}
            <div className={`w-full lg:w-80 glass-panel p-6 rounded-2xl shadow-xl border-l border-white/5 transition-all duration-500 ${selectedOverlay ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-50'}`}>
                <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                    <Settings2 className="text-blue-400" />
                    <h3 className="text-lg font-bold text-white tracking-wide">Inspector</h3>
                </div>

                {selectedOverlay ? (
                    <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div>
                            <label className="text-[10px] font-bold text-blue-300 uppercase tracking-wider mb-2 block">Item Type</label>
                            <div className="text-sm font-mono text-slate-300 bg-slate-900/50 px-3 py-2 rounded-lg border border-white/5 inline-block capitalize">
                                {selectedOverlay.type}
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] font-bold text-blue-300 uppercase tracking-wider mb-2 block">
                                {selectedOverlay.type === 'text' ? 'Content' : 'Image Source'}
                            </label>
                            <textarea
                                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 focus:bg-slate-900/80 transition-all text-sm resize-none"
                                rows={3}
                                value={selectedOverlay.content}
                                onChange={(e) => updateOverlay(selectedOverlay.id, { ...selectedOverlay, content: e.target.value })}
                                placeholder="Enter text..."
                            />
                        </div>

                        {selectedOverlay.type === 'text' && (
                            <>
                                <div>
                                    <label className="text-[10px] font-bold text-blue-300 uppercase tracking-wider mb-2 block">Size ({parseInt(selectedOverlay.style?.fontSize) || 32}px)</label>
                                    <input
                                        type="range"
                                        min="12" max="120"
                                        className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                        value={parseInt(selectedOverlay.style?.fontSize) || 32}
                                        onChange={(e) => updateOverlay(selectedOverlay.id, { ...selectedOverlay, style: { ...selectedOverlay.style, fontSize: parseInt(e.target.value) } })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-blue-300 uppercase tracking-wider mb-2 block">Tint</label>
                                    <div className="flex gap-2 flex-wrap">
                                        {['#ffffff', '#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7'].map(color => (
                                            <button
                                                key={color}
                                                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${selectedOverlay.style?.color === color ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
                                                style={{ backgroundColor: color }}
                                                onClick={() => updateOverlay(selectedOverlay.id, { ...selectedOverlay, style: { ...selectedOverlay.style, color } })}
                                            />
                                        ))}
                                        <input
                                            type="color"
                                            className="w-8 h-8 rounded-full bg-transparent overflow-hidden border-0 p-0 cursor-pointer"
                                            value={selectedOverlay.style?.color || '#ffffff'}
                                            onChange={(e) => updateOverlay(selectedOverlay.id, { ...selectedOverlay, style: { ...selectedOverlay.style, color: e.target.value } })}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="mt-6 pt-6 border-t border-white/5 flex flex-col gap-3">
                            <button
                                onClick={() => deleteOverlay(selectedOverlay.id)}
                                className="flex items-center justify-center gap-2 w-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 px-4 py-3 rounded-xl transition-all font-medium text-sm"
                            >
                                <Trash2 size={16} /> Remove Item
                            </button>
                            <button
                                onClick={() => setSelectedId(null)}
                                className="flex items-center justify-center gap-2 w-full text-slate-400 hover:text-white transition-colors text-xs uppercase tracking-widest font-bold"
                            >
                                <X size={12} /> Deselect
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                        <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
                            <Settings2 className="opacity-20" size={32} />
                        </div>
                        <p className="text-sm font-light text-center px-4">Select an overlay on the video to edit its properties.</p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default VideoPlayer;
