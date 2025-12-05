import React from "react";
import { Card, Typography } from "antd";
import { BankFilled, MobileFilled, CreditCardFilled, CarFilled, PhoneFilled, MailFilled } from "@ant-design/icons";
import "./ChinhSachThanhToan.css";

const { Title, Paragraph, Text } = Typography;

const ChinhSachThanhToan = () => {
  const zaloMethods = ["Thanh toán QR Code", "Thẻ ATM nội địa", "Thẻ Visa/Master/JCB"];

  return (
    <div className="chinhSachThanhToan">
      <div className="chinhSachThanhToanContainer">

        {/* Header */}
        <Card bordered={false} className="headerCard" bodyStyle={{ padding: 0 }}>
          <div className="headerOverlay"></div>
          <div className="headerContent">
            <Title>HƯỚNG DẪN THANH TOÁN</Title>
            <Paragraph>Hồng Sâm & Yến Sào Hàn Quốc Chính Hãng</Paragraph>
            <div className="dividerLine"></div>
            <Text className="subText">Liên Hoàng Gia – Thanh Toán An Toàn & Nhanh Chóng</Text>
          </div>
        </Card>

        {/* Main Card */}
        <Card bordered={false} className="mainCard">

          {/* 1. Chuyển khoản */}
          <div className="section">
            <div className="iconCircle"><BankFilled /></div>
            <Title level={3}>Chuyển khoản ngân hàng</Title>
            <div className="sectionContent">
              <ul>
                <li><strong>Ngân hàng:</strong> TPBank (Ngân hàng TMCP Tiên Phong)</li>
                <li><strong>Chủ tài khoản:</strong> CTY TNHH TMDV LIEN HOANG GIA</li>
                <li><strong>Số tài khoản:</strong> ***********</li>
              </ul>
              <Paragraph className="warning">
                ⚠️ Thanh toán trong 24h kể từ khi đặt hàng
              </Paragraph>
            </div>
          </div>

          {/* 2. ZaloPay */}
          <div className="section">
            <div className="iconCircle"><MobileFilled /></div>
            <Title level={3}>Thanh toán qua ZaloPay</Title>
            <div className="zaloGrid">
              {zaloMethods.map((method, i) => (
                <div key={i} className="zaloCard">
                  <CreditCardFilled className="icon" />
                  <Paragraph>{method}</Paragraph>
                </div>
              ))}
            </div>
          </div>

          {/* 3. COD */}
          <div className="section">
            <div className="iconCircle"><CarFilled /></div>
            <Title level={3}>Thanh toán khi nhận hàng (COD)</Title>
            <div className="sectionContent">
              <Paragraph>
                Áp dụng mọi đơn hàng • Đơn ≥ <strong>20.000.000đ</strong> sẽ được tư vấn riêng
              </Paragraph>
            </div>
          </div>

          {/* Contact */}
          <div className="contactRow">
            <Title level={2}>Hỗ trợ 24/7</Title>
            <div className="contactCards">
              <div className="contactCard">
                <PhoneFilled className="icon" />
                <Title level={3}>0989 360 306</Title>
                <p>Hotline tư vấn miễn phí</p>
              </div>
              <div className="contactCard">
                <MailFilled className="icon" />
                <Title level={3}>htrithanh@gmail.com</Title>
                <p>Email hỗ trợ nhanh</p>
              </div>
            </div>
          </div>

        </Card>
      </div>
    </div>
  );
};

export default ChinhSachThanhToan;
