console.log('Report page script loaded');

const firebaseConfig = {
  apiKey: "AIzaSyBR6z73JSpH1ASk5miurP7D11jAUe0dC3w",
  authDomain: "hcmute-survey-d9adf.firebaseapp.com",
  databaseURL: "https://hcmute-survey-d9adf-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "hcmute-survey-d9adf",
  storageBucket: "hcmute-survey-d9adf.firebasestorage.app",
  messagingSenderId: "186143325355",
  appId: "1:186143325355:web:6c34d2ab4f401fe659cbee",
  measurementId: "G-BYL6BZQY8D"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const palette = [
  '#8a9efb', '#7dd3f5', '#f5a7c9', '#f4c76b', '#a3d291', '#b7a0ff', '#f9bfaa', '#6cb5d7', '#8dcda7', '#d3a5f9'
];

const topicQuestionMeta = {
  'Cơ sở vật chất': [
    {
      text: "Bạn thường xuyên 'cắm cọc' học tập tại khu vực nào nhất?",
      type: 'datalist',
      options: [
        'Tòa nhà Trung tâm',
        'Khu A (Cũ nhưng chất)',
        'Khu B',
        'Khu C (Huyền thoại)',
        'Khu D',
        'Khu E (Vọc vạch)',
        'Khu F',
        'Xưởng thực hành'
      ]
    },
    {
      text: "Những 'nỗi khổ' bạn thường xuyên gặp phải? (Chọn nhiều)",
      type: 'multi-check',
      options: [
        "Wifi 'lúc có lúc không'",
        'Kẹt thang máy tòa Trung tâm',
        'Máy lạnh khu C/E hoạt động kém',
        'Nhà vệ sinh quá tải/không sạch',
        'Hết chỗ gửi xe giờ cao điểm',
        'Ổ cắm điện bị hỏng/thiếu'
      ]
    },
    {
      text: "Độ 'mượt' của thang máy tòa nhà Trung tâm vào giờ cao điểm?",
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '😫', label: 'Đợi cả thanh xuân' },
        { value: 2, emoji: '😒', label: 'Rất lâu' },
        { value: 3, emoji: '😐', label: 'Bình thường' },
        { value: 4, emoji: '🙂', label: 'Tạm ổn' },
        { value: 5, emoji: '🚀', label: 'Rất nhanh' }
      ]
    },
    {
      text: 'Chất lượng bàn ghế và không gian tại các phòng lý thuyết?',
      type: 'radio',
      options: ['Hiện đại/Sạch sẽ', 'Ổn trong tầm giá', 'Hơi cũ nhưng dùng được', 'Cần thanh lý gấp']
    },
    {
      text: 'Bạn đánh giá độ phủ sóng Wifi của trường ở mức mấy sao?',
      type: 'star-rating',
      maxStars: 5
    },
    {
      text: 'Mức độ hài lòng về hệ thống bãi giữ xe của trường?',
      type: 'slider',
      min: 0,
      max: 100,
      step: 1
    },
    {
      text: 'Hệ thống âm thanh/máy chiếu có gây gián đoạn buổi học không?',
      type: 'radio',
      options: ['Luôn ổn định', 'Thỉnh thoảng lỗi', 'Hay bị lỗi kết nối', 'Rất tệ']
    },
    {
      text: 'Cảnh quan và không gian xanh (ghế đá, sân trường) để nghỉ ngơi?',
      type: 'radio',
      options: ['Tuyệt vời', 'Tốt', 'Cũng bình thường', 'Kém']
    },
    {
      text: 'Bạn đánh giá tổng thể diện mạo UTE so với các trường khác?',
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '💩', label: 'Thua xa' },
        { value: 2, emoji: '😟', label: 'Hơi cũ' },
        { value: 3, emoji: '😐', label: 'Ngang bằng' },
        { value: 4, emoji: '✨', label: 'Khá đẹp' },
        { value: 5, emoji: '🔥', label: 'Xịn nhất Thủ Đức' }
      ]
    },
    {
      text: 'Bạn muốn trường ưu tiên sửa chữa/nâng cấp khu vực nào nhất?',
      type: 'textarea',
      placeholder: 'Ví dụ: Nhà vệ sinh khu B, Thêm máy lạnh khu E...'
    }
  ],
  'Chất lượng giảng viên': [
    {
      text: 'Giảng viên của bạn có thường xuyên sử dụng LMS/UTEx không?',
      type: 'radio',
      options: ['Rất tích cực', 'Có sử dụng', 'Ít khi', 'Không bao giờ']
    },
    {
      text: "Thái độ của thầy cô đối với các câu hỏi 'ngây ngô' của sinh viên?",
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '😤', label: 'Gắt gỏng' },
        { value: 2, emoji: '🤨', label: 'Hơi khó tính' },
        { value: 3, emoji: '😐', label: 'Bình thường' },
        { value: 4, emoji: '🙂', label: 'Nhiệt tình' },
        { value: 5, emoji: '❤️', label: 'Rất tận tâm' }
      ]
    },
    {
      text: 'Bạn thích phong cách giảng dạy nào nhất?',
      type: 'datalist',
      options: ['Thực hành thực tế', 'Lý thuyết chuyên sâu', 'Vừa học vừa chơi/Game', 'Giải bài tập liên tục']
    },
    {
      text: 'Những điểm cộng của giảng viên UTE trong mắt bạn? (Chọn nhiều)',
      type: 'multi-check',
      options: ['Kiến thức thực tế cực giỏi', 'Thương sinh viên', 'Chấm điểm công bằng', 'Hỗ trợ ngoài giờ tận tình', 'Hài hước, giảm stress']
    },
    {
      text: 'Độ khó của các bài kiểm tra/thi so với kiến thức trên lớp?',
      type: 'star-rating',
      maxStars: 5
    },
    {
      text: 'Khả năng truyền cảm hứng và định hướng nghề nghiệp của thầy cô?',
      type: 'slider',
      min: 0,
      max: 100,
      step: 1
    },
    {
      text: 'Giảng viên có cập nhật các công nghệ/xu hướng mới vào bài giảng không?',
      type: 'radio',
      options: ['Luôn cập nhật', 'Có cập nhật', 'Hầu như không', 'Lạc hậu']
    },
    {
      text: "Mức độ 'ám ảnh' của bạn đối với việc bị check-in/điểm danh?",
      type: 'star-rating',
      maxStars: 5
    },
    {
      text: 'Bạn đánh giá mức độ chuyên nghiệp của bộ phận Giáo vụ khoa?',
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '🙄', label: 'Khó gần' },
        { value: 2, emoji: '😟', label: 'Chưa hỗ trợ tốt' },
        { value: 3, emoji: '😐', label: 'Bình thường' },
        { value: 4, emoji: '😊', label: 'Hỗ trợ tốt' },
        { value: 5, emoji: '🥰', label: 'Tuyệt vời' }
      ]
    },
    {
      text: 'Gửi một lời nhắn nhủ chân thành đến quý Thầy/Cô...',
      type: 'textarea',
      placeholder: 'Chia sẻ tâm tư của bạn...'
    }
  ],
  'Khu vực thư viện': [
    {
      text: 'Mục đích chính bạn vào thư viện là gì?',
      type: 'datalist',
      options: ['Mượn/Trả sách', 'Ngủ máy lạnh', 'Học nhóm', 'Sống ảo/Check-in', 'Xài ké PC/Wifi']
    },
    {
      text: "Độ 'mát mẻ' của máy lạnh thư viện (tầng 2 khu A và tầng hầm)?",
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '🥵', label: 'Nóng' },
        { value: 2, emoji: '⛅', label: 'Hơi ấm' },
        { value: 3, emoji: '🍃', label: 'Vừa đủ' },
        { value: 4, emoji: '❄️', label: 'Mát rượi' },
        { value: 5, emoji: '🥶', label: 'Đóng băng' }
      ]
    },
    {
      text: 'Bạn đánh giá kho tài liệu số (E-book) của trường như thế nào?',
      type: 'star-rating',
      maxStars: 5
    },
    {
      text: 'Những tiện ích bạn hài lòng nhất tại thư viện? (Chọn nhiều)',
      type: 'multi-check',
      options: ['Phòng học nhóm riêng tư', 'Khu vực ghế lười', 'Máy tính tra cứu nhanh', 'Thái độ nhân viên nhẹ nhàng', 'Không gian yên tĩnh tuyệt đối']
    },
    {
      text: "Tình trạng 'giữ chỗ' nhưng không có người ngồi tại thư viện?",
      type: 'radio',
      options: ['Rất phổ biến/Khó chịu', 'Thỉnh thoảng thấy', 'Hiếm khi', 'Không quan tâm']
    },
    {
      text: 'Mức độ hài lòng về quy trình mượn/trả sách tự động?',
      type: 'slider',
      min: 0,
      max: 100,
      step: 1
    },
    {
      text: 'Hệ thống đèn chiếu sáng tại các khu tự học?',
      type: 'star-rating',
      maxStars: 5
    },
    {
      text: 'Thái độ hỗ trợ của các anh/chị thủ thư?',
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '😡', label: 'Khó chịu' },
        { value: 2, emoji: '😕', label: 'Hơi thờ ơ' },
        { value: 3, emoji: '😐', label: 'Bình thường' },
        { value: 4, emoji: '🙂', label: 'Nhiệt tình' },
        { value: 5, emoji: '😇', label: 'Cực kỳ thân thiện' }
      ]
    },
    {
      text: 'Bạn có thấy thư viện mở cửa đủ thời gian cho nhu cầu của mình?',
      type: 'radio',
      options: ['Cần mở 24/7', 'Đã đủ', 'Nên mở thêm cuối tuần', 'Nên đóng cửa muộn hơn']
    },
    {
      text: 'Đề xuất thêm tiện ích cho thư viện (Ví dụ: Thêm ổ cắm, cafe...)',
      type: 'textarea',
      placeholder: 'Ý tưởng của bạn là...'
    }
  ],
  'Khu vực ăn uống': [
    {
      text: 'Bạn thường ăn trưa ở đâu?',
      type: 'datalist',
      options: ['Căng tin Thành Đạt', 'Căng tin KTX D1', 'Cơm tiệm cổng trước/sau trường', 'Ghé quán Cafe/Circle K', 'Mang cơm nhà']
    },
    {
      text: 'Mức giá trung bình một bữa ăn tại trường có phù hợp túi tiền SV?',
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '💸', label: 'Quá đắt' },
        { value: 2, emoji: '😟', label: 'Hơi cao' },
        { value: 3, emoji: '👌', label: 'Hợp lý' },
        { value: 4, emoji: '🥗', label: 'Rẻ' },
        { value: 5, emoji: '🥰', label: 'Rất hời' }
      ]
    },
    {
      text: 'Chất lượng vệ sinh an toàn thực phẩm theo cảm nhận của bạn?',
      type: 'star-rating',
      maxStars: 5
    },
    {
      text: 'Bạn mong muốn căng tin bán thêm món gì? (Chọn nhiều)',
      type: 'multi-check',
      options: ['Đồ ăn healthy/Eat clean', 'Nước ép/Trà sữa', 'Thức ăn nhanh (Fastfood)', 'Món đặc sản vùng miền', 'Bánh mì/Đồ ăn nhẹ', { label: 'Khác', isInput: true, placeholder: 'Nhập món bạn muốn...' }]
    },
    {
      text: 'Tốc độ phục vụ vào giờ cao điểm (11h-12h)?',
      type: 'radio',
      options: ['Nhanh chóng', 'Chờ chút xíu', 'Đợi khá lâu', 'Quá chậm/Hết món']
    },
    {
      text: 'Không gian chỗ ngồi tại căng tin như thế nào?',
      type: 'star-rating',
      maxStars: 5
    },
    {
      text: 'Độ đa dạng của thực đơn hàng ngày?',
      type: 'slider',
      min: 0,
      max: 100,
      step: 1
    },
    {
      text: 'Thái độ của nhân viên bán hàng/phục vụ?',
      type: 'emoji-rating',
      options: [
        { value: 1, emoji: '😤', label: 'Khó chịu' },
        { value: 2, emoji: '😒', label: 'Lạnh lùng' },
        { value: 3, emoji: '😐', label: 'Bình thường' },
        { value: 4, emoji: '😊', label: 'Vui vẻ' },
        { value: 5, emoji: '😍', label: 'Rất nồng hậu' }
      ]
    },
    {
      text: 'Bạn có hài lòng với hình thức thanh toán (Tiền mặt/Chuyển khoản)?',
      type: 'radio',
      options: ['Rất tiện', 'Bình thường', 'Bất tiện/Nên thêm mã QR']
    },
    {
      text: 'Góp ý để cải thiện trải nghiệm ăn uống tại UTE',
      type: 'textarea',
      placeholder: 'Góp ý của bạn...'
    }
  ]
};

