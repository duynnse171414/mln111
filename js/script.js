// script.js

// Biến toàn cục
let currentQuestions = [];
let usedQuestions = []; // Lưu các câu hỏi đã dùng
let quizStats = {
    count: 0,
    bestScore: 0,
    totalScore: 0
};

// Ngân hàng câu hỏi
const questionBank = [
    // Câu hỏi về khái niệm cơ bản
    {
        question: "Trào lưu 'Nằm yên mặc kệ đời' xuất hiện từ nước nào?",
        options: ["Nhật Bản", "Hàn Quốc", "Trung Quốc", "Việt Nam"],
        correct: 2
    },
    {
        question: "Thuật ngữ 'tang ping' có nghĩa là gì?",
        options: ["Đứng thẳng", "Nằm yên", "Chạy nhanh", "Nhảy cao"],
        correct: 1
    },
    {
        question: "Nguyên nhân chính dẫn đến trào lưu 'nằm yên' là gì?",
        options: ["Do thời tiết", "Áp lực xã hội và cạnh tranh khốc liệt", "Do công nghệ", "Do văn hóa truyền thống"],
        correct: 1
    },
    {
        question: "Trào lưu 'nằm yên' thể hiện thái độ sống như thế nào?",
        options: ["Tích cực phấn đấu", "Tiêu cực, từ bỏ nỗ lực", "Cân bằng cuộc sống", "Học hỏi liên tục"],
        correct: 1
    },
    {
        question: "Đặc điểm của lối sống 'nằm yên' là gì?",
        options: ["Cạnh tranh mạnh mẽ", "Sống tối thiểu, không cạnh tranh", "Đầu tư tương lai", "Mở rộng mối quan hệ"],
        correct: 1
    },
    
    // Câu hỏi về lý luận nhận thức duy vật biện chứng
    {
        question: "Theo lý luận nhận thức duy vật biện chứng, mối quan hệ giữa tồn tại và ý thức như thế nào?",
        options: ["Ý thức quyết định tồn tại", "Tồn tại và ý thức độc lập", "Tồn tại quyết định ý thức", "Không có mối quan hệ"],
        correct: 2
    },
    {
        question: "Trào lưu 'nằm yên' vi phạm nguyên tắc nào của nhận thức?",
        options: ["Tính khách quan", "Tính tích cực, sáng tạo", "Tính hệ thống", "Tính logic"],
        correct: 1
    },
    {
        question: "Thực tiễn đóng vai trò gì trong nhận thức?",
        options: ["Chỉ là mục đích", "Chỉ là cơ sở", "Là cơ sở, động lực, mục đích và tiêu chuẩn", "Không có vai trò"],
        correct: 2
    },
    {
        question: "Con đường nhận thức theo duy vật biện chứng bao gồm:",
        options: ["Chỉ có tư duy", "Trực quan sinh động → tư duy trừu tượng → thực tiễn", "Chỉ có thực tiễn", "Chỉ có trực quan"],
        correct: 1
    },
    {
        question: "Vai trò của chủ thể trong nhận thức là:",
        options: ["Hoàn toàn thụ động", "Tích cực, sáng tạo", "Không có vai trò", "Chỉ quan sát"],
        correct: 1
    },
    {
        question: "Trào lưu 'nằm yên' thể hiện nhận thức ở giai đoạn nào?",
        options: ["Tư duy trừu tượng", "Thực tiễn", "Nhận thức cảm tính", "Nhận thức lý tính"],
        correct: 2
    },
    {
        question: "Nhận thức đúng đắn phải có đặc điểm gì?",
        options: ["Chủ quan", "Phản ánh đúng hiện thực khách quan", "Không thay đổi", "Tùy tiện"],
        correct: 1
    },
    {
        question: "Quy luật biện chứng cơ bản nhất là gì?",
        options: ["Quy luật thống nhất và đấu tranh của các mặt đối lập", "Quy luật phủ định của phủ định", "Quy luật chuyển hóa từ lượng sang chất", "Quy luật nhân quả"],
        correct: 0
    },
    
    // Câu hỏi về phân tích trào lưu
    {
        question: "Trào lưu 'nằm yên' làm suy thoái vai trò gì của con người?",
        options: ["Vai trò khách thể", "Vai trò chủ thể", "Vai trò quan sát", "Vai trò học tập"],
        correct: 1
    },
    {
        question: "Bản chất của con người theo quan điểm duy vật lịch sử là:",
        options: ["Tồn tại thông qua suy nghĩ", "Tồn tại thông qua hoạt động thực tiễn", "Tồn tại thông qua ngủ nghỉ", "Không có bản chất cụ thể"],
        correct: 1
    },
    {
        question: "Để giải quyết mâu thuẫn xã hội, cần:",
        options: ["Tránh né", "Nằm yên", "Hoạt động thực tiễn", "Chỉ suy nghĩ"],
        correct: 2
    },
    {
        question: "Theo quan điểm duy vật biện chứng, xã hội có tính chất:",
        options: ["Tĩnh tại, không thay đổi", "Biện chứng, vận động phát triển", "Hỗn loạn", "Ngẫu nhiên"],
        correct: 1
    },
    {
        question: "Trào lưu 'nằm yên' thể hiện thái độ như thế nào với thực tiễn?",
        options: ["Tham gia tích cực", "Cắt đứt mối liên hệ với thực tiễn", "Kết hợp lý thuyết với thực tiễn", "Ưu tiên thực tiễn"],
        correct: 1
    },
    {
        question: "Sự sai lệch trong nhận thức của trào lưu 'nằm yên' là gì?",
        options: ["Hiểu đúng hiện thực", "Coi hoàn cảnh khó khăn là bất biến", "Thấy được khả năng thay đổi", "Nhận thức tích cực"],
        correct: 1
    },
    
    // Câu hỏi về triết học Marx
    {
        question: "Câu nói của Marx: 'Triết gia chỉ giải thích thế giới...' nhấn mạnh điều gì?",
        options: ["Tầm quan trọng của lý thuyết", "Cần phải thay đổi thế giới", "Không cần hiểu thế giới", "Chỉ cần suy nghĩ"],
        correct: 1
    },
    {
        question: "Quan điểm duy vật về ý thức là:",
        options: ["Ý thức là sản phẩm của não bộ", "Ý thức tồn tại độc lập", "Ý thức là phản ánh hiện thực khách quan", "Ý thức là thần linh"],
        correct: 2
    },
    {
        question: "Theo Marx, thực tiễn quan trọng nhất là:",
        options: ["Thực tiễn tư duy", "Thực tiễn sản xuất vật chất", "Thực tiễn chính trị", "Thực tiễn khoa học"],
        correct: 1
    },
    {
        question: "Phương pháp biện chứng duy vật yêu cầu:",
        options: ["Nhìn nhận tĩnh tại", "Nhìn nhận phát triển, vận động", "Tách rời các hiện tượng", "Chỉ quan tâm bề ngoài"],
        correct: 1
    },
    
    // Câu hỏi về giải pháp
    {
        question: "Giải pháp tích cực cho trào lưu 'nằm yên' là:",
        options: ["Tiếp tục nằm yên", "Kết hợp nhận thức với thực tiễn", "Chỉ học lý thuyết", "Tránh xa xã hội"],
        correct: 1
    },
    {
        question: "Để nâng cao nhận thức đúng đắn, cần:",
        options: ["Hiểu đúng tính biện chứng của xã hội", "Chấp nhận hiện trạng", "Tránh mâu thuẫn", "Sống đơn giản"],
        correct: 0
    },
    {
        question: "Vai trò tích cực của bản thân thể hiện qua:",
        options: ["Thụ động chờ đợi", "Tích cực tham gia hoạt động xã hội", "Tự cô lập", "Phủ nhận hiện thực"],
        correct: 1
    },
    {
        question: "Thực tiễn giúp kiểm nghiệm nhận thức bằng cách:",
        options: ["Chỉ suy nghĩ", "Áp dụng vào cuộc sống thực tế", "Tránh hành động", "Lý thuyết suông"],
        correct: 1
    },
    {
        question: "Để thay đổi hiện thực, con người cần:",
        options: ["Nhận thức đúng đắn + hành động thực tiễn", "Chỉ cần nhận thức", "Chỉ cần hành động", "Không làm gì cả"],
        correct: 0
    },
    
    // Câu hỏi nâng cao
    {
        question: "Mâu thuẫn cơ bản của trào lưu 'nằm yên' là:",
        options: ["Giữa cá nhân và xã hội", "Giữa nhận thức tiêu cực và hiện thực khách quan", "Giữa lý tưởng và thực tế", "Giữa truyền thống và hiện đại"],
        correct: 1
    },
    {
        question: "Trào lưu 'nằm yên' phản ánh khủng hoảng gì trong xã hội?",
        options: ["Khủng hoảng kinh tế", "Khủng hoảng nhận thức và giá trị", "Khủng hoảng môi trường", "Khủng hoảng công nghệ"],
        correct: 1
    },
    {
        question: "Nguyên tắc biện chứng yêu cầu xem xét vấn đề:",
        options: ["Một cách đơn giản", "Trong mối liên hệ và vận động", "Tách biệt nhau", "Không thay đổi"],
        correct: 1
    },
    {
        question: "Ý thức có tính tích cực thể hiện ở khả năng:",
        options: ["Phản ánh thụ động", "Cải tạo hiện thực khách quan", "Tồn tại độc lập", "Không thay đổi"],
        correct: 1
    }
];

