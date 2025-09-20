'use client';

import { useState, useMemo } from 'react';
import { Hook, HookCategory, HookType } from '@/types/hook';
import HookCard from './HookCard';
import SearchAndFilters from './SearchAndFilters';

interface HookGridProps {
  hooks: Hook[];
}

export default function HookGrid({ hooks }: HookGridProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<HookCategory[]>([]);
  const [selectedHookTypes, setSelectedHookTypes] = useState<HookType[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');

  const filteredAndSortedHooks = useMemo(() => {
    let filtered = hooks;

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        hook =>
          hook.name.toLowerCase().includes(term) ||
          hook.description.toLowerCase().includes(term) ||
          hook.author.toLowerCase().includes(term)
      );
    }

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(hook => selectedCategories.includes(hook.category));
    }

    // Filter by hook types
    if (selectedHookTypes.length > 0) {
      filtered = filtered.filter(hook =>
        selectedHookTypes.some(type => hook.hookTypes.includes(type))
      );
    }

    // Filter by languages
    if (selectedLanguages.length > 0) {
      filtered = filtered.filter(hook => selectedLanguages.includes(hook.language));
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'featured':
          if (a.featured !== b.featured) {
            return b.featured ? 1 : -1;
          }
          return (b.stars || 0) - (a.stars || 0);
        case 'stars':
          return (b.stars || 0) - (a.stars || 0);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'recent':
          if (!a.lastUpdated && !b.lastUpdated) return 0;
          if (!a.lastUpdated) return 1;
          if (!b.lastUpdated) return -1;
          return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [hooks, searchTerm, selectedCategories, selectedHookTypes, selectedLanguages, sortBy]);

  return (
    <div>
      <SearchAndFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategories={selectedCategories}
        onCategoryChange={setSelectedCategories}
        selectedHookTypes={selectedHookTypes}
        onHookTypeChange={setSelectedHookTypes}
        selectedLanguages={selectedLanguages}
        onLanguageChange={setSelectedLanguages}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredAndSortedHooks.length} of {hooks.length} hooks
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAndSortedHooks.map((hook) => (
          <HookCard key={hook.id} hook={hook} />
        ))}
      </div>

      {/* Empty state */}
      {filteredAndSortedHooks.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.467-.881-6.08-2.33M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No hooks found</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>
  );
}