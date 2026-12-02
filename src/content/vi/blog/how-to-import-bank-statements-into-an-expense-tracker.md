---
title: "Cách nhập sao kê ngân hàng vào công cụ theo dõi chi tiêu"
description: "Nhập sao kê ngân hàng dạng CSV hoặc PDF với tác nhân AI. Kiểm tra giao dịch nghi trùng và chuyển khoản, duyệt từng đợt nhập và đối soát số dư."
date: "2026-03-16"
updated: "2026-09-05"
image: "/blog/how-to-import-bank-statements-into-an-expense-tracker-v2.png"
keywords:
  - "nhập sao kê ngân hàng vào công cụ theo dõi chi tiêu"
  - "nhập sao kê ngân hàng dạng CSV"
  - "nhập sao kê ngân hàng dạng PDF"
  - "đọc sao kê ngân hàng bằng AI"
  - "đối soát sao kê ngân hàng"
  - "theo dõi chi tiêu không cần liên kết ngân hàng"
---

Sao kê ngân hàng hay sao kê thẻ của một kỳ đã chốt vẫn có thể khiến bạn ghi trùng. Có giao dịch bạn đã ghi vào sổ theo hóa đơn. Khoản thanh toán dư nợ thẻ cũng dễ bị tính thêm vào chi tiêu dù các khoản mua bằng thẻ đã được ghi từ vài tuần trước.

Để **nhập sao kê ngân hàng vào công cụ theo dõi chi tiêu** an toàn, hãy giữ nguyên tệp gốc, nhờ tác nhân AI lập bảng để bạn kiểm tra, chỉ duyệt những dòng bạn hiểu rõ rồi đối soát từng tài khoản bị ảnh hưởng.

Nentaf không có sẵn tính năng nhập sao kê CSV hoặc PDF bằng một cú nhấp chuột và cũng không duy trì kết nối với ngân hàng của bạn. Quy trình này dùng tác nhân AI bên ngoài hoặc tập lệnh để đọc sao kê và gửi yêu cầu đến Nentaf. Tác nhân xử lý tệp. Bạn kiểm tra và quyết định chính xác dữ liệu nào được ghi vào sổ.

![Nhân viên bưu điện kiểm tra một lô bưu kiện tại cổng phân loại. Một kiện trùng được để riêng.](/blog/how-to-import-bank-statements-into-an-expense-tracker-v2.png)

## Giữ một bản gốc để đối chiếu

Giữ nguyên sao kê gốc và làm việc trên một bản sao. Gửi cho tác nhân đường dẫn chính xác đến bản sao hoặc đính kèm tệp, rồi nêu rõ tài khoản, loại tiền và ngày bắt đầu, ngày kết thúc của kỳ đã chốt.

Mỗi tệp nên chứa dữ liệu của một tài khoản trong một kỳ sao kê. Nếu tệp xuất từ ngân hàng gộp hai thẻ, trộn giao dịch đang chờ với giao dịch đã hạch toán hoặc có nhiều kỳ chồng lấn, hãy chia dữ liệu thành từng phần để kiểm tra trước khi chuẩn hóa giao dịch. Khi số dư lệch, bạn sẽ dễ lần ra nguyên nhân hơn.

Khi nhập sao kê của kỳ đã chốt, chỉ dùng giao dịch đã hạch toán. Với giao dịch còn chờ xử lý, số tiền, mô tả hoặc ngày giao dịch vẫn có thể thay đổi. Đưa những giao dịch này vào danh sách theo dõi riêng.

Định dạng tệp ảnh hưởng đến độ chính xác khi đọc sao kê. CSV có các trường dữ liệu rõ ràng. Với PDF, tác nhân có thể phải đọc văn bản trích xuất hoặc đọc từ ảnh.

