import React from 'react';

function App() {
  const qualities = [
    "Son sourire éclatant qui illumine mes journées",
    "Sa gentillesse et son grand cœur",
    "Son intelligence et sa curiosité",
    "Son sens de l'humour unique",
    "Sa capacité à m'écouter et me comprendre",
    "Sa beauté intérieure et extérieure",
    "Sa force et sa détermination",
    "Sa créativité et son imagination",
    "Sa tendresse et son affection",
    "Sa présence qui rend tout meilleur"
  ];

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }

        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #fce4ec 0%, #e1bee7 50%, #bbdefb 100%);
          padding: 40px 20px;
        }

        .content {
          max-width: 900px;
          margin: 0 auto;
        }

        .header {
          text-align: center;
          margin-bottom: 60px;
        }

        .title-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .sparkle {
          color: #ec407a;
          font-size: 32px;
        }

        h1 {
          font-size: 48px;
          font-weight: bold;
          color: #4a148c;
          margin: 0;
        }

        .hearts {
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .heart {
          color: #f44336;
          font-size: 24px;
          animation: pulse 1.5s ease-in-out infinite;
        }

        .heart:nth-child(1) { animation-delay: 0s; }
        .heart:nth-child(2) { animation-delay: 0.2s; }
        .heart:nth-child(3) { animation-delay: 0.4s; }
        .heart:nth-child(4) { animation-delay: 0.6s; }
        .heart:nth-child(5) { animation-delay: 0.8s; }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }

        .card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
          padding: 40px;
        }

        h2 {
          font-size: 32px;
          font-weight: 600;
          color: #6a1b9a;
          text-align: center;
          margin-bottom: 30px;
        }

        .qualities-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .quality-item {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          padding: 20px;
          background: linear-gradient(135deg, #fce4ec 0%, #e1bee7 100%);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .quality-item:hover {
          background: linear-gradient(135deg, #f8bbd0 0%, #ce93d8 100%);
          transform: scale(1.03);
        }

        .quality-number {
          flex-shrink: 0;
          width: 40px;
          height: 40px;
          background: #9c27b0;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 18px;
        }

        .quality-text {
          color: #333;
          font-size: 18px;
          line-height: 1.6;
          padding-top: 8px;
        }

        .footer {
          margin-top: 40px;
          text-align: center;
        }

        .footer p {
          font-size: 28px;
          color: #4a148c;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 32px;
          }

          h2 {
            font-size: 24px;
          }

          .card {
            padding: 25px;
          }

          .quality-text {
            font-size: 16px;
          }
        }
      `}</style>

      <div className="container">
        <div className="content">
          <div className="header">
            <div className="title-wrapper">
              <span className="sparkle">✨</span>
              <h1>Isabelle La Plus Belle</h1>
              <span className="sparkle">✨</span>
            </div>
            <div className="hearts">
              <span className="heart">❤️</span>
              <span className="heart">❤️</span>
              <span className="heart">❤️</span>
              <span className="heart">❤️</span>
              <span className="heart">❤️</span>
            </div>
          </div>

          <div className="card">
            <h2>Les qualités que j'aime chez toi</h2>
            <div className="qualities-list">
              {qualities.map((quality, index) => (
                <div key={index} className="quality-item">
                  <div className="quality-number">{index + 1}</div>
                  <p className="quality-text">{quality}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="footer">
            <p>Tu es vraiment extraordinaire ! 💕</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;