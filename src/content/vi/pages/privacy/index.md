---
title: Chính sách quyền riêng tư
description: Chính sách quyền riêng tư của Nentaf.
slug: privacy
sections:
  - type: legal_page
    lastUpdated: Tháng 11 năm 2026
---
## Dữ liệu chúng tôi thu thập

Khi bạn dùng phiên bản đám mây, chúng tôi lưu dữ liệu tài chính bạn nhập (giao dịch, ngân sách, tên tài khoản) và địa chỉ email của bạn để xác thực. Các bản tự lưu trữ không gửi dữ liệu về cho chúng tôi.

## Đơn vị vận hành

SAMO DANNI EOOD (VAT: BG207395566) vận hành dịch vụ Nentaf trên đám mây. Kirill Markin phát triển Nentaf. [kirill-markin.com](https://kirill-markin.com/) là trang web cá nhân của Kirill Markin, gắn với hệ sinh thái sản phẩm này.

Chính sách này áp dụng cho trang web, ứng dụng, API và dịch vụ MCP từ xa do chúng tôi vận hành. Các bản tự lưu trữ thuộc quyền kiểm soát của đơn vị vận hành tương ứng.

## Cách chúng tôi sử dụng dữ liệu của bạn

Chúng tôi chỉ dùng dữ liệu tài chính của bạn để cung cấp dịch vụ. Chúng tôi không bán dữ liệu hoặc dùng dữ liệu cho quảng cáo. Chúng tôi chỉ cung cấp dữ liệu cho ứng dụng khách bên thứ ba khi bạn yêu cầu dịch vụ làm vậy, ví dụ khi bạn cấp quyền cho một kết nối MCP. Postgres dùng bảo mật cấp hàng để tách biệt từng không gian làm việc.

## MCP và ứng dụng khách AI của bên thứ ba

Khi bạn kết nối ứng dụng khách AI với dịch vụ MCP do chúng tôi vận hành, Nentaf xử lý yêu cầu cấp quyền OAuth, yêu cầu gọi công cụ và các đối số đi kèm, không gian làm việc được chọn và các bản ghi tài chính cần thiết để đáp ứng yêu cầu đọc hoặc thực hiện thao tác ghi đã được chấp thuận. Các thay đổi qua MCP và qua ứng dụng web đều được ghi vào cùng bộ dữ liệu tài chính trên đám mây.

Dịch vụ lưu tên và các URL chuyển hướng của ứng dụng khách đã đăng ký, siêu dữ liệu về kết nối và phạm vi quyền, các mốc thời gian tạo kết nối, hoạt động và thu hồi, cùng các giá trị băm một chiều của mã cấp quyền OAuth, mã thông báo truy cập và mã thông báo làm mới. Dịch vụ không lưu mã thông báo OAuth ở dạng gốc. Dịch vụ MCP nhận từng yêu cầu gọi công cụ và trả về kết quả được yêu cầu. Dịch vụ không ghi cuộc trò chuyện trong ứng dụng khách AI vào lịch sử trò chuyện của Nentaf.

Ứng dụng khách AI do một bên thứ ba độc lập cung cấp. Bên đó có thể xử lý hoặc lưu câu lệnh, đối số công cụ và dữ liệu tài chính trả về theo điều khoản và chính sách quyền riêng tư của họ. Hãy xem chính sách của bên cung cấp ứng dụng khách trước khi kết nối. Bạn có thể thu hồi kết nối MCP bất kỳ lúc nào trong **Cài đặt > Quyền truy cập của tác nhân và chương trình**. Xem mục «Xóa dữ liệu» bên dưới để biết cách yêu cầu xóa tài khoản của bạn trên dịch vụ đám mây.

## Lưu trữ dữ liệu

Chúng tôi lưu dữ liệu đám mây trên AWS RDS (Postgres) ở khu vực eu-central-1 và sao lưu tự động hằng ngày. Dữ liệu được mã hóa khi lưu trữ và khi truyền đi.

## Cookie

Chúng tôi dùng cookie `session` để xác thực (HttpOnly, Secure, SameSite=Lax). Chúng tôi không dùng cookie theo dõi hay công cụ phân tích của bên thứ ba. Để phân tích trang web bằng công cụ của mình, chúng tôi lưu lựa chọn của bạn và, khi được phép, token của mã khách truy cập trong bộ nhớ cục bộ của trình duyệt.

## Phân tích trang web

Chúng tôi dùng công cụ phân tích của Nentaf trên nentaf.com để hiểu cách mọi người tìm thấy và sử dụng trang web, từ đó cải thiện các trang và cách điều hướng.

Khi tính năng phân tích được bật trong trình duyệt của bạn, chúng tôi ghi nhận lượt xem một số trang công khai, tín hiệu cho biết một trang đã hiển thị tổng cộng ít nhất 10 giây và bạn có tương tác với trang đó, cũng như lượt nhấp vào một số liên kết, chẳng hạn như liên kết mở ứng dụng. Mỗi sự kiện có thời điểm xảy ra và mã trang được định sẵn. Sự kiện nhấp còn có mã liên kết được định sẵn. Với lượt xem trang, chúng tôi ghi nhận ngôn ngữ của trang, nhóm thiết bị và cách bạn đến trang, chẳng hạn như qua tìm kiếm. Nếu nhận ra trang web dẫn bạn đến đây trong một danh sách định sẵn, chúng tôi cũng ghi nhận tên trang web đó.

Yêu cầu phân tích không chứa cookie đăng nhập, hoạt động trong ứng dụng Nentaf, dữ liệu tài khoản, dữ liệu tài chính, văn bản bạn nhập, URL đầy đủ kể cả URL của trang dẫn bạn đến đây, hay tham số URL.

Khi tính năng phân tích được bật, chúng tôi ước tính quốc gia mà bạn đang kết nối từ đó để xác định có cần xin phép bạn hay không. Chúng tôi chỉ dùng mã khách truy cập lâu dài khi có sự đồng ý của bạn tại Khu vực Kinh tế châu Âu (EEA), Vương quốc Anh, Åland, Guiana thuộc Pháp, Guadeloupe, Martinique, phần đảo Saint Martin thuộc Pháp, Réunion và Mayotte, hoặc khi không xác định được quốc gia. Trong các trường hợp đó, chúng tôi hiển thị thông báo xin phép nếu bạn chưa chọn. Tại các quốc gia khác mà chúng tôi xác định được, trang web tự động cấp mã của Nentaf nếu cài đặt phân tích của bạn cho phép và bạn chưa từ chối mã.

Mã được tạo ngẫu nhiên để nhận biết lượt truy cập lại từ cùng một trình duyệt. Chúng tôi lưu token của mã trong bộ nhớ cục bộ của trình duyệt (`localStorage`). Mỗi token có hiệu lực trong 90 ngày. Chúng tôi cũng có thể liên kết một số tương tác và lượt nhấp với lượt xem trang tương ứng.

Với những sự kiện được thu thập khi không có mã khách truy cập lâu dài, kể cả khi bạn chưa quyết định hoặc đã từ chối mã, dịch vụ có thể tạo một mã định danh giả tạm thời từ địa chỉ IP của kết nối mà chúng tôi nhận được qua nguồn đáng tin cậy và chuỗi thông tin nhận dạng trình duyệt (user-agent), nếu cả hai đều dùng được. Mã tạm thời này chỉ có thể liên kết hoạt động trong cùng một ngày theo lịch UTC. Chúng tôi dùng một khóa ngẫu nhiên mới mỗi ngày và xóa khóa không lâu sau khi ngày đó kết thúc. Sau khi xóa khóa, địa chỉ IP và user-agent không còn dùng được để tạo lại mã của ngày đó. Các sự kiện đã ghi nhận trong ngày vẫn có thể mang cùng một mã tạm thời. Chúng tôi không lưu địa chỉ IP hay user-agent nguyên gốc trong dữ liệu phân tích.

Bạn có thể từ chối mã ngay trong thông báo. Để rút lại quyền sử dụng mã và xóa token đã lưu, hãy tắt **Cho phép dùng mã khách truy cập** trong mục **Cài đặt phân tích** ở cuối trang này hoặc ở chân trang web. Để dừng mọi yêu cầu phân tích từ trình duyệt này, hãy tắt **Phân tích trang web**. Token vẫn được phép sử dụng sẽ còn trong bộ nhớ cục bộ và không thể dùng sau khi hết hạn. Các lựa chọn của bạn được lưu trong trình duyệt này. Khi phát hiện tín hiệu Global Privacy Control (GPC) hoặc Do Not Track (DNT), chúng tôi dừng các yêu cầu phân tích, xóa token đã lưu và xóa quyền đã cấp trước đó. Nếu bạn đã từ chối mã, chúng tôi giữ lại lựa chọn đó.

Từng bản ghi sự kiện trong cơ sở dữ liệu phân tích đang hoạt động có thể được xóa sau 90 ngày. Tác vụ dọn dẹp được lên lịch mỗi năm phút. Khi chạy thành công, tác vụ xóa theo lô những bản ghi đã đủ thời gian lưu giữ. Hàng đợi xử lý được mã hóa có cấu hình lưu thông điệp trong một ngày, còn hàng đợi được mã hóa dành cho thông điệp xử lý thất bại là ba ngày. Bản sao lưu RDS được giữ trong bảy ngày và các bản sao hằng ngày của AWS Backup được giữ trong 35 ngày.

Nếu có câu hỏi hoặc yêu cầu về tính năng phân tích trang web, hãy liên hệ [Hỗ trợ](/vi/support/). Quy trình xóa tài khoản trong ứng dụng được mô tả bên dưới áp dụng cho dữ liệu tài khoản trên dịch vụ đám mây.

## Xóa dữ liệu

Bạn có thể yêu cầu xóa tài khoản của mình trên dịch vụ đám mây trong phần Cài đặt của ứng dụng. Khi chấp nhận yêu cầu, chúng tôi xóa tài khoản và các bản ghi riêng tư của bạn khỏi cơ sở dữ liệu đang vận hành, đồng thời xóa những không gian làm việc mà bạn là thành viên duy nhất. Sau khi chấp nhận yêu cầu, chúng tôi xử lý riêng việc xóa danh tính dùng để đăng nhập và các tệp trò chuyện đã lưu.

Không gian làm việc dùng chung vẫn giữ các bản ghi tài chính và liên kết công khai, và các thành viên khác vẫn có quyền truy cập. Nếu một không gian làm việc mà bạn là thành viên duy nhất chứa dữ liệu riêng tư của tài khoản khác hoặc cài đặt chia sẻ dữ liệu hằng tháng vẫn liên kết với tài khoản khác, kể cả khi tính năng chia sẻ đã tắt, hãy liên hệ với nhóm hỗ trợ để họ xem xét yêu cầu xóa của bạn.

Các bản sao lưu định kỳ của cơ sở dữ liệu có thể giữ bản sao dữ liệu trong tối đa 35 ngày. Các bản sao lưu khác, nhật ký dịch vụ và nhật ký kiểm tra, cùng các bản sao do bên thứ ba giữ, có thời hạn lưu giữ riêng. Với bản tự lưu trữ, bạn trực tiếp kiểm soát cơ sở dữ liệu.

## Mã nguồn mở

Toàn bộ mã nguồn đều mở. Bạn có thể kiểm tra cụ thể ứng dụng xử lý dữ liệu của mình như thế nào.