- CSV có cấu trúc thường dễ xử lý nhất. Tác nhân vẫn cần xác nhận ký tự phân cách, định dạng ngày, dấu thập phân, loại tiền và cách ghi số tiền. Có tệp tách thành hai cột ghi nợ và ghi có, có tệp dùng một cột với số tiền mang dấu cộng hoặc trừ.
- PDF có lớp văn bản có thể giữ nguyên nội dung giao dịch nhưng làm lệch các cột khi trích xuất. Với mỗi dòng trong bản nháp, hãy ghi số trang kèm số thứ tự giao dịch hoặc vị trí dòng để tra lại.
- PDF dạng bản quét hoặc chỉ chứa ảnh cần công cụ nhận dạng ký tự quang học (OCR) hoặc công cụ đọc ảnh. Trang bị cắt, chữ mờ hay các cột dính vào nhau có thể khiến tác nhân không đọc được chính xác. Nếu còn nghi ngờ về ngày, số tiền, loại tiền hay số dư, hãy dừng và yêu cầu tệp rõ hơn hoặc nhờ người dùng xác nhận trực tiếp.

Độ tin cậy của **công cụ AI đọc sao kê ngân hàng** phụ thuộc vào tệp bạn cung cấp và khả năng truy cập tệp của công cụ. Hãy đối chiếu từng dòng, từng chữ số ngay cả khi bảng trông ngay ngắn.

## Dùng đúng bảng kiểm tra này

Trước tiên, tác nhân lập bảng nháp bên ngoài sổ giao dịch. Mỗi giao dịch đã hạch toán trên sao kê phải xuất hiện đúng một lần trong bảng, kể cả dòng trùng hoặc bị loại. Giữ nguyên thứ tự cột dưới đây.

| Cột | Nội dung |
|---|---|
| `source_ref` | Số dòng CSV hoặc số trang PDF kèm số thứ tự giao dịch hay vị trí dòng |
| `posted_at` | Ngày và giờ hạch toán nếu sao kê có ghi. Chỉ thêm múi giờ khi sao kê ghi rõ hoặc người dùng xác nhận |
| `raw_description` | Nguyên văn mô tả trên sao kê, giữ nguyên cả tên đơn vị bán hàng |
| `statement_amount` | Số tiền ghi nợ, ghi có hoặc số tiền có dấu, giữ đúng như trên sao kê |
| `currency` | Loại tiền ghi trên sao kê. Không tự suy đoán dựa vào ký hiệu |
| `ledger_amount` | Số tiền đã chuẩn hóa theo quy ước dấu của công cụ theo dõi chi tiêu |
| `target_account` | Đúng tài khoản đã có trong không gian làm việc |
| `proposed_kind` | Giá trị chính xác mà lược đồ hiện hành cho phép dùng với giao dịch này |
| `proposed_category` | Đúng danh mục đã có. Với chuyển khoản, dùng giá trị mà lược đồ hiện hành quy định cho trường hợp không có danh mục |
| `transfer_match` | Tài khoản đối ứng và tham chiếu nguồn, hoặc `unresolved` |
| `duplicate_candidate` | Dòng có thể trùng trong sổ giao dịch và căn cứ đối chiếu, hoặc `none found` |
| `uncertainty` | Chi tiết chưa rõ về nội dung, ngày, số tiền, tài khoản, loại tiền hoặc cách phân loại |
| `decision` | `insert`, `match existing`, `exclude` hoặc `needs review` |

Ví dụ, một giao dịch đã ghi từ hóa đơn vẫn phải có mặt trong bảng với quyết định `match existing`. Giữ dòng này làm bằng chứng và dùng lại bút toán đã có.

Hãy giữ nguyên mô tả và số tiền gốc ngay cả khi tác nhân đã chuẩn hóa các trường khác. Khi thấy danh mục hoặc dấu của số tiền có vẻ sai, bạn có thể dùng hai trường này để tra lại ngay trên sao kê.

## Kết nối tác nhân và kiểm tra trước khi ghi

Với tác nhân dòng lệnh hoặc tập lệnh gọi HTTP trực tiếp, hãy bắt đầu bằng yêu cầu sau.

