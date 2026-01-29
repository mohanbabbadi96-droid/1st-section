import { useRef, useState } from 'react';
import { useDrag } from 'react-dnd';
import { Edit2, X } from 'lucide-react';

interface DraggableImageProps {
  id: string;
  src: string;
  alt: string;
  initialX: number;
  initialY: number;
  size?: number;
  onUpdatePosition?: (id: string, x: number, y: number) => void;
  onUpdateImage?: (id: string, newSrc: string) => void;
  onRemove?: (id: string) => void;
}

export function DraggableImage({
  id,
  src,
  alt,
  initialX,
  initialY,
  size = 80,
  onUpdatePosition,
  onUpdateImage,
  onRemove,
}: DraggableImageProps) {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isEditing, setIsEditing] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState(src);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'IMAGE',
    item: { id, ...position },
    end: (item, monitor) => {
      const dropResult = monitor.getDropResult<{ x: number; y: number }>();
      if (item && dropResult) {
        const newPos = {
          x: dropResult.x,
          y: dropResult.y,
        };
        setPosition(newPos);
        onUpdatePosition?.(id, newPos.x, newPos.y);
      }
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setNewImageUrl(result);
        onUpdateImage?.(id, result);
        setIsEditing(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = () => {
    onUpdateImage?.(id, newImageUrl);
    setIsEditing(false);
  };

  return (
    <>
      <div
        ref={drag}
        className="absolute cursor-move group"
        style={{
          left: `${position.x}%`,
          top: `${position.y}%`,
          opacity: isDragging ? 0.5 : 1,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="relative">
          <img
            src={src}
            alt={alt}
            className="rounded-full border-4 border-white shadow-lg object-cover"
            style={{ width: size, height: size }}
          />
          <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white p-1.5 rounded-full shadow-md"
              title="Edit image"
            >
              <Edit2 className="w-3 h-3" />
            </button>
            <button
              onClick={() => onRemove?.(id)}
              className="bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full shadow-md"
              title="Remove image"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Edit Image</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Image URL</label>
                <input
                  type="text"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="Enter image URL"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Or Upload File</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUrlSubmit}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
