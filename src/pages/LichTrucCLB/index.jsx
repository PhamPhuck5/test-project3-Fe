import React, { useState } from 'react';
import CaTrucCard from '../../components/CaTrucCard';
import ThongBaoThanhCong from '../../components/ThongBaoThanhCong';

const LichTrucCLB = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleRegister = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Dữ liệu mẫu ca trực
  const caTruc = {
    ngay: 'Thứ Tư',
    gioBatDau: '18:00',
    gioKetThuc: '20:00',
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Đăng ký lịch trực CLB
      </h1>

      {/* Ca trực mẫu: Thứ Tư 18:00-20:00 */}
      <CaTrucCard
        ngay={caTruc.ngay}
        gioBatDau={caTruc.gioBatDau}
        gioKetThuc={caTruc.gioKetThuc}
        onRegister={handleRegister}
      />

      {/* Thông báo đăng ký thành công */}
      <ThongBaoThanhCong visible={showSuccess} />
    </div>
  );
};

export default LichTrucCLB;