```text
GET https://api.nentaf.com/v1/
```

Làm theo hướng dẫn trong phản hồi khám phá API và xác thực bằng mã gửi qua email. Lưu `ApiKey` có hiệu lực lâu dài mà API trả về ở nơi riêng, ngoài bộ nhớ cuộc trò chuyện. Với yêu cầu cần xác thực, dùng `Authorization: ApiKey <key>`. Xem quy trình đầy đủ trong [hướng dẫn thiết lập tác nhân AI](/vi/docs/agent-setup/).

Trước khi viết SQL, tác nhân cần thực hiện các bước sau.

1. Xác nhận tài khoản đã đăng nhập và đúng không gian làm việc.
2. Chọn không gian làm việc cần dùng hoặc gửi ID của không gian đó kèm yêu cầu.
3. Gọi `GET /v1/schema` để xem những quan hệ và cột hiện được phép truy cập.
4. Dùng `POST /v1/sql/query` để tra đúng tài khoản đích, loại tiền của tài khoản đó, các danh mục đã có và mốc đối soát gần nhất đã được xác nhận.
5. Trước khi đề xuất thao tác ghi, truy vấn các giao dịch đã có trong sổ trong cả kỳ sao kê và khoảng thời gian mở rộng để kiểm tra trùng.

Khi viết tập lệnh nhập dữ liệu, hãy lấy tên cột từ lược đồ hiện hành. [Tài liệu tham chiếu API](/vi/docs/api/) mô tả các điểm cuối và quy tắc SQL. Gọi `/v1/schema` để biết hiện có thể ghi vào những bảng và cột nào.

Ứng dụng khách hỗ trợ MCP có thể kết nối qua địa chỉ sau.

```text
https://mcp.nentaf.com/mcp
```

Cách này xác thực qua OAuth trong trình duyệt và không dùng `ApiKey`. Yêu cầu quyền `expenses:read` để dùng `list_workspaces`, `get_schema` và `sql_query`. Chỉ thêm quyền tùy chọn `expenses:write` khi ứng dụng khách sẵn sàng gọi `sql_execute`. Xem cách kết nối và duyệt thao tác trong [hướng dẫn về trình kết nối MCP](/vi/docs/mcp-connector/).

Cả hai cách đều trả về tối đa 100 dòng cho mỗi truy vấn. Với API trực tiếp, mỗi yêu cầu ghi có thể tác động tối đa 100 dòng. Nếu một kỳ có nhiều dòng hơn, hãy chia lượt đọc theo khoảng ngày hoặc theo từng phần của dữ liệu nguồn sao cho các phần không chồng lấn. Sau đó, chỉ ra rằng mỗi giao dịch đã hạch toán có đúng một dòng trong bảng kiểm tra.

## Tìm giao dịch có thể bị trùng

Truy vấn tài khoản đích từ ba ngày theo lịch trước ngày bắt đầu đến ba ngày theo lịch sau ngày kết thúc kỳ sao kê. Khoảng mở rộng này giúp phát hiện giao dịch đã ghi từ hóa đơn hoặc đã nhập trước đó khi ngày mua khác ngày hạch toán. Vẫn cần đối chiếu từng giao dịch tìm thấy trước khi kết luận là trùng.

Nếu sao kê và sổ giao dịch cùng có mã giao dịch cố định do ngân hàng cấp, mã trùng nhau là căn cứ đáng tin cậy để xác định hai dòng ghi cùng một giao dịch. Khi thiếu mã, hãy đánh dấu nghi trùng nếu đủ các điều kiện sau.

- Cùng tài khoản đích
- Cùng loại tiền
- Số tiền và dấu khớp hoàn toàn
- Ngày cách nhau không quá ba ngày theo lịch

