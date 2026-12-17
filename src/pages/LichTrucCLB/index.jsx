import React, { useState } from 'react';

const LichTrucCLB = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleRegister = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Đăng ký lịch trực CLB
      </h1>

      {/* Ca trực mẫu: Thứ Tư 18:00-20:00 */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-700">Thứ Tư</h2>
            <p className="text-gray-600">18:00 - 20:00</p>
          </div>
          <button
            onClick={handleRegister}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Đăng ký ca Thứ Tư 18:00
          </button>
        </div>
      </div>

      {/* Thông báo đăng ký thành công */}
      {showSuccess && (
        <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          Đăng ký thành công
        </div>
      )}
    </div>
  );
};

export default LichTrucCLB;