/**
 * Tạo quiz ngẫu nhiên
 */
function generateQuiz() {
    // Lọc ra các câu hỏi chưa sử dụng
    const availableQuestions = questionBank.filter((_, index) => !usedQuestions.includes(index));
    
    // Nếu không còn đủ câu hỏi mới, reset danh sách đã dùng
    if (availableQuestions.length < 5) {
        usedQuestions = [];
        const shuffled = questionBank.sort(() => 0.5 - Math.random());
        currentQuestions = shuffled.slice(0, 5);
        // Lưu index của các câu hỏi được chọn
        currentQuestions.forEach(q => {
            const index = questionBank.findIndex(item => item.question === q.question);
            usedQuestions.push(index);
        });
    } else {
        // Chọn ngẫu nhiên 5 câu từ các câu chưa dùng
        const shuffled = availableQuestions.sort(() => 0.5 - Math.random());
        currentQuestions = shuffled.slice(0, 5);
        // Lưu index của các câu hỏi được chọn
        currentQuestions.forEach(q => {
            const index = questionBank.findIndex(item => item.question === q.question);
            usedQuestions.push(index);
        });
    }

    const container = document.getElementById('questionsContainer');
    container.innerHTML = '';

    currentQuestions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.innerHTML = `
            <h4>Câu ${index + 1}: ${q.question}</h4>
            ${q.options.map((option, optIndex) => `
                <div class="option" onclick="selectOption(${index}, ${optIndex})">
                    <input type="radio" name="question${index}" value="${optIndex}" id="q${index}_${optIndex}">
                    <label for="q${index}_${optIndex}">${String.fromCharCode(65 + optIndex)}. ${option}</label>
                </div>
            `).join('')}
        `;
        container.appendChild(questionDiv);
    });

    document.getElementById('quizContainer').classList.add('active');
    document.getElementById('submitBtn').disabled = false;
    document.getElementById('submitBtn').textContent = 'Nộp Bài';
    document.getElementById('quizResult').innerHTML = '';
    document.getElementById('resetBtn').style.display = 'none';
    
    // Reset option styles
    setTimeout(() => {
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.style.backgroundColor = '';
            option.style.border = '';
        });
    }, 100);
}

