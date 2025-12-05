import React from "react";
import { Card, Typography } from "antd";
import { PhoneFilled, MailFilled } from "@ant-design/icons";
import "./ChinhSachDoiTra.css";

const { Title, Paragraph, Text } = Typography;

const ChinhSachDoiTra = () => {
  return (
    <div className="chinhSachDoiTra">
      <div className="container">

        {/* Header */}
        <Card bordered={false} className="headerCard">
          <div className="headerContent">
            <Title>Chính Sách Đổi Trả & Hoàn Tiền</Title>
            <Paragraph className="date">Ngày đăng: 23/04/2021 08:25 AM</Paragraph>
            <Text className="subText">Cửa Hàng Hồng Sâm Yến Sào Hàn Quốc</Text>
          </div>
        </Card>

        {/* Sections */}
        <Card bordered={false} className="mainCard">

          {/* 1. Kiểm tra hàng */}
          <div className="section">
            <Title level={3}>1. Chính sách kiểm hàng</Title>
            <div className="sectionContent">
              <Paragraph className="sectionSubtitle">CHÍNH SÁCH KIỂM TRA HÀNG</Paragraph>
              <ul>
                <li>Kiểm hàng là thực hiện các công việc kiểm tra và so sánh sản phẩm/hàng hóa nhận được với đơn hàng khách yêu cầu.</li>
                <li>Thời điểm kiểm hàng:
                  <ul>
                    <li>Liên Hoàng Gia chấp nhận khách đồng kiểm với nhân viên giao hàng.</li>
                    <li>Sau khi nhận hàng, khách kiểm lại phát hiện sai có thể liên hệ CSKH. Nên quay video lúc mở thùng hàng.</li>
                  </ul>
                </li>
                <li>Phạm vi kiểm tra hàng hóa:
                  <ul>
                    <li>Đối chiếu sản phẩm thực nhận với đơn hàng theo các tiêu chí: ảnh mẫu, mã sản phẩm, kích thước, màu sắc, chất liệu…</li>
                    <li>Không mở hộp sản phẩm có tem niêm phong.</li>
                    <li>Không cào mã sản phẩm tích điểm, đổi quà.</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          {/* 2. Trường hợp được đổi trả */}
          <div className="section">
            <Title level={3}>2. Trường hợp được đổi trả</Title>
            <div className="sectionContent">
              <Paragraph>Quý khách được quyền kiểm tra và trả hàng khi phát hiện:</Paragraph>
              <ul>
                <li>Sản phẩm lỗi do nhà sản xuất: chảy nước, biến đổi màu, đổi mùi,…</li>
                <li>Hàng giả, hàng nhái không quét được mã QR</li>
                <li>Hàng không đúng chủng loại, mẫu mã, số lượng, hoặc lỗi vận chuyển: rách bao bì, bể vỡ…</li>
                <li>Hết hạn sử dụng</li>
              </ul>
              <Paragraph className="warning">
                *Lưu ý: Nếu không kiểm tra cùng nhân viên vận chuyển, quay video lúc mở gói hàng để làm bằng chứng.
              </Paragraph>
              <Paragraph>Điều kiện và quy định đổi trả:</Paragraph>
              <ul>
                <li>Cung cấp giấy tờ, hình ảnh, video chứng minh.</li>
                <li>Đổi mới miễn phí trong 2 ngày đầu.</li>
                <li>Sản phẩm còn đầy đủ tem mác, hóa đơn, nguyên vẹn, chưa sử dụng.</li>
                <li>Thông báo đổi trả trong vòng 48 giờ kể từ khi nhận hàng.</li>
                <li>Địa điểm: trực tiếp cửa hàng hoặc bưu điện.</li>
              </ul>
            </div>
          </div>

          {/* 3. Trường hợp không áp dụng */}
          <div className="section">
            <Title level={3}>3. Trường hợp không áp dụng đổi trả</Title>
            <div className="sectionContent">
              <ul>
                <li>Sản phẩm quà tặng hoặc trong chương trình giảm giá đặc biệt.</li>
                <li>Sản phẩm đã bóc tem, đã sử dụng nhưng không lỗi.</li>
                <li>Bao bì, vỏ hộp hư hỏng do khách hàng.</li>
                <li>Sản phẩm không mua từ Liên Hoàng Gia.</li>
              </ul>
              <Paragraph>Mọi thắc mắc vui lòng liên hệ CSKH:</Paragraph>
              <ul>
                <li>Địa chỉ: Số 764A Hồng Bàng, P.1, Q.11, TP HCM</li>
                <li>Email: htrithanh@gmail.com</li>
                <li>Điện thoại: 0989.360.306</li>
                <li>Thời gian làm việc: 9h00-17h00 Thứ 2-Thứ 6</li>
              </ul>
            </div>
          </div>

          {/* 4. Phân định trách nhiệm */}
          <div className="section">
            <Title level={3}>4. Phân định trách nhiệm của bên cung ứng dịch vụ vận chuyển</Title>
            <div className="sectionContent">
              <Paragraph className="sectionSubtitle">Nghĩa vụ bên vận chuyển</Paragraph>
              <ul>
                <li>Bảo đảm vận chuyển tài sản đầy đủ, an toàn, đúng thời hạn.</li>
                <li>Giao tài sản cho người có quyền nhận.</li>
                <li>Chịu chi phí vận chuyển trừ khi có thỏa thuận khác.</li>
                <li>Mua bảo hiểm trách nhiệm dân sự.</li>
                <li>Bồi thường thiệt hại nếu để mất/hư hỏng tài sản.</li>
              </ul>
              <Paragraph className="sectionSubtitle">Quyền bên vận chuyển</Paragraph>
              <ul>
                <li>Kiểm tra tính xác thực của tài sản và vận đơn.</li>
                <li>Từ chối vận chuyển tài sản không đúng thỏa thuận.</li>
                <li>Yêu cầu thanh toán cước phí đúng hạn.</li>
                <li>Từ chối vận chuyển hàng cấm hoặc nguy hiểm.</li>
              </ul>
              <Paragraph className="sectionSubtitle">Nghĩa vụ bên thuê vận chuyển</Paragraph>
              <ul>
                <li>Trả đủ cước phí đúng thời hạn.</li>
                <li>Cung cấp thông tin để bảo đảm an toàn tài sản.</li>
                <li>Trông coi tài sản trên đường vận chuyển.</li>
              </ul>
              <Paragraph className="sectionSubtitle">Quyền bên thuê vận chuyển</Paragraph>
              <ul>
                <li>Yêu cầu vận chuyển đến đúng địa điểm, thời điểm thỏa thuận.</li>
                <li>Trực tiếp hoặc chỉ định người nhận lại tài sản.</li>
              </ul>
              <Paragraph className="sectionSubtitle">Trách nhiệm bồi thường thiệt hại</Paragraph>
              <ul>
                <li>Bồi thường thiệt hại nếu mất/hư hỏng do lỗi vận chuyển hoặc người thứ ba.</li>
                <li>Không chịu trách nhiệm trong trường hợp bất khả kháng trừ khi pháp luật quy định khác.</li>
              </ul>
            </div>
          </div>

          {/* Contact Card */}
          <div className="contactRow">
            <Title level={2}>Liên Hệ Hỗ Trợ</Title>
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

export default ChinhSachDoiTra;
