const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

// React 프론트엔드에서 요청할 수 있도록 CORS 허용
app.use(cors());

// JSON 데이터 받을 수 있도록 설정
app.use(express.json());

// 서버 상태 확인용 주소
app.get('/', (req, res) => {
  res.send('LOVE-BUG-SERVER 로컬 서버가 실행 중입니다.');
});

// React에서 문자열을 받아갈 API
app.get('/api/main', (req, res) => {
  res.send('Node.js 서버에서 보낸 문자열입니다.');
});

// React에서 보낸 문자열을 받는 API
app.post('/api/main', (req, res) => {
  const { text } = req.body;

  console.log('React에서 받은 문자열:', text);

  res.json({
    message: '문자열을 성공적으로 받았습니다.',
    receivedText: text,
  });
});

// 서버 실행
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("서버가 시작했습니다.")
});