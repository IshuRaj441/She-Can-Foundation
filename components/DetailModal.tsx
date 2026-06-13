"use client";

interface DetailModalProps {
  submission: {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    subject: string;
    message: string;
    createdAt: Date;
  };
  onClose: () => void;
}

export default function DetailModal({ submission, onClose }: DetailModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Close modal"
        >
          <svg
            className="w-5 h-5 text-gray-500"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
            Submission Details
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">ID</label>
              <p className="text-gray-900 font-medium">#{submission.id}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">Name</label>
              <p className="text-gray-900 font-medium">{submission.name}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-900 font-medium">{submission.email}</p>
            </div>

            {submission.phone && (
              <div>
                <label className="text-sm font-medium text-gray-500">Phone</label>
                <p className="text-gray-900 font-medium">{submission.phone}</p>
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-gray-500">Subject</label>
              <p className="text-gray-900 font-medium">{submission.subject}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">Message</label>
              <p className="text-gray-900 whitespace-pre-wrap">{submission.message}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">Submitted At</label>
              <p className="text-gray-900 font-medium">
                {new Date(submission.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
