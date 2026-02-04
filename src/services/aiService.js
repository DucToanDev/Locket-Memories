// AI Service để tạo lời chúc Tết
import { AI_PROMPT_CONFIG } from '@/config/inputConfig'

const GEMINI_API_KEY = 'AIzaSyDplnRgwmAEETC0cafkjbDiD9DqS-TQ550'
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

export async function generateTetWish(input1, input2, input3) {
    // input1 = Tên người nhận, input2 = Mối quan hệ, input3 = Nghề nghiệp

    const prompt = `Bạn là chuyên gia tạo lời chúc Tết năm Bính Ngọ 2026.

THÔNG TIN NGƯỜI NHẬN:
- Tên: ${input1}
- Mối quan hệ với người gửi: ${input2}
- Nghề nghiệp: ${input3}

YÊU CẦU TẠO LỜI CHÚC:
1. Độ dài: 2-3 câu ngắn gọn
2. BẮT BUỘC có ít nhất 1 thành ngữ năm Ngọ: "Mã đáo thành công", "Vạn mã phi nước kiệu", "Ngựa phi vạn dặm", hoặc "Tuấn mã hùng phong"
3. BẮT BUỘC có từ ngữ liên quan đến nghề "${input3}" (VD: Coder thì "code không bug", Marketing thì "chiến dịch viral"...)
4. Giọng điệu phù hợp với mối quan hệ "${input2}"
5. Có 1-2 emoji phù hợp (🐴🧧🎊💰🌸)

VÍ DỤ LỜI CHÚC TỐT:
- Cho Coder tên Toàn, là Anh: "Chúc anh Toàn năm Bính Ngọ 2026 Mã đáo thành công! Code chạy mượt như ngựa phi, deploy không bug, lương thưởng phi nước đại! 🐴💰"
- Cho Bác sĩ tên Hải, là Cha: "Kính chúc Cha Hải năm Ngựa 2026 sức khỏe dồi dào! Bệnh nhân bình an như tuấn mã hùng phong, y đức tỏa sáng muôn nơi! 🧧🌸"

Trả về JSON:
{
  "loi_chuc": "Lời chúc hoàn chỉnh ở đây",
  "so_may_man": "số 2 chữ số từ 00-99",
  "giai_thich_so": "Giải thích ngắn về số may mắn",
  "mau_sac": {
    "ten": "Tên màu đẹp (VD: Đỏ Phú Quý)",
    "hex": "#mã màu hex",
    "giai_thich": "Giải thích ngắn về màu"
  }
}

CHỈ TRẢ VỀ JSON, KHÔNG GIẢI THÍCH GÌ THÊM.`

    // Retry logic với delay khi gặp rate limit
    const maxRetries = 3

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: prompt }]
                    }],
                    generationConfig: {
                        temperature: 0.9,
                        maxOutputTokens: 1500,
                    }
                })
            })

            // Xử lý rate limit
            if (response.status === 429) {
                const waitTime = attempt * 2000 // 2s, 4s, 6s
                console.log(`Rate limit hit, waiting ${waitTime / 1000}s before retry ${attempt}/${maxRetries}...`)
                await new Promise(r => setTimeout(r, waitTime))
                continue
            }

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`)
            }

            const data = await response.json()
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text

            if (!text) {
                throw new Error('No response from AI')
            }

            console.log('AI Response:', text) // Debug log

            // Thử parse JSON từ response - xử lý nhiều format
            let jsonStr = text

            // Nếu có markdown code block, lấy nội dung bên trong
            const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/)
            if (codeBlockMatch) {
                jsonStr = codeBlockMatch[1]
            }

            // Tìm JSON object
            const jsonMatch = jsonStr.match(/\{[\s\S]*\}/)
            if (jsonMatch) {
                try {
                    const result = JSON.parse(jsonMatch[0])
                    return {
                        wish: result.loi_chuc || result.wish || '',
                        luckyNumber: result.so_may_man || result.luckyNumber || '88',
                        numberExplanation: result.giai_thich_so || result.numberExplanation || '',
                        luckyColor: {
                            name: result.mau_sac?.ten || result.luckyColor?.name || 'Đỏ Phú Quý',
                            hex: result.mau_sac?.hex || result.luckyColor?.hex || '#E74C3C',
                            explanation: result.mau_sac?.giai_thich || result.luckyColor?.explanation || ''
                        }
                    }
                } catch (parseError) {
                    console.error('JSON Parse Error:', parseError, 'Text:', jsonMatch[0])
                }
            }

            throw new Error('Invalid JSON response')
        } catch (error) {
            console.error(`AI Error (attempt ${attempt}/${maxRetries}):`, error)

            // Nếu là lần thử cuối, trả về fallback
            if (attempt === maxRetries) {
                console.log('All retries failed, using fallback result')
                return generateFallbackResult(input1, input2, input3)
            }

            // Chờ trước khi thử lại
            await new Promise(r => setTimeout(r, attempt * 1000))
        }
    }

    // Fallback nếu tất cả đều thất bại
    return generateFallbackResult(input1, input2, input3)
}

// Kết quả dự phòng nếu API lỗi
function generateFallbackResult(input1, input2, input3) {
    const wishes = [
        `🧧 Chúc ${input2} ${input1} năm Bính Ngọ 2026 Mã đáo thành công! Là ${input3} giỏi giang, năm mới thăng tiến vượt bậc! 🐴💰`,
        `🌸 Kính chúc ${input2} ${input1} năm Ngựa 2026 vạn sự như ý! ${input3} phi nước đại, sự nghiệp hanh thông! �`,
        `✨ ${input2} ${input1} ơi, năm Bính Ngọ tuấn mã hùng phong! Là ${input3} xuất sắc, năm mới phú quý song toàn! 🧧🐴`,
    ]

    const numbers = ['68', '88', '39', '56', '79']
    const explanations = [
        'Số 68 tượng trưng cho Lộc Phát, mang đến may mắn và thịnh vượng',
        'Số 88 là con số đại cát, biểu tượng của sự phát đạt và thành công',
        'Số 39 mang năng lượng tích cực, hứa hẹn một năm thuận lợi',
    ]

    const colors = [
        { name: 'Đỏ Phú Quý', hex: '#E74C3C', explanation: 'Màu đỏ tượng trưng cho may mắn và thịnh vượng trong năm mới' },
        { name: 'Vàng Hoàng Kim', hex: '#F1C40F', explanation: 'Màu vàng kim mang đến tài lộc và sự giàu sang phú quý' },
        { name: 'Xanh Thịnh Vượng', hex: '#1ABC9C', explanation: 'Màu xanh ngọc giúp cân bằng và mang lại sự bình an' },
        { name: 'Cam Phát Đạt', hex: '#E67E22', explanation: 'Màu cam tươi sáng mang lại năng lượng tích cực và thành công' },
        { name: 'Hồng Đào May Mắn', hex: '#FF6B9D', explanation: 'Màu hồng đào tượng trưng cho tình yêu và hạnh phúc viên mãn' },
    ]

    const idx = Math.floor(Math.random() * wishes.length)
    const colorIdx = Math.floor(Math.random() * colors.length)
    return {
        wish: wishes[idx],
        luckyNumber: numbers[Math.floor(Math.random() * numbers.length)],
        numberExplanation: explanations[Math.floor(Math.random() * explanations.length)],
        luckyColor: colors[colorIdx]
    }
}
