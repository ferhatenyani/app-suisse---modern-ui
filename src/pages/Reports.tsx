import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, LayoutGrid, Clock, Globe } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { dashboards } from '../data/dashboards';

export const Reports: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDashboards = dashboards.filter(
    (dashboard) =>
      dashboard.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dashboard.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Corporate Reports list: improved grid cards with hover effects, metadata badges
  return (
    <div>
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1E2E] flex items-center gap-2 sm:gap-3">
              <LayoutGrid className="w-6 h-6 sm:w-8 sm:h-8 text-[#1D4ED8] flex-shrink-0" />
              <span className="truncate">Reports</span>
            </h1>
            <p className="text-[#64748B] mt-2 text-sm sm:text-base">
              View and manage all your Power BI reports in one place
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            icon={<Plus size={18} />}
            className="w-full sm:w-auto flex-shrink-0"
          >
            New Report
          </Button>
        </div>

        {/* Search Bar */}
        <div className="max-w-md">
          <Input
            type="text"
            placeholder="Search reports by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search size={18} />}
          />
        </div>
      </div>

      {/* Results Count */}
      {searchQuery && (
        <div className="mb-4">
          <p className="text-sm text-[#64748B]">
            Found <span className="font-semibold text-[#1E1E2E]">{filteredDashboards.length}</span> report{filteredDashboards.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}

      {/* Reports Grid */}
      {filteredDashboards.length === 0 ? (
        <Card className="text-center py-16">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F8F9FB] flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-[#94A3B8]" />
            </div>
            <p className="text-[#1E1E2E] text-lg font-semibold mb-2">No reports found</p>
            <p className="text-[#64748B] text-sm">
              Try adjusting your search query or create a new report
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDashboards.map((dashboard) => (
            <Card
              key={dashboard.id}
              hover
              noPadding
              onClick={() => navigate(`/app/reports/${dashboard.id}`)}
              className="group overflow-hidden"
            >
              {/* Thumbnail */}
              <div className="aspect-video bg-gradient-to-br from-[#F8F9FB] to-[#E5E9F0] overflow-hidden relative">
                <img
                  src={dashboard.thumbnailUrl}
                  alt={dashboard.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-4">
                  <span className="text-white text-sm font-semibold">View Report →</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5">
                <h3 className="text-base sm:text-lg font-bold text-[#1E1E2E] mb-2 group-hover:text-[#1D4ED8] transition-colors line-clamp-1">
                  {dashboard.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
                  {dashboard.description}
                </p>

                {/* Metadata Footer */}
                <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-[#F1F5F9] gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#94A3B8] min-w-0">
                    <Clock size={14} className="flex-shrink-0" />
                    <span className="truncate">{formatDate(dashboard.updatedAt)}</span>
                  </div>
                  {dashboard.isPublic && (
                    <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 bg-[#D1FAE5] text-[#10B981] rounded-lg text-xs font-semibold whitespace-nowrap flex-shrink-0">
                      <Globe size={12} />
                      <span className="hidden sm:inline">Public</span>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
