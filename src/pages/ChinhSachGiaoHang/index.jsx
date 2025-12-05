import React from "react";
import { Card, Typography, Timeline, Divider, Row, Col } from "antd";
import { CarFilled, GiftFilled, ClockCircleFilled, SafetyCertificateFilled, PhoneFilled, MailFilled } from "@ant-design/icons";
import "./ChinhSachGiaoHang.css";

const { Title, Paragraph, Text } = Typography;

const ChinhSachGiaoHang = () => {
  return (
    <div className="chinhSachGiaoHang">
      <div className="chinhSachGiaoHangContainer">

        {/* Header cao cấp */}
        <Card bordered={false} className="headerCard" bodyStyle={{ padding: 0 }}>
          <div className="headerContent">
            <Title level={1}>CHÍNH SÁCH GIAO HÀNG TOÀN QUỐC</Title>
            <Paragraph>Hồng Sâm & Yến Sào Hàn Quốc Chính Hãng</Paragraph>
            <div className="dividerLine"></div>
            <Text className="subText">Liên Hoàng Gia – Uy Tín & Chuyên Nghiệp</Text>
          </div>
        </Card>

        {/* Timeline sang trọng */}
        <Card bordered={false} className="timelineCard" bodyStyle={{ padding: 48 }}>
          <Timeline
            mode="alternate"
            items={[
              {
                dot: <div className="timelineDot"><CarFilled /></div>,
                children: (
                  <>
                    <Title level={3}>Phạm vi giao hàng</Title>
                    <Paragraph>Toàn quốc – Mọi đơn hàng đều được giao tận tay quý khách</Paragraph>
                  </>
                )
              },
              {
                dot: <div className="timelineDot"><GiftFilled /></div>,
                children: (
                  <>
                    <Title level={3}>Miễn phí vận chuyển</Title>
                    <Paragraph><span style={{ fontWeight: 'bold', color: '#e73030' }}>100% MIỄN PHÍ</span> nội thành TP.HCM<br />Ngoại tỉnh báo giá rõ ràng trước thanh toán</Paragraph>
                  </>
                )
              },
              {
                dot: <div className="timelineDot"><ClockCircleFilled /></div>,
                children: (
                  <>
                    <Title level={3}>Thời gian nhận hàng</Title>
                    <Paragraph>Nội thành: <strong>1-2 ngày</strong> • Ngoại tỉnh: <strong>2-7 ngày</strong></Paragraph>
                  </>
                )
              },
              {
                dot: <div className="timelineDot"><SafetyCertificateFilled /></div>,
                children: (
                  <>
                    <Title level={3}>Cam kết an toàn</Title>
                    <Paragraph>Kiểm tra hàng thoải mái • Bảo hành nguyên vẹn 100% • Đóng gói cao cấp chống vỡ</Paragraph>
                  </>
                )
              }
            ]}
          />

          <Divider />

          {/* Contact sang trọng */}
          <div class="contactRow">
            <h2>Hỗ trợ 24/7</h2>
            <div class="contactGrid">
              <div class="contactCard">
                <span class="anticon">📞</span>
                <h3>0989 360 306</h3>
                <p>Hotline tư vấn miễn phí</p>
              </div>
              <div class="contactCard">
                <span class="anticon">✉️</span>
                <h3>htrithanh@gmail.com</h3>
                <p>Email hỗ trợ nhanh</p>
              </div>
            </div>
          </div>

        </Card>

      </div>
    </div>
  );
};

export default ChinhSachGiaoHang;
