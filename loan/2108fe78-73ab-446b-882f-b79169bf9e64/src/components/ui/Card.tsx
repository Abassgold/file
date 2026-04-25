import React from 'react';
interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}
const Card: React.FC<CardProps> = ({
  children,
  title,
  className = ''
}) => {
  return <div className={`bg-gray-800 rounded-lg shadow-md overflow-hidden ${className}`}>
      {title && <div className="border-b border-gray-700 px-4 py-3">
          <h3 className="text-lg font-medium text-gray-100">{title}</h3>
        </div>}
      <div className="p-4">{children}</div>
    </div>;
};
export default Card;