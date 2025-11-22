import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Download, Settings, Maximize2, RefreshCw, BarChart3 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { dashboards } from '../data/dashboards';

export const DashboardViewer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const dashboard = dashboards.find((d) => d.id === id);

  if (!dashboard) {
    return (
      <div>
        <Card className="text-center py-16">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-[#FEE2E2] flex items-center justify-center mb-4">
              <BarChart3 className="w-8 h-8 text-[#EF4444]" />
            </div>
            <p className="text-[#1E1E2E] text-lg font-semibold mb-2">Report not found</p>
            <p className="text-[#64748B] text-sm mb-6">
              The report you're looking for doesn't exist or has been removed
            </p>
            <Button
              variant="primary"
              onClick={() => navigate('/app/dashboards')}
              icon={<ArrowLeft size={18} />}
            >
              Back to Reports
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Corporate Report Viewer: toolbar with actions + Power BI embed container
  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="bg-white rounded-2xl shadow-card p-6 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Left: Title and Back */}
          <div className="flex-1">
            <button
              onClick={() => navigate('/app/dashboards')}
              className="flex items-center gap-2 text-[#64748B] hover:text-[#1D4ED8] transition-colors mb-3 group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
              <span className="font-semibold text-sm">Back to Reports</span>
            </button>
            <h1 className="text-2xl font-bold text-[#1E1E2E] mb-1">{dashboard.title}</h1>
            <p className="text-[#64748B] text-sm">{dashboard.description}</p>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              icon={<RefreshCw size={16} />}
              onClick={() => console.log('Refresh report')}
            >
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={<Maximize2 size={16} />}
              onClick={() => console.log('Fullscreen')}
            >
              Fullscreen
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={<Share2 size={16} />}
              onClick={() => console.log('Share report')}
            >
              Share
            </Button>
            <Button
              variant="outline"
              size="sm"
              icon={<Download size={16} />}
              onClick={() => console.log('Export report')}
            >
              Export
            </Button>
            <Button
              variant="secondary"
              size="sm"
              icon={<Settings size={16} />}
              onClick={() => console.log('Report settings')}
            >
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Power BI Embed Container */}
      <Card className="flex-1 flex flex-col min-h-0" noPadding>
        <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-[#F8F9FB] to-white p-8 rounded-2xl">
          {/* Placeholder for Power BI embed - w-full h-full for responsive iframe */}
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-2xl border-2 border-dashed border-[#E5E9F0] flex items-center justify-center shadow-sm">
                <BarChart3 className="w-12 h-12 text-[#1D4ED8]" />
              </div>
              <h2 className="text-2xl font-bold text-[#1E1E2E] mb-3">
                Power BI Report Container
              </h2>
              <p className="text-[#64748B] mb-6 leading-relaxed">
                This is a placeholder for your Power BI embedded report.
                The iframe will be inserted here with w-full and h-[80vh] md:h-[90vh] classes for responsive display.
              </p>
              <div className="bg-[#DBEAFE] border border-[#1D4ED8]/20 rounded-xl p-4 text-left">
                <p className="text-sm text-[#1E1E2E] font-semibold mb-2">Integration Example:</p>
                <code className="text-xs text-[#64748B] block">
                  {`<iframe`}<br />
                  {`  src="YOUR_POWERBI_EMBED_URL"`}<br />
                  {`  className="w-full h-[80vh] md:h-[90vh] rounded-xl"`}<br />
                  {`  frameBorder="0"`}<br />
                  {`  allowFullScreen`}<br />
                  {`/>`}
                </code>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
