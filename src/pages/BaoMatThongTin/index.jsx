import React from "react";
import { Card, Typography } from "antd";
import "./ChinhSachBaoMat.css";

const { Title, Paragraph, Text } = Typography;

const ChinhSachBaoMat = () => {
  const sections = [
    { title: "1. Sự Chấp Thuận", content: "Bằng việc trao cho chúng tôi thông tin cá nhân của bạn, bạn đồng ý thông tin cá nhân của bạn sẽ được thu thập, sử dụng như nêu trong Chính Sách này..." },
    { title: "2. Mục Đích Thu Thập", content: "Chúng tôi thu thập thông tin cá nhân chỉ cần thiết nhằm phục vụ cho các mục đích: Đơn Hàng, Duy Trì Tài Khoản, Dịch Vụ Người Tiêu Dùng, Cá Nhân Hóa, An Ninh, Theo yêu cầu pháp luật..." },
    { title: "3. Phạm Vi Thu Thập", content: "Thông tin được cung cấp trực tiếp từ khách hàng hoặc qua tương tác website, cookies, và nguồn hợp pháp khác..." },
    { title: "4. Thời Gian Lưu Trữ", content: "Khách hàng được lưu trữ cho đến khi yêu cầu hủy bỏ, thông tin được bảo mật trên máy chủ của chúng tôi..." },
    { title: "5. Cam kết bảo mật thông tin cá nhân", content: "- Không tiết lộ cho bên thứ 3. - Thông tin giao dịch trực tuyến bảo mật tuyệt đối. - Khách hàng chịu trách nhiệm về tính pháp lý thông tin cung cấp..." },
    { title: "6. An Toàn Dữ Liệu", content: "Chúng tôi thực hiện biện pháp bảo mật theo tiêu chuẩn ngành, đảm bảo dữ liệu an toàn, chỉ người có quyền mới truy cập..." },
    { title: "7. Quyền Của Khách Hàng", content: "Khách hàng có quyền kiểm tra, cập nhật, thay đổi thông tin cá nhân bất cứ lúc nào." },
    { title: "8. Cơ chế tiếp nhận khiếu nại", content: "Khách hàng gửi khiếu nại về lộ thông tin, công ty xử lý trong vòng 07 ngày..." },
    { title: "9. Đơn Vị Thu Thập & Quản Lý Thông Tin", content: "Thông tin được quản lý bởi CÔNG TY TNHH TMDV LIÊN HOÀNG GIA." },
    { title: "10. Hiệu Lực", content: "Chính sách có hiệu lực từ ngày đăng, mọi cập nhật được thông báo trên website." },
  ];

  return (
    <div className="chinhSachBaoMat">
      <div className="container">

        {/* Header */}
        <Card bordered={false} className="headerCard">
          <div className="headerContent">
            <Title>Chính Sách Bảo Mật Thông Tin</Title>
            <Paragraph className="subText">
              Website <a href="https://samyenlienhoanggia.com">samyenlienhoanggia.com</a> cam kết bảo mật thông tin khách hàng và đảm bảo tiện ích mua sắm trực tuyến tin cậy.
            </Paragraph>
          </div>
        </Card>

        {/* Main Card */}
        <Card bordered={false} className="mainCard">
          {sections.map((section, idx) => (
            <div key={idx} className="section">
              <Title level={3}>{section.title}</Title>
              <Paragraph className="sectionContent">{section.content}</Paragraph>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export default ChinhSachBaoMat;
