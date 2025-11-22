import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  itemName?: string;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Deletion',
  message = 'Are you sure you want to delete this item? This action cannot be undone.',
  itemName,
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  // Corporate delete confirmation modal with warning styling
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            icon={<Trash2 size={16} />}
          >
            Delete Permanently
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        {/* Warning Banner */}
        <div className="flex items-start gap-3 p-4 bg-[#FEE2E2] rounded-xl border border-[#EF4444]/20">
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="text-[#EF4444]" size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1E1E2E] mb-1">
              This action cannot be undone
            </p>
            <p className="text-sm text-[#64748B]">
              {message}
            </p>
          </div>
        </div>

        {itemName && (
          <div className="p-4 bg-[#F8F9FB] rounded-xl border border-[#E5E9F0]">
            <p className="text-sm text-[#64748B] mb-1">You are about to delete:</p>
            <p className="text-base font-semibold text-[#1E1E2E]">{itemName}</p>
          </div>
        )}
      </div>
    </Modal>
  );
};