Tiếp theo, đối chiếu mô tả gốc, tên bên giao dịch sau khi chuẩn hóa, nội dung tham chiếu và hóa đơn nếu có. Bạn có thể mua hai lần với đúng cùng số tiền ở một cửa hàng. Tác nhân cần liệt kê các dòng nghi trùng để bạn kiểm tra. Không tự ý xóa, sửa hoặc bỏ qua các dòng này.

Bạn có thể quét hóa đơn để xác minh chi tiết của một lần mua hàng, gồm bên bán, các mặt hàng, thuế, tiền boa và tổng tiền. Xem thêm [quy trình quét hóa đơn (tiếng Anh)](/blog/ai-receipt-scanner-expense-tracker/).

Sao kê xác nhận biến động trên tài khoản và có thể cho biết số dư đầu kỳ và cuối kỳ. Khi hóa đơn và sao kê cùng ghi nhận một lần mua hàng, hãy đối chiếu cả hai với cùng một bút toán.

## Lập bản nháp theo danh mục đã có trong sổ

Xem các danh mục đang dùng trong không gian làm việc đã chọn và giữ nguyên tên danh mục khi phân loại các dòng sao kê. Tên bên bán chỉ là một manh mối. Nếu mô tả chỉ có tên đơn vị xử lý thanh toán, tên sàn thương mại điện tử hoặc một nhãn chuyển khoản lạ, bạn càng khó xác định danh mục.

Đánh dấu `needs review` cho các dòng chưa rõ. Liệt kê ngắn gọn những gì cần xác minh và ghi kèm tham chiếu đến từng dòng gốc. Chờ đủ thông tin rồi mới gán danh mục. Đừng tự đặt thêm danh mục để điền cho đủ bảng.

Với khoản hoàn tiền, hãy giữ nguyên dấu của số tiền trên sao kê và thể hiện rõ biến động trên tài khoản. Sau đó, ghi nhận khoản hoàn tiền theo cách đang dùng trong không gian làm việc. Một khoản tiền dương có thể là tiền hoàn. Hãy kiểm tra trước khi xếp vào thu nhập.

## Ghi chuyển khoản đúng để tránh tính thừa chi tiêu

Chuyển khoản nội bộ làm thay đổi số dư tài khoản mà không làm tăng chi tiêu. Nếu bạn theo dõi cả hai tài khoản, hãy ghi cả hai vế và liên kết chúng theo quy định của lược đồ hiện hành. Một vế ghi tiền ra ở tài khoản nguồn, vế kia ghi tiền vào tài khoản nhận.

- Chuyển tiền từ tài khoản thanh toán sang tài khoản tiết kiệm là chuyển khoản nội bộ nếu bạn theo dõi cả hai.
- Mua hàng bằng thẻ tín dụng là khoản chi trên tài khoản thẻ.
- Khi dùng tài khoản thanh toán để trả dư nợ của thẻ đang theo dõi, hãy ghi đây là khoản chuyển giữa hai tài khoản. Khoản mua bằng thẻ chỉ được tính một lần.
- Phí ngân hàng ghi riêng là một khoản chi, kể cả khi nằm cạnh dòng chuyển khoản.
- Khi chuyển khoản giữa hai tài khoản dùng hai loại tiền khác nhau, hãy lấy số tiền và loại tiền thực tế của mỗi vế từ sao kê của tài khoản tương ứng. Nếu thiếu một vế, đừng tự quy đổi để điền vào.

Nếu thiếu tài khoản hoặc sao kê đối ứng, giữ `transfer_match` là `unresolved` và chờ xác minh. Đừng tự tạo vế còn thiếu hay duyệt giao dịch thành khoản chi thông thường chỉ để hoàn tất đợt nhập. Xem ví dụ phân loại trong bài [Chuyển khoản ngân hàng có tính là chi tiêu không? (tiếng Anh)](/blog/do-bank-transfers-count-as-expenses/).