function getQuestionMeta(topic, key) {
  const match = key.match(/^q(\d+)$/i);
  if (!match) return null;
  const index = Number(match[1]) - 1;
  return topicQuestionMeta[topic]?.[index] || null;
}

function getQuestionText(topic, key) {
  const meta = getQuestionMeta(topic, key);
  return meta?.text || key;
}

function formatAnswerValue(topic, key, rawValue) {
  const value = normalizeValue(rawValue);
  if (!value) return value;
  const meta = getQuestionMeta(topic, key);
  if (!meta) return value;

  if (meta.type === 'emoji-rating' && Array.isArray(meta.options)) {
    const option = meta.options.find(opt => String(opt.value) === String(value));
    return option ? `${option.emoji} ${option.label}` : value;
  }

  if (meta.type === 'star-rating') {
    return `${value} sao`;
  }

  if (meta.type === 'slider') {
    return `${value}%`;
  }

  return value;
}

function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function getReportTopic() {
  return window.fixedReportTopic || getQueryParam('topic');
}

function getColor(index) {
  return palette[index % palette.length];
}

function getChartMode(entries) {
  const longText = entries.some(item => item.label.length > 30);
  const manyOptions = entries.length > 8;
  if (manyOptions || longText) {
    return 'text';
  }
  return entries.length <= 4 ? 'pie' : 'bar';
}

