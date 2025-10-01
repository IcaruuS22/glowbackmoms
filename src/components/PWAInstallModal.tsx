import React from 'react';
import { X, Download } from 'lucide-react';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PWAInstallModal: React.FC<PWAInstallModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            Follow the tutorial below to add the app to your home screen
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:from-blue-700 hover:to-indigo-700 transition-all">
            <Download className="h-5 w-5" />
            <span>Install Now</span>
          </button>

          <div className="space-y-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">iPhone (Safari)</h3>
                  <span className="text-xs text-blue-600 font-semibold bg-blue-100 px-2 py-0.5 rounded">iOS</span>
                </div>
              </div>
              <ol className="space-y-3 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xs">1</span>
                  <span className="text-gray-700 pt-0.5">
                    Tap the button <span className="font-semibold">sharing</span> <svg className="inline h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg> at the bottom of the browser.
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xs">2</span>
                  <span className="text-gray-700 pt-0.5">
                    Scroll and tap <span className="font-semibold text-blue-600">"Add to Home Screen"</span>
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xs">3</span>
                  <span className="text-gray-700 pt-0.5">
                    Enter the name of the app and tap <span className="font-semibold">"Add"</span>
                  </span>
                </li>
              </ol>
            </div>

            <div className="bg-green-50 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.523 15.341c-.538-.638-.818-1.447-.818-2.341 0-1.872 1.368-3.43 3.182-3.73V9c0-4.418-3.582-8-8-8S4 4.582 4 9v.27c1.814.3 3.182 1.858 3.182 3.73 0 .894-.28 1.703-.818 2.341l-1.364 1.619V18h14v-1.04l-1.477-1.619zM12 23c1.105 0 2-.895 2-2h-4c0 1.105.895 2 2 2z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Android (Chrome)</h3>
                  <span className="text-xs text-green-600 font-semibold bg-green-100 px-2 py-0.5 rounded">Android</span>
                </div>
              </div>
              <ol className="space-y-3 text-sm">
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xs">1</span>
                  <span className="text-gray-700 pt-0.5">
                    Tap the three dots (<span className="font-bold">⋮</span>) in the upper right corner
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xs">2</span>
                  <span className="text-gray-700 pt-0.5">
                    Tap <span className="font-semibold text-green-600">"Add to home screen"</span> and confirm
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-xs">3</span>
                  <span className="text-gray-700 pt-0.5">
                    That's it! The MiniApp will appear as an icon on your screen.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PWAInstallModal;