Hãy quy định rõ cách xử lý giao dịch chuyển tiền vào hoặc ra khỏi phạm vi tài khoản bạn theo dõi. Đó có thể là tiền mua hàng, trả nợ, góp vốn đầu tư, hoàn trả chi phí hoặc một loại giao dịch khác. Hãy phân loại theo mục đích giao dịch, kể cả khi sao kê ghi là “chuyển khoản”.

## Duyệt từng đợt nhập cụ thể

Khi mỗi dòng đã hạch toán trên sao kê đều có quyết định, kể cả `needs review`, tác nhân cần trình bày các thông tin sau.

- Không gian làm việc, tài khoản trên sao kê, loại tiền và kỳ sao kê
- Số dòng đã hạch toán và tổng tiền theo sao kê, gồm tổng ghi nợ, tổng ghi có hoặc tổng theo số tiền có dấu
- Các dòng đã khớp với bút toán có sẵn
- Các dòng bị loại khỏi đợt nhập và lý do
- Các giao dịch nghi trùng hoặc chuyển khoản chưa xác minh
- Nguyên văn câu lệnh SQL cho một đợt nhỏ, viết theo lược đồ hiện hành
- Số dòng dự kiến bị ảnh hưởng

Bạn có thể duyệt theo mẫu sau.

```text
Tôi chỉ phê duyệt đợt nhập sao kê số [số đợt].
Không gian làm việc: [tên và ID]
Tài khoản trên sao kê: [tên tài khoản và ID]
Kỳ sao kê: [ngày bắt đầu đến ngày kết thúc]
Tham chiếu nguồn được duyệt: [danh sách chính xác]
Số dòng dự kiến bị ảnh hưởng: [số dòng]
Chỉ chạy đúng câu lệnh SQL trong bản xem trước mới nhất.
Giữ nguyên mọi dòng khác. Dừng sau khi truy vấn lại để xác minh.
```

Nếu không gian làm việc, tài khoản, câu lệnh SQL, danh sách dòng nguồn hoặc tác động dự kiến thay đổi, cần có bản xem trước mới và phê duyệt lại trước khi ghi.

## Ghi theo đợt nhỏ và truy vấn lại sau mỗi đợt

Với API trực tiếp, gửi một câu lệnh `INSERT`, `UPDATE` hoặc `DELETE` đã duyệt trong mỗi yêu cầu tới `POST /v1/sql/execute`. Với MCP, dùng `sql_execute` với quyền `expenses:write`. Một câu lệnh chèn có thể thêm nhiều dòng. Giữ mỗi đợt đủ nhỏ để bạn đối chiếu được từng dòng với bảng kiểm tra. Bắt đầu bằng nhóm nhỏ nhất có thể xử lý trọn vẹn, như hai vế của một khoản chuyển hoặc vài giao dịch thông thường. Chỉ tiếp tục khi kết quả truy vấn lại khớp và đợt tiếp theo đã có bản xem trước được duyệt riêng.

Sau mỗi đợt, truy vấn lại đúng các dòng đó qua `/v1/sql/query` hoặc `sql_query`. So với bản xem trước đã duyệt, hãy đối chiếu tài khoản, ngày giờ, số tiền có dấu, loại tiền, loại giao dịch, danh mục và liên kết chuyển khoản đã lưu. Sau đó, đối chiếu từng dòng trả về với tham chiếu tương ứng trong danh sách đã duyệt. Dù HTTP báo thành công, bạn vẫn cần kiểm tra dữ liệu thực tế trong sổ.

Hãy tách việc sửa dữ liệu khỏi đợt nhập. Nếu truy vấn lại cho thấy một giá trị sai hoặc một dòng đã có cần chỉnh, hãy chuẩn bị câu lệnh `UPDATE` hoặc `DELETE` riêng, nêu rõ câu lệnh sẽ tác động thế nào và xin phê duyệt lại.

## Đối soát mọi tài khoản bị ảnh hưởng

Nếu sao kê có số dư đầu kỳ và cuối kỳ, trước hết hãy tính theo quy ước ghi nợ, ghi có và số dư của chính sao kê.

