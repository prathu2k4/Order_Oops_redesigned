interface VegIndicatorProps {
  isVeg: boolean;
  size?: 'sm' | 'md';
}

export function VegIndicator({ isVeg, size = 'sm' }: VegIndicatorProps) {
  const sizeClasses = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const dotSize = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';

  return (
    <div
      className={`${sizeClasses} border-2 ${
        isVeg ? 'border-green-600' : 'border-red-700'
      } flex items-center justify-center flex-shrink-0`}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <div
        className={`${dotSize} rounded-full ${
          isVeg ? 'bg-green-600' : 'bg-red-700'
        }`}
      />
    </div>
  );
}
