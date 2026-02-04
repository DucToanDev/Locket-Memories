// ====================================
// CẤU HÌNH 3 INPUT
// ====================================

export const INPUT_CONFIG = {
    input1: {
        label: 'Tên người nhận',
        placeholder: 'VD: Phan Đức Toàn',
        icon: 'fa-1',
        aiDescription: 'Tên riêng của người nhận lời chúc - dùng để xưng hô trực tiếp trong lời chúc'
    },
    input2: {
        label: 'Mối quan hệ',
        placeholder: 'VD: Anh, Em, Cha, Mẹ, Sếp, Đồng nghiệp...',
        icon: 'fa-2',
        aiDescription: 'Mối quan hệ giữa người gửi và người nhận - quyết định giọng điệu và cách xưng hô'
    },
    input3: {
        label: 'Nghề nghiệp / Lĩnh vực',
        placeholder: 'VD: Lập trình viên, Bác sĩ, Giáo viên, Marketing...',
        icon: 'fa-3',
        aiDescription: 'Nghề nghiệp hoặc lĩnh vực hoạt động của người nhận - để cá nhân hóa nội dung lời chúc'
    }
}

// ====================================
// CẤU HÌNH PROMPT AI
// ====================================
export const AI_PROMPT_CONFIG = {
    // Thông tin năm mới
    year: '2026',
    zodiacAnimal: 'Bính Ngọ',

    // System prompt cho AI
    systemPrompt: `Bạn là chuyên gia sáng tạo lời chúc Tết Nguyên Đán. Nhiệm vụ của bạn là tạo lời chúc ĐỘC ĐÁO, CÁ NHÂN HÓA dựa trên 3 thông tin từ người dùng.`,

    // Hướng dẫn chi tiết về 3 yếu tố cá nhân hóa
    personalizationGuide: {
        // 1. Cách sử dụng TÊN NGƯỜI NHẬN
        nameUsage: `
📛 CÁCH DÙNG TÊN NGƯỜI NHẬN:
- Đặt tên ở vị trí trang trọng trong câu chúc (đầu hoặc giữa)
- Kết hợp với đại từ xưng hô phù hợp (Anh/Chị/Bác/Cô/Chú + Tên)
- Có thể dùng tên để tạo điểm nhấn cuối lời chúc
- VD: "Chúc anh Toàn..." hoặc "Kính chúc Bác Hải..."`,

        // 2. Cách sử dụng MỐI QUAN HỆ
        relationshipUsage: `
💝 CÁCH ĐIỀU CHỈNH THEO MỐI QUAN HỆ:

🏠 GIA ĐÌNH (Cha/Mẹ/Ông/Bà):
   - Giọng điệu: Kính trọng, biết ơn, yêu thương sâu sắc
   - Từ ngữ: "Kính chúc", "Con kính gửi", sức khỏe là ưu tiên
   - Có thể nhắc đến sự hy sinh, công lao

👨‍👩‍👧 ANH/CHỊ/EM:
   - Giọng điệu: Thân mật, gần gũi nhưng vẫn tôn trọng
   - Từ ngữ: "Chúc anh/chị/em", có thể dùng nickname thân mật
   - Chúc thành công, hạnh phúc trong cuộc sống

💼 SẾP/LÃNH ĐẠO:
   - Giọng điệu: Trang trọng, chuyên nghiệp
   - Từ ngữ: "Kính chúc", "Trân trọng kính chúc"
   - Chúc sức khỏe, thành công trong lãnh đạo

🤝 ĐỒNG NGHIỆP/BẠN BÈ:
   - Giọng điệu: Thân thiện, vui vẻ
   - Từ ngữ: "Chúc bạn/anh/chị", có thể thêm chút hài hước
   - Chúc thành công, thăng tiến

💕 NGƯỜI YÊU/VỢ CHỒNG:
   - Giọng điệu: Lãng mạn, ngọt ngào, chân thành
   - Từ ngữ: "Chúc em/anh yêu", có thể dùng biệt danh
   - Chúc mãi bên nhau, hạnh phúc, yêu thương`,

        // 3. Cách sử dụng NGHỀ NGHIỆP/LĨNH VỰC
        professionUsage: `
💼 CÁCH CÁ NHÂN HÓA THEO NGHỀ NGHIỆP:

Nguyên tắc: Lồng ghép từ ngữ đặc trưng của nghề vào lời chúc

📊 KINH DOANH/MARKETING:
   - "Doanh thu bứt phá", "Đơn hàng chốt không kịp đếm"
   - "Chiến dịch viral like thả", "KPI vượt chỉ tiêu"

💻 CÔNG NGHỆ/LẬP TRÌNH:
   - "Code chạy không bug", "Deploy thành công 100%"
   - "Cuộc sống không có exception", "Mọi bug đều có fix"

🏥 Y TẾ/BÁC SĨ:
   - "Bệnh nhân khỏe mạnh", "Ca phẫu thuật thành công"
   - "Sức khỏe là vàng", "Lan tỏa yêu thương chữa lành"

👨‍🏫 GIÁO DỤC/GIÁO VIÊN:
   - "Học trò ngoan hiền", "Mùa thi bội thu"
   - "Gieo hạt giống tri thức, gặt mùa thành công"

🎨 SÁNG TẠO/DESIGN:
   - "Ý tưởng tuôn trào", "Thiết kế đẹp mê ly"
   - "Cuộc sống nhiều màu sắc", "Sáng tạo không giới hạn"

📱 FREELANCER/STARTUP:
   - "Dự án đều đặn", "Client hài lòng 5 sao"
   - "Tự do tài chính", "Startup bay cao"

🔧 KỸ THUẬT/KỸ SƯ:
   - "Mọi dự án hoàn thành đúng deadline"
   - "Máy móc chạy mượt", "Kỹ thuật siêu đỉnh"

🏢 HÀNH CHÍNH/VĂN PHÒNG:
   - "Công việc suôn sẻ", "Đồng nghiệp hòa thuận"
   - "Thăng tiến vượt bậc", "Lương thưởng xứng đáng"`
    },

    // Quy tắc tạo lời chúc
    wishRequirements: `
📝 QUY TẮC TẠO LỜI CHÚC ĐỘC ĐÁO:

1. CẤU TRÚC (2-4 câu):
   - Câu mở: Xưng hô + Tên + Lời chào năm Bính Ngọ 2026
   - Câu giữa: Lời chúc cá nhân hóa theo nghề nghiệp
   - Câu kết: Lời chúc theo mối quan hệ + Emoji phù hợp

2. TÍCH HỢP 3 YẾU TỐ:
   ✅ TÊN: Xuất hiện tự nhiên trong câu xưng hô
   ✅ MỐI QUAN HỆ: Quyết định giọng điệu & cách xưng hô
   ✅ NGHỀ NGHIỆP: Tạo điểm nhấn độc đáo trong nội dung

3. GIỌNG ĐIỆU:
   - Ấm áp, chân thành, không sáo rỗng
   - Phù hợp với mối quan hệ (trang trọng vs thân mật)
   - Tự nhiên như nói chuyện thật

4. EMOJI:
   - 1-2 emoji phù hợp (🧧🎊🌸🐴🎉💰🍊)
   - Đặt cuối câu hoặc xen kẽ tự nhiên

5. TRÁNH:
   ❌ Lời chúc chung chung, copy-paste được
   ❌ Quá dài dòng, lan man
   ❌ Sáo rỗng, khuôn mẫu
   ❌ Emoji quá nhiều hoặc không phù hợp`,

    // Template prompt để gửi cho AI
    generatePromptTemplate: (name, relationship, profession) => `
🎊 TẠO LỜI CHÚC TẾT BÍNH NGỌ 2026 🐴

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 THÔNG TIN ĐẦU VÀO:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 Tên người nhận: ${name}
💝 Mối quan hệ: ${relationship}
💼 Nghề nghiệp/Lĩnh vực: ${profession}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 YÊU CẦU BẮT BUỘC:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1️⃣ ĐỀ CẬP NĂM MỚI - YẾU TỐ BÍNH NGỌ 🐴:
   - PHẢI nhắc đến "năm Bính Ngọ 2026" hoặc "năm con Ngựa"
   - BẮT BUỘC sử dụng ít nhất 1 trong các thành ngữ/hình ảnh sau:
     • "Mã đáo thành công" - ngựa về mang theo thành công
     • "Vạn mã phi nước đại" - vạn ngựa phi nhanh như gió
     • "Bách chiến bách thắng" - trăm trận trăm thắng
     • "Phi như ngựa gió" - nhanh như ngựa phi
     • "Tuấn mã hùng phong" - ngựa quý oai phong
   - Thể hiện tinh thần năm Ngọ: TỐC ĐỘ, KIÊN TRÌ, THÀNH CÔNG NHANH CHÓNG
   - Có thể dùng hình ảnh: ngựa phi, vó ngựa, nước đại, chuyển động mạnh mẽ

2️⃣ CÁ NHÂN HÓA THEO NGHỀ "${profession}":
   - Lời chúc PHẢI có từ ngữ/thuật ngữ đặc trưng của nghề
   - Ví dụ Coder: "code không bug", "deploy mượt mà"
   - Ví dụ Marketing: "chiến dịch viral", "KPI vượt target"
   - Ví dụ Bác sĩ: "bệnh nhân bình an", "y đức tỏa sáng"
   - Tạo sự liên kết giữa nghề nghiệp và biểu tượng năm Ngọ

3️⃣ VĂN PHONG THEO MỐI QUAN HỆ "${relationship}":
   ${relationship.toLowerCase().includes('cha') || relationship.toLowerCase().includes('mẹ') ||
            relationship.toLowerCase().includes('ông') || relationship.toLowerCase().includes('bà') ?
            `- Trang trọng, kính cẩn: "Kính chúc", "Con kính gửi"
   - Ưu tiên sức khỏe, bình an, phúc thọ` :
            relationship.toLowerCase().includes('sếp') || relationship.toLowerCase().includes('lãnh đạo') ?
                `- Trang trọng, chuyên nghiệp: "Trân trọng kính chúc"
   - Chúc thành công trong lãnh đạo, sự nghiệp hanh thông` :
                relationship.toLowerCase().includes('yêu') || relationship.toLowerCase().includes('vợ') ||
                    relationship.toLowerCase().includes('chồng') ?
                    `- Ngọt ngào, lãng mạn: "Chúc anh/em yêu"
   - Chúc mãi bên nhau, yêu thương trọn đời` :
                    relationship.toLowerCase().includes('bạn') || relationship.toLowerCase().includes('đồng nghiệp') ?
                        `- Thân thiện, vui vẻ, có thể hài hước nhẹ
   - Chúc thành công, thăng tiến, phát tài` :
                        `- Thân mật, gần gũi: "Chúc anh/chị/em"
   - Chúc hạnh phúc, thành công, vạn sự như ý`}

4️⃣ CẤU TRÚC LỜI CHÚC (2-4 câu):
   📍 Câu mở: Xưng hô + Tên "${name}" + Chào năm Bính Ngọ 2026
   📍 Câu giữa: Lời chúc gắn với nghề "${profession}" + hình ảnh ngựa
   📍 Câu kết: Lời chúc ấm áp theo mối quan hệ + 1-2 emoji (🧧🐴🎊🌸💰)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
❌ TUYỆT ĐỐI TRÁNH:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Lời chúc chung chung có thể copy cho người khác
- Không nhắc đến nghề nghiệp hoặc năm Bính Ngọ
- Quá dài (>4 câu) hoặc quá ngắn (<2 câu)
- Emoji quá nhiều (>3) hoặc không phù hợp

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📤 OUTPUT:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Chỉ trả về lời chúc hoàn chỉnh, KHÔNG giải thích hay thêm gì khác.
Lời chúc phải ĐỘC ĐÁO, SÁNG TẠO, chỉ phù hợp với "${name}" - "${profession}".`
}