```text
Số dư cuối kỳ dự kiến theo sao kê = Số dư đầu kỳ trên sao kê + Tổng biến động đã hạch toán trên sao kê
```

Với sổ giao dịch, hãy tính từ mốc gần nhất mà bạn đã xác nhận số dư tài khoản là đúng. Số dư vào ngày đầu kỳ sao kê có thể chưa được đối soát.

```text
Số dư dự kiến trong sổ tại thời điểm chốt
  = Số dư trong sổ tại mốc gần nhất đã xác nhận là đúng
  + Tổng biến động có dấu trong sổ sau mốc đó đến hết thời điểm chốt
```

Đổi cách biểu thị số tiền ghi nợ, ghi có hoặc dư nợ thẻ của ngân hàng sang quy ước dấu trong sổ và ghi rõ cách đổi. Số dư dự kiến trong sổ phải bằng số dư cuối kỳ trên sao kê của tài khoản đó sau khi chuẩn hóa. Đối chiếu cả tham chiếu nguồn của các dòng đã nhập với bảng kiểm tra. Mỗi dòng đã hạch toán phải được nhập, khớp với một bút toán đã có hoặc ghi rõ là đã loại.

Nếu đợt nhập đã ghi hoặc khớp cả hai vế của một khoản chuyển nội bộ, hãy đối soát cả hai tài khoản theo sao kê riêng hoặc mốc số dư đã xác nhận của từng tài khoản. Số dư tài khoản nguồn vẫn có thể khớp dù tác nhân tự thêm hoặc ghi trùng vế nhận.

Tệp CSV chỉ liệt kê giao dịch có thể thiếu số dư đầu kỳ và cuối kỳ. Khi đó, dùng số dư do ngân hàng cung cấp tại một thời điểm chốt xác định hoặc dùng mốc đối soát trước đó đã xác nhận là đúng. Thiếu cả hai mốc, bạn vẫn có thể kiểm tra đã xử lý đủ dòng và tính đúng tổng. Để hoàn tất **đối soát sao kê ngân hàng**, bạn cần một trong hai mốc này.

Hãy dừng nếu còn chênh lệch số dư chưa giải thích được ở bất kỳ tài khoản nào, dòng sao kê chưa xử lý xong, số tiền hay loại tiền chưa rõ, hoặc giao dịch nghi trùng hay chuyển khoản chưa xác minh. Đừng thêm giao dịch chỉ để bù chênh lệch. Giữ bảng nháp và tìm nguyên nhân theo [quy trình đối soát ngân sách với số dư ngân hàng (tiếng Anh)](/blog/how-to-reconcile-your-budget-with-your-bank-balance/).

## Xem dữ liệu sao kê được gửi đi đâu

Với **công cụ theo dõi chi tiêu không cần liên kết ngân hàng**, tệp sao kê vẫn có thể được xử lý bên ngoài máy của bạn.

Ứng dụng AI hoặc nhà cung cấp mô hình bạn chọn có thể xử lý tệp CSV hay PDF và thông tin tài chính trong tệp. Hãy đọc điều khoản xử lý dữ liệu của nhà cung cấp và chỉ cấp quyền truy cập tệp ở mức cần thiết. Trong quy trình này, tác nhân gửi yêu cầu SQL cho Nentaf để truy vấn dữ liệu hoặc ghi dữ liệu có cấu trúc đã được duyệt. Nentaf trả về các dòng dữ liệu có cấu trúc được truy vấn. Tệp sao kê gốc không được tải lên Nentaf.

Khi tự lưu trữ Nentaf, bạn vẫn cần kiểm tra nơi tác nhân AI, công cụ OCR và nhà cung cấp mô hình xử lý dữ liệu. Mỗi hệ thống có phạm vi xử lý dữ liệu riêng. Nếu muốn tránh cấp quyền truy cập ngân hàng lâu dài, hãy cân nhắc cách kết nối của từng công cụ. Xem thêm [cách ứng dụng ngân sách hoạt động mà không cần liên kết ngân hàng (tiếng Anh)](/blog/budget-app-without-bank-linking/).

