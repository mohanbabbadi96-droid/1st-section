import { ReactNode } from 'react';
import { useDrop } from 'react-dnd';

interface DropZoneProps {
  children: ReactNode;
  className?: string;
}

export function DropZone({ children, className = '' }: DropZoneProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'IMAGE',
    drop: (item: { id: string; x: number; y: number }, monitor) => {
      const offset = monitor.getClientOffset();
      const dropZoneRect = dropZoneRef.current?.getBoundingClientRect();
      
      if (offset && dropZoneRect) {
        const x = ((offset.x - dropZoneRect.left) / dropZoneRect.width) * 100;
        const y = ((offset.y - dropZoneRect.top) / dropZoneRect.height) * 100;
        return { x, y };
      }
      return { x: item.x, y: item.y };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const dropZoneRef = drop as any;

  return (
    <div
      ref={dropZoneRef}
      className={`${className} ${isOver ? 'ring-2 ring-blue-500' : ''}`}
    >
      {children}
    </div>
  );
}
