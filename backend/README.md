# AI Scoring Backend

A Node.js/Express backend service that provides AI-powered credit scoring for the QIE Wallet micro-loan dApp.

## 🚀 Features

- **AI Credit Scoring**: Analyzes wallet transaction history and calculates credit scores
- **Blockchain Integration**: Connects to Ethereum network for wallet analysis
- **RESTful API**: Clean API endpoints for frontend integration
- **Security**: Rate limiting, CORS, input validation
- **Real-time Processing**: Fast credit score calculations with realistic delays

## 🛠️ Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Blockchain**: ethers.js
- **Security**: Helmet, CORS, Rate Limiting
- **Environment**: dotenv

## 📡 API Endpoints

### Health Check
```
GET /health
```
Returns service health status.

### AI Credit Scoring
```
POST /api/request-loan
```

**Request Body:**
```json
{
  "wallet": "0x1234567890123456789012345678901234567890",
  "amount": 50
}
```

**Response:**
```json
{
  "score": 84,
  "riskLevel": "Low",
  "stats": {
    "walletAge": 240,
    "liquidity": "Excellent",
    "activity": "High",
    "transactionCount": 25,
    "balance": "1.2345",
    "loanRatio": "2.0%"
  },
  "approved": true,
  "processingTime": "2024-01-15T10:30:00.000Z"
}
```

## 🎯 Scoring Algorithm

The AI scoring engine evaluates wallets based on:

- **Wallet Age** (20%): How long the wallet has been active
- **Transaction Activity** (30%): Number and frequency of transactions
- **Liquidity** (25%): ETH balance and financial health
- **Loan-to-Balance Ratio** (25%): Risk assessment of loan amount vs wallet balance

### Score Ranges:
- **80-100**: Low Risk (Excellent)
- **60-79**: Medium Risk (Good)
- **40-59**: High Risk (Fair)
- **0-39**: Very High Risk (Poor)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn
- Infura account (for Ethereum RPC)

### Installation

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `NODE_ENV` | Environment | `development` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:3000` |
| `RPC_URL` | Ethereum RPC endpoint | Sepolia Infura URL |
| `RATE_LIMIT_WINDOW` | Rate limit window (minutes) | `15` |
| `RATE_LIMIT_MAX_REQUESTS` | Max requests per window | `100` |

## 🧪 Testing

```bash
npm test
```

## 📊 Monitoring

- Health endpoint: `GET /health`
- Logs output to console
- Rate limiting metrics available

## 🔒 Security Features

- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive request validation
- **CORS Protection**: Configured for frontend domain
- **Helmet Security Headers**: Security headers middleware
- **Error Handling**: Sanitized error responses

## 🚀 Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure production RPC URL
3. Set up proper CORS origins
4. Configure rate limiting for production load

### Docker Support
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
```

## 🤝 Integration

### Frontend Integration
The backend is designed to work seamlessly with the React frontend:

```javascript
const response = await fetch('http://localhost:3001/api/request-loan', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ wallet: address, amount: loanAmount })
});

const result = await response.json();
// result.score, result.stats, etc.
```

## 📈 Performance

- **Response Time**: ~2-5 seconds (includes realistic processing delay)
- **Concurrent Requests**: Handles multiple scoring requests simultaneously
- **Caching**: No caching implemented (can be added for production)

## 🔧 Development

### Project Structure
```
backend/
├── server.js          # Main application file
├── package.json       # Dependencies and scripts
├── .env              # Environment configuration
├── README.md         # This file
└── tests/            # Test files (to be added)
```

### Adding New Features
1. Add new routes in `server.js`
2. Update scoring logic in `AIScoringEngine` class
3. Add environment variables as needed
4. Update this README

## 📄 License

MIT License - see LICENSE file for details

---

**Built for the QIE Wallet micro-loan ecosystem with AI-powered credit scoring.**
