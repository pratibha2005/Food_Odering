import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange
}) => {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {/* All Categories Button */}
      <button
        onClick={() => onCategoryChange('All')}
        className={`px-6 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 ${
          selectedCategory === 'All'
            ? 'bg-[#A60A3D] text-white shadow-lg'
            : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
        }`}
      >
        All Categories
      </button>

      {/* Dynamic Category Buttons */}
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-2 rounded-full font-medium transition-all duration-200 transform hover:scale-105 ${
            selectedCategory === category
              ? 'bg-[#A60A3D] text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
