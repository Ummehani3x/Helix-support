

"use client";

import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface EscalationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export const EscalationModal = ({ isOpen, onClose, onConfirm }: EscalationModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-rose-100 rounded-full">
                        <AlertTriangle className="text-rose-600" size={24} />
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={20} />
                    </button>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">Escalate to Human Agent?</h3>
                <p className="text-gray-600 text-sm mb-6">
                    The AI confidence is low. This will flag the conversation for immediate review by a senior support specialist.
                </p>

                <div className="flex space-x-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 font-medium transition-colors shadow-sm"
                    >
                        Escalate Ticket
                    </button>
                </div>
            </div>
        </div>
    );
};