/**
 * Chọn một lựa chọn
 */
function selectOption(questionIndex, optionIndex) {
    const radio = document.getElementById(`q${questionIndex}_${optionIndex}`);
    radio.checked = true;
}

/**
 * Nộp bài quiz
 */
function submitQuiz() {
    let score = 0;
    const results = [];

    currentQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        const selectedValue = selected ? parseInt(selected.value) : -1;
        
        if (selectedValue === q.correct) {
            score++;
            results.push({ question: index, correct: true, selected: selectedValue, correctAnswer: q.correct });
        } else {
            results.push({ question: index, correct: false, selected: selectedValue, correctAnswer: q.correct });
        }
    });

    // Cập nhật thống kê
    quizStats.count++;
    quizStats.totalScore += score;
    if (score > quizStats.bestScore) {
        quizStats.bestScore = score;
    }

    displayResults(score, results);
    updateStats();
}

/**
 * Hiển thị kết quả quiz
 */
function displayResults(score, results) {
    const resultDiv = document.getElementById('quizResult');
    let resultClass, resultMessage;

    if (score >= 4) {
        resultClass = 'good';
        resultMessage = '🎉 Xuất sắc!';
    } else if (score >= 2) {
        resultClass = 'average';
        resultMessage = '👍 Khá tốt!';
    } else {
        resultClass = 'poor';
        resultMessage = '📚 Cần ôn tập thêm!';
    }

    resultDiv.className = `quiz-result ${resultClass}`;
    resultDiv.innerHTML = `
        <div>${resultMessage}</div>
        <div>Điểm số: ${score}/5 câu đúng (${(score/5*100).toFixed(0)}%)</div>
    `;

    // Hiển thị đáp án
    results.forEach((result, index) => {
        const questionDiv = document.querySelector(`.question:nth-child(${index + 1})`);
        const options = questionDiv.querySelectorAll('.option');
        
        options.forEach((option, optIndex) => {
            if (optIndex === result.correctAnswer) {
                option.style.backgroundColor = '#d4edda';
                option.style.border = '2px solid #28a745';
            } else if (optIndex === result.selected && !result.correct) {
                option.style.backgroundColor = '#f8d7da';
                option.style.border = '2px solid #dc3545';
            }
        });
    });

    document.getElementById('submitBtn').disabled = true;
    document.getElementById('submitBtn').textContent = '✅ Đã nộp bài';
    document.getElementById('resetBtn').style.display = 'block';
}

/**
 * Reset quiz về trạng thái ban đầu
 */
function resetQuiz() {
    document.getElementById('quizContainer').classList.remove('active');
    document.getElementById('quizResult').innerHTML = '';
    currentQuestions = [];
}

/**
 * Cập nhật thống kê quiz
 */
function updateStats() {
    const statsDiv = document.getElementById('quizStats');
    const avgScore = quizStats.count > 0 ? (quizStats.totalScore / quizStats.count / 5 * 100).toFixed(1) : 0;
    
    document.getElementById('quizCount').textContent = quizStats.count;
    document.getElementById('bestScore').textContent = quizStats.bestScore;
    document.getElementById('avgScore').textContent = avgScore;
    document.getElementById('usedCount').textContent = usedQuestions.length;
    
    if (quizStats.count > 0) {
        statsDiv.style.display = 'block';
    }
}

// Các event listener khi DOM đã load xong
document.addEventListener('DOMContentLoaded', function() {
    // Có thể thêm các khởi tạo khác ở đây
    console.log('Trang web đã load xong!');
});