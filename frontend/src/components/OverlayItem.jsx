import React, { useState } from 'react';
import { Rnd } from 'react-rnd';
import { X, Type, Image as ImageIcon } from 'lucide-react';

const OverlayItem = ({ overlay, onUpdate, onDelete }) => {
    // Local state for smooth dragging, commit on stop
    const [position, setPosition] = useState(overlay.position);
    const [size, setSize] = useState(overlay.size);
    const [isHovered, setIsHovered] = useState(false);

    const handleDragStop = (e, d) => {
        const newPos = { x: d.x, y: d.y };
        setPosition(newPos);
        onUpdate(overlay.id, { ...overlay, position: newPos });
    };

    const handleResizeStop = (e, direction, ref, delta, position) => {
        const newSize = {
            width: ref.style.width,
            height: ref.style.height,
        };
        setSize(newSize);
        setPosition(position);
        onUpdate(overlay.id, { ...overlay, size: newSize, position });
    };

    return (
        <Rnd
            size={{ width: size.width, height: size.height }}
            position={{ x: position.x, y: position.y }}
            onDragStop={handleDragStop}
            onResizeStop={handleResizeStop}
            bounds="parent"
            className="absolute border-2 border-transparent hover:border-blue-500 group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="w-full h-full relative flex items-center justify-center overflow-hidden">
                {overlay.type === 'text' ? (
                    <span style={{
                        color: overlay.style?.color || 'white',
                        fontSize: overlay.style?.fontSize ? `${overlay.style.fontSize}px` : '20px',
                        fontWeight: 'bold',
                        textShadow: '1px 1px 2px black'
                    }}>
                        {overlay.content}
                    </span>
                ) : (
                    <img
                        src={overlay.content}
                        alt="overlay"
                        className="w-full h-full object-contain pointer-events-none"
                    />
                )}

                {/* Delete Button - Visible on Hover */}
                {isHovered && (
                    <button
                        onClick={(e) => { e.stopPropagation(); onDelete(overlay.id); }}
                        className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-md"
                    >
                        <X size={12} />
                    </button>
                )}
            </div>
        </Rnd>
    );
};

export default OverlayItem;
