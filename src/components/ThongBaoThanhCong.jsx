import React from 'react';
import { Check } from 'lucide-react';

/**
 * Component hiển thị thông báo đăng ký thành công
 * @param {boolean} visible - Hiển thị hoặc ẩn thông báo
 */
const ThongBaoThanhCong = ({ visible = false }) => {
  if (!visible) return null;

  return (
    <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-3">
      <Check className="w-5 h-5 flex-shrink-0" />
      <span className="font-medium">Đăng ký thành công</span>
    </div>
  );
};

export default ThongBaoThanhCong;