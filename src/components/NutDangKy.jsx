import React from 'react';

/**
 * Component nút đăng ký ca trực
 * @param {Function} onClick - Callback khi bấm nút
 */
const NutDangKy = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
    >
      Đăng ký ca Thứ Tư 18:00
    </button>
  );
};

export default NutDangKy;