function buildPieBackground(entries) {
  if (!entries.length) return 'none';
  let offset = 0;
  return entries.map((entry, index) => {
    const percent = entry.percent;
    const color = getColor(index);
    const segment = `${color} ${offset}% ${offset + percent}%`;
    offset += percent;
    return segment;
  }).join(', ');
}

function normalizeValue(value) {
  if (value === undefined || value === null) return '';
  return String(value).trim();
}

function normalizeLabelForMatch(text) {
  return normalizeValue(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/gi, '')
    .trim();
}

function getOptionLabel(option) {
  if (typeof option === 'string') return option;
  return option?.label || '';
}

function findMatchingOption(options, value) {
  if (!Array.isArray(options)) return null;
  const normalizedValue = normalizeLabelForMatch(value);
  if (!normalizedValue) return null;

  const exactMatch = options.find(opt => normalizeLabelForMatch(getOptionLabel(opt)) === normalizedValue);
  if (exactMatch) return getOptionLabel(exactMatch);

  const containsMatch = options.find(opt => normalizeLabelForMatch(getOptionLabel(opt)).includes(normalizedValue));
  if (containsMatch) return getOptionLabel(containsMatch);

  const reverseMatch = options.find(opt => normalizedValue.includes(normalizeLabelForMatch(getOptionLabel(opt))));
  if (reverseMatch) return getOptionLabel(reverseMatch);

  return null;
}