## Mẫu yêu cầu dành cho tác nhân AI

```text
Hãy nhập sao kê ngân hàng hoặc sao kê thẻ của kỳ đã chốt từ [đường dẫn tệp hoặc tệp đính kèm]
vào Nentaf. Dùng không gian làm việc [tên] và tài khoản [tên] cho kỳ [ngày bắt đầu đến ngày kết thúc].

Chưa ghi dữ liệu. Giữ nguyên tệp gốc. Xác định tệp là CSV có cấu trúc, PDF có lớp văn bản
hay PDF dạng bản quét hoặc ảnh. Báo rõ những giới hạn khi trích xuất. Loại giao dịch đang chờ xử lý.
Lập đúng bảng kiểm tra trong bài này. Với mỗi dòng đã hạch toán, giữ tham chiếu nguồn,
mô tả gốc, số tiền gốc, số tiền đã chuẩn hóa theo quy ước dấu trong sổ và mọi điểm chưa rõ.

Nếu gọi HTTP trực tiếp, bắt đầu tại https://api.nentaf.com/v1/ và làm theo hướng dẫn
trong phản hồi khám phá API. Dùng ApiKey có hiệu lực lâu dài đã nhận hoặc đã lưu.
Xác nhận tài khoản qua /me và xác nhận đúng không gian làm việc. Kiểm tra /v1/schema
rồi đọc dữ liệu qua /v1/sql/query. Nếu dùng MCP, gọi
list_workspaces, get_schema và sql_query với expenses:read. Chỉ yêu cầu expenses:write
để ghi bằng sql_execute sau khi đã được duyệt.

Trước khi đề xuất SQL, truy vấn các giao dịch đã có của tài khoản đích trong cả kỳ sao kê,
từ ba ngày theo lịch trước ngày bắt đầu đến ba ngày theo lịch sau ngày kết thúc kỳ.
Khi cần, chia truy vấn thành các phạm vi không chồng lấn để giữ giới hạn 100 dòng kết quả.
Đánh dấu các giao dịch nghi trùng. Đừng tự bỏ qua dòng nào. Dùng lại các danh mục đã có.
Xử lý khoản thanh toán dư nợ thẻ tín dụng đang theo dõi và các giao dịch giữa những tài khoản
đang theo dõi như chuyển khoản. Liên kết hai vế thực tế theo lược đồ hiện hành.
Nếu thiếu vế đối ứng, đánh dấu chưa xác minh và đừng tự tạo vế còn thiếu.

Hiển thị bảng kiểm tra hoàn chỉnh, số dòng, các tổng tiền trên sao kê, căn cứ đánh dấu dòng nghi trùng,
các cặp chuyển khoản, các dòng bị loại và mọi mục chưa xác minh. Sau đó, hiển thị nguyên văn
câu lệnh SQL theo lược đồ hiện hành cho một đợt nhỏ và số dòng dự kiến bị ảnh hưởng.
Chờ tôi phê duyệt riêng đợt đó.

Sau khi được duyệt, chỉ chạy đúng một câu lệnh INSERT, UPDATE hoặc DELETE đó qua /v1/sql/execute
hoặc sql_execute. Truy vấn lại đúng các dòng đó và đối chiếu với bản xem trước đã duyệt.
Đối soát từng tài khoản bị ảnh hưởng theo số dư cuối kỳ trên sao kê hoặc theo số dư tại
một thời điểm xác định đã được xác nhận. Nếu còn điểm chưa giải thích được, hãy dừng.
Đừng thêm dòng để bù chênh lệch.
```

Khi hoàn tất, bạn còn giữ sao kê gốc, có quyết định cho từng dòng và biết chính xác những thay đổi nào đã được duyệt để ghi vào sổ. Bạn cũng có thể giải thích số dư của từng tài khoản đã đối soát.
