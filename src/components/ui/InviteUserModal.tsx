import React, { useState } from 'react';
import { Modal } from './Modal';
import { Input } from './Input';
import { Select } from './Select';
import { Button } from './Button';
import { Mail, UserPlus, Info } from 'lucide-react';

interface InviteUserModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InviteUserModal: React.FC<InviteUserModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('viewer');

  const handleInvite = () => {
    // Mock invite logic
    console.log('Inviting user:', { email, role });
    setEmail('');
    setRole('viewer');
    onClose();
  };

  // Corporate invite modal with enhanced styling
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Invite Team Member"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleInvite}
            disabled={!email}
            icon={<UserPlus size={16} />}
          >
            Send Invitation
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        {/* Info Banner */}
        <div className="flex items-start gap-3 p-4 bg-[#DBEAFE] rounded-xl border border-[#1D4ED8]/20">
          <Info className="w-5 h-5 text-[#1D4ED8] flex-shrink-0 mt-0.5" />
          <p className="text-sm text-[#1E1E2E]">
            The invited member will receive an email with instructions to join your team and access reports.
          </p>
        </div>

        <Input
          label="Email Address"
          type="email"
          placeholder="colleague@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<Mail size={18} />}
          helperText="Enter the work email of the team member you want to invite"
        />

        <Select
          label="Access Level"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          options={[
            { value: 'admin', label: 'Admin - Full system access and team management' },
            { value: 'editor', label: 'Editor - Can create, edit, and share reports' },
            { value: 'viewer', label: 'Viewer - Read-only access to shared reports' },
          ]}
        />
      </div>
    </Modal>
  );
};