function getCanonicalAnswer(topic, key, rawValue) {
  const value = normalizeValue(rawValue);
  if (!value) return null;
  const meta = getQuestionMeta(topic, key);
  if (!meta) return null;

  if (meta.type === 'emoji-rating' && Array.isArray(meta.options)) {
    const option = meta.options.find(opt => String(opt.value) === String(value));
    return option ? `${option.emoji} ${option.label}` : null;
  }

  if (meta.type === 'star-rating') {
    const score = Number(value);
    if (!Number.isFinite(score) || score < 1 || score > meta.maxStars) return null;
    return `${score} sao`;
  }

  if (meta.type === 'slider') {
    const score = Number(value);
    if (!Number.isFinite(score) || score < meta.min || score > meta.max) return null;
    return `${score}%`;
  }

  if (meta.type === 'textarea') {
    return value;
  }

  if (meta.type === 'datalist' || meta.type === 'radio') {
    return findMatchingOption(meta.options, value);
  }

  if (meta.type === 'multi-check') {
    if (value.toLowerCase().startsWith('khác:')) {
      return value;
    }
    return findMatchingOption(meta.options, value);
  }

  return value;
}

function getQuestionOptionLabels(topic, key) {
  const meta = getQuestionMeta(topic, key);
  if (!meta) return [];

  if (meta.type === 'emoji-rating' && Array.isArray(meta.options)) {
    return meta.options.map(opt => `${opt.emoji} ${opt.label}`);
  }

  if (meta.type === 'star-rating') {
    return Array.from({ length: meta.maxStars }, (_, i) => `${i + 1} sao`);
  }

  if (meta.type === 'multi-check' && Array.isArray(meta.options)) {
    return meta.options.map(opt => getOptionLabel(opt));
  }

  if ((meta.type === 'datalist' || meta.type === 'radio') && Array.isArray(meta.options)) {
    return meta.options.map(opt => getOptionLabel(opt));
  }

  return [];
}

