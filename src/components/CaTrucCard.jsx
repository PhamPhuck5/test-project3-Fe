import React from 'react';

/**
 * Component hiển thị thông tin ca trực
 * @param {string} ngay - Ngày trực (ví dụ: "Thứ Tư")
 * @param {string} gioBatDau - Giờ bắt đầu (ví dụ: "18:00")
 * @param {string} gioKetThuc - Giờ kết thúc (ví dụ: "20:00")
 * @param {Function} onRegister - Callback khi bấm nút đăng ký
 */
const CaTrucCard = ({ ngay, gioBatDau, gioKetThuc, onRegister }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-700">{ngay}</h2>
          <p className="text-gray-600">{gioBatDau} - {gioKetThuc}</p>
        </div>
        {onRegister && (
          <button
            onClick={onRegister}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Đăng ký ca {ngay} {gioBatDau}
          </button>
        )}
      </div>
    </div>
  );
};

export default CaTrucCard;