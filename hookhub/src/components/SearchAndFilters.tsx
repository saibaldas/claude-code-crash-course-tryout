'use client';

import { useState } from 'react';
import { HookCategory, HookType } from '@/types/hook';

interface SearchAndFiltersProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategories: HookCategory[];
  onCategoryChange: (categories: HookCategory[]) => void;
  selectedHookTypes: HookType[];
  onHookTypeChange: (types: HookType[]) => void;
  selectedLanguages: string[];
  onLanguageChange: (languages: string[]) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const languages = ['Python', 'JavaScript', 'TypeScript', 'PHP', 'Go', 'Rust', 'Java'];

export default function SearchAndFilters({
  searchTerm,
  onSearchChange,
  selectedCategories,
  onCategoryChange,
  selectedHookTypes,
  onHookTypeChange,
  selectedLanguages,
  onLanguageChange,
  sortBy,
  onSortChange,
}: SearchAndFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  const handleCategoryToggle = (category: HookCategory) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const handleHookTypeToggle = (hookType: HookType) => {
    if (selectedHookTypes.includes(hookType)) {
      onHookTypeChange(selectedHookTypes.filter(t => t !== hookType));
    } else {
      onHookTypeChange([...selectedHookTypes, hookType]);
    }
  };

  const handleLanguageToggle = (language: string) => {
    if (selectedLanguages.includes(language)) {
      onLanguageChange(selectedLanguages.filter(l => l !== language));
    } else {
      onLanguageChange([...selectedLanguages, language]);
    }
  };

  return (
    <div className="mb-8">
      {/* Search bar and filter toggle */}
      <div className="flex flex-col sm:flex-row gap-4 mb-4">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search hooks by name or description..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white"
          >
            <option value="featured">Featured First</option>
            <option value="stars">Most Stars</option>
            <option value="name">Alphabetical</option>
            <option value="recent">Recently Updated</option>
          </select>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 sm:hidden"
          >
            Filters
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className={`space-y-4 ${showFilters ? 'block' : 'hidden'} sm:block`}>
        {/* Categories */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Categories</h3>
          <div className="flex flex-wrap gap-2">
            {Object.values(HookCategory).map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryToggle(category)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                  selectedCategories.includes(category)
                    ? 'bg-blue-100 border-blue-300 text-blue-800 dark:bg-blue-900 dark:border-blue-700 dark:text-blue-200'
                    : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Hook Types */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Hook Types</h3>
          <div className="flex flex-wrap gap-2">
            {Object.values(HookType).map((hookType) => (
              <button
                key={hookType}
                onClick={() => handleHookTypeToggle(hookType)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                  selectedHookTypes.includes(hookType)
                    ? 'bg-green-100 border-green-300 text-green-800 dark:bg-green-900 dark:border-green-700 dark:text-green-200'
                    : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {hookType}
              </button>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div>
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Languages</h3>
          <div className="flex flex-wrap gap-2">
            {languages.map((language) => (
              <button
                key={language}
                onClick={() => handleLanguageToggle(language)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                  selectedLanguages.includes(language)
                    ? 'bg-purple-100 border-purple-300 text-purple-800 dark:bg-purple-900 dark:border-purple-700 dark:text-purple-200'
                    : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {language}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}