function showError(message) {
  const error = document.getElementById('report-error');
  error.style.display = 'block';
  error.innerText = message;
}

function renderReport(topic, responses) {
  const allResponses = Array.isArray(responses) ? responses : Object.values(responses || {});
  const topicResponses = allResponses.filter(r => r.topic === topic);
  const total = topicResponses.length;
  const totalField = document.getElementById('report-total');
  const topicField = document.getElementById('report-topic');
  const responseField = document.getElementById('report-response');
  const subtitle = document.getElementById('report-subtitle');
  const container = document.getElementById('report-charts-container');

  if (!totalField || !topicField || !responseField || !container || !subtitle) return;
  totalField.innerText = total;
  topicField.innerText = topic;
  responseField.innerText = total > 0 ? 'Đã nhận ' + total : 'Chưa có phản hồi';
  subtitle.innerText = total > 0 ? `Đang hiển thị ${total} phiếu khảo sát cho chủ đề ${topic}.` : 'Chưa có dữ liệu phản hồi cho chủ đề này.';

  if (total === 0) {
    container.innerHTML = '';
    return;
  }

  const summary = {};
  topicResponses.forEach(record => {
    const answers = record.answers || {};
    Object.entries(answers).forEach(([key, rawValue]) => {
      if (!rawValue) return;
      const meta = getQuestionMeta(topic, key);
      if (!meta) return;

      const rawPieces = String(rawValue)
        .split(',')
        .map(part => part.trim())
        .filter(Boolean);

      const pieces = rawPieces
        .map(part => getCanonicalAnswer(topic, key, part))
        .filter(Boolean);

      if (!pieces.length) return;
      if (!summary[key]) summary[key] = {};
      pieces.forEach(piece => {
        summary[key][piece] = (summary[key][piece] || 0) + 1;
      });
    });
  });

  const validKeys = Array.from((topicQuestionMeta[topic] || []).map((_, index) => `q${index + 1}`));
  const keys = validKeys.sort((a, b) => {
    const aNum = parseInt(a.replace(/\D/g, '')) || 0;
    const bNum = parseInt(b.replace(/\D/g, '')) || 0;
    return aNum - bNum;
  });

  container.innerHTML = keys.map((key, questionIndex) => {
    const meta = getQuestionMeta(topic, key);
    const counts = summary[key] || {};
    const optionLabels = getQuestionOptionLabels(topic, key);
    const allCounts = { ...counts };

    optionLabels.forEach(label => {
      if (!Object.prototype.hasOwnProperty.call(allCounts, label)) {
        allCounts[label] = 0;
      }
    });

    let entries = Object.entries(allCounts)
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => {
        if (b.count === a.count) return a.label.localeCompare(b.label, 'vi');
        return b.count - a.count;
      });

    const sum = entries.reduce((acc, item) => acc + item.count, 0);
    const mapped = entries.map((item, index) => ({
      label: item.label,
      count: item.count,
      percent: sum > 0 ? ((item.count / sum) * 100).toFixed(1) : '0.0',
      color: getColor(index)
    }));

    const pieBackground = buildPieBackground(mapped.map(item => ({ percent: Number(item.percent), label: item.label })));

    const legendHtml = mapped.map(item => `
      <div class="legend-item">
        <div class="legend-label-row">
          <span class="legend-swatch" style="background:${item.color};"></span>
          <span>${item.label}</span>
        </div>
        <strong>${item.count} (${item.percent}%)</strong>
      </div>
    `).join('');

    const mode = sum === 0 ? (meta?.type === 'textarea' ? 'text' : 'bar') : getChartMode(mapped);
    const barHtml = mapped.map(item => `
      <div class="bar-row">
        <div class="bar-label">${item.label}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${item.percent}%; background:${item.color};"></div>
        </div>
        <div class="bar-value">${item.percent}%</div>
      </div>
    `).join('');

    const textHtml = mapped.slice(0, 5).map(item => `
      <div class="text-answer-row">
        <div class="text-answer-label">${item.label}</div>
        <strong>${item.count} lượt</strong>
      </div>
    `).join('');

    const openTextHtml = entries.length > 0 ? entries.map(item => `
      <div class="text-answer-row">
        <div class="text-answer-label">${item.label}</div>
        <strong>${item.count} lượt</strong>
      </div>
    `).join('') : '<div class="topic-drilldown-empty">Chưa có phản hồi cho câu hỏi này.</div>';

    const chartContent = meta?.type === 'textarea'
      ? `
          <div class="text-answer-list">
            <div class="text-answer-note">Câu hỏi mở: hiển thị các phản hồi gần nhất.</div>
            ${openTextHtml}
          </div>
        `
      : mode === 'pie'
      ? `
          <div class="chart-grid">
            <div class="pie-chart" style="background: conic-gradient(${pieBackground});">
              <div class="pie-center">${sum}</div>
            </div>
            <div class="chart-legend">
              ${legendHtml}
            </div>
          </div>
        `
      : `
          <div class="bar-list">
            ${barHtml}
          </div>
        `;

    const subtitleText = meta?.type === 'textarea'
      ? 'Phần câu trả lời dạng văn bản mở.'
      : mode === 'pie'
      ? 'Biểu đồ tròn cho câu hỏi này'
      : 'Biểu đồ cột hiển thị tỷ lệ chọn';

    const questionText = getQuestionText(topic, key);
    return `
      <article class="chart-card">
        <div class="chart-card-header">
          <div>
            <h3>${questionText}</h3>
            <p class="question-subtitle">${subtitleText}</p>
          </div>
          <span class="chart-meta">${sum} phản hồi</span>
        </div>

        ${chartContent}
      </article>
    `;
  }).join('');
}

window.addEventListener('load', () => {
  const topic = getReportTopic();
  const title = document.getElementById('report-title');
  const subtitle = document.getElementById('report-subtitle');

  if (!topic) {
    showError('Không xác định chủ đề. Vui lòng mở trang có tham số topic.');
    if (subtitle) subtitle.innerText = 'Không có chủ đề để hiển thị.';
    return;
  }

  if (title) title.innerText = `Báo cáo: ${topic}`;
  if (subtitle) subtitle.innerText = 'Đang tải dữ liệu báo cáo...';

  db.ref('data/surveyResponses').once('value')
    .then(snapshot => {
      const responses = snapshot.val();
      renderReport(topic, responses || []);
    })
    .catch(error => {
      console.error('Lỗi tải dữ liệu:', error);
      showError('Không thể tải dữ liệu từ hệ thống. Vui lòng thử lại sau.');
      if (subtitle) subtitle.innerText = 'Lỗi tải dữ liệu.';
    });
});
