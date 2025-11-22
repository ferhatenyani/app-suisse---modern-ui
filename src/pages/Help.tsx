import React from 'react';
import { Card } from '../components/ui/Card';
import { HelpCircle, Book, MessageCircle, Mail, ExternalLink } from 'lucide-react';

export const Help: React.FC = () => {
  const helpResources = [
    {
      id: 1,
      icon: <Book size={24} className="text-[#1D4ED8]" />,
      title: 'Documentation',
      description: 'Comprehensive guides and tutorials to get you started',
      link: '#',
      bgColor: 'bg-[#DBEAFE]'
    },
    {
      id: 2,
      icon: <MessageCircle size={24} className="text-[#06B6D4]" />,
      title: 'Community Forum',
      description: 'Connect with other users and share best practices',
      link: '#',
      bgColor: 'bg-[#CFFAFE]'
    },
    {
      id: 3,
      icon: <Mail size={24} className="text-[#10B981]" />,
      title: 'Contact Support',
      description: 'Get help from our dedicated support team',
      link: '#',
      bgColor: 'bg-[#D1FAE5]'
    }
  ];

  const faqs = [
    {
      question: 'How do I create a new report?',
      answer: 'Navigate to the Reports page and click the "New Report" button. Follow the wizard to configure your Power BI embed settings.'
    },
    {
      question: 'How do I invite team members?',
      answer: 'Go to the Team page and click "Invite Member". Enter their email address and assign appropriate permissions.'
    },
    {
      question: 'Can I customize report permissions?',
      answer: 'Yes, you can set view, edit, or admin permissions for each team member on individual reports.'
    },
    {
      question: 'How often is data refreshed?',
      answer: 'Data refresh frequency depends on your Power BI configuration. You can view the last refresh time on each report.'
    }
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1E2E] flex items-center gap-2 sm:gap-3">
          <HelpCircle className="w-6 h-6 sm:w-8 sm:h-8 text-[#1D4ED8] flex-shrink-0" />
          <span className="truncate">Help & Support</span>
        </h1>
        <p className="text-[#64748B] mt-2 text-sm sm:text-base">
          Find answers to your questions and get the help you need
        </p>
      </div>

      {/* Help Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {helpResources.map((resource) => (
          <Card
            key={resource.id}
            hover
            className="group cursor-pointer"
            onClick={() => window.open(resource.link, '_blank')}
          >
            <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${resource.bgColor} flex items-center justify-center mb-3 sm:mb-4`}>
              {resource.icon}
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#1E1E2E] mb-2 group-hover:text-[#1D4ED8] transition-colors flex items-center gap-2">
              <span className="truncate">{resource.title}</span>
              <ExternalLink size={14} className="text-[#94A3B8] flex-shrink-0" />
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {resource.description}
            </p>
          </Card>
        ))}
      </div>

      {/* FAQs */}
      <Card>
        <h2 className="text-lg sm:text-xl font-bold text-[#1E1E2E] mb-4 sm:mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4 sm:space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="pb-4 sm:pb-6 border-b border-[#E5E9F0] last:border-0 last:pb-0">
              <h3 className="text-sm sm:text-base font-semibold text-[#1E1E2E] mb-2">
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Contact Section */}
      <Card className="mt-6 bg-gradient-to-r from-[#DBEAFE] to-[#CFFAFE] border-[#1D4ED8]/20">
        <div className="text-center py-6 sm:py-8 px-4">
          <h3 className="text-lg sm:text-xl font-bold text-[#1E1E2E] mb-2">
            Can't find what you're looking for?
          </h3>
          <p className="text-sm sm:text-base text-[#64748B] mb-4 sm:mb-6">
            Our support team is here to help you 24/7
          </p>
          <button className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-[#1D4ED8] text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-[#1E40AF] transition-colors shadow-sm">
            <Mail size={18} className="flex-shrink-0" />
            <span>Contact Support</span>
          </button>
        </div>
      </Card>
    </div>
  );
};
