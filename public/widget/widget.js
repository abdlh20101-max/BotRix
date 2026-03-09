/**
 * BotRix Widget
 * Embed this script in your website to add a chatbot
 * 
 * Usage:
 * <script>
 *   window.BotRix = {
 *     botId: 'your-bot-id',
 *     appUrl: 'https://botrix.app'
 *   };
 * </script>
 * <script src="https://botrix.app/widget/widget.js"></script>
 */

(function () {
  const config = window.BotRix || {};
  const botId = config.botId;
  const appUrl = config.appUrl || 'https://botrix.app';
  const theme = config.theme || 'dark';

  if (!botId) {
    console.error('BotRix: Missing botId');
    return;
  }

  // Generate session ID
  const sessionId = 'botrix_' + Math.random().toString(36).substr(2, 9);

  // Create widget styles
  const styles = `
    #botrix-widget-container {
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 400px;
      height: 500px;
      background: #1a1a1a;
      border-radius: 12px;
      box-shadow: 0 0 40px rgba(0, 212, 255, 0.3);
      z-index: 999999;
      display: flex;
      flex-direction: column;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      border: 1px solid #2d2d2d;
    }

    #botrix-widget-container.dark {
      background: #0f0f0f;
      color: #ffffff;
    }

    #botrix-widget-header {
      background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
      padding: 16px;
      border-radius: 12px 12px 0 0;
      color: #000;
      font-weight: 700;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }

    #botrix-widget-header-title {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1;
    }

    #botrix-widget-header-title::before {
      content: '🤖';
      font-size: 18px;
    }

    #botrix-close-btn {
      background: none;
      border: none;
      color: inherit;
      cursor: pointer;
      font-size: 24px;
      padding: 0;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s;
    }

    #botrix-close-btn:hover {
      transform: scale(1.1);
    }

    #botrix-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      background: #0f0f0f;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    #botrix-messages::-webkit-scrollbar {
      width: 6px;
    }

    #botrix-messages::-webkit-scrollbar-track {
      background: transparent;
    }

    #botrix-messages::-webkit-scrollbar-thumb {
      background: #2d2d2d;
      border-radius: 3px;
    }

    .botrix-message {
      display: flex;
      gap: 8px;
      animation: slideUp 0.3s ease-out;
    }

    .botrix-message.user {
      justify-content: flex-end;
    }

    .botrix-message.bot {
      justify-content: flex-start;
    }

    .botrix-message-content {
      padding: 10px 14px;
      border-radius: 12px;
      max-width: 85%;
      word-wrap: break-word;
      line-height: 1.4;
      font-size: 14px;
    }

    .botrix-message.user .botrix-message-content {
      background: #00d4ff;
      color: #000;
      font-weight: 500;
    }

    .botrix-message.bot .botrix-message-content {
      background: #2d2d2d;
      color: #ffffff;
    }

    #botrix-input-area {
      padding: 12px;
      border-top: 1px solid #2d2d2d;
      background: #1a1a1a;
      display: flex;
      gap: 8px;
      border-radius: 0 0 12px 12px;
    }

    #botrix-input {
      flex: 1;
      padding: 10px 12px;
      border: 1px solid #2d2d2d;
      background: #0f0f0f;
      color: #ffffff;
      border-radius: 6px;
      font-size: 14px;
      font-family: inherit;
      outline: none;
      transition: border-color 0.2s;
    }

    #botrix-input:focus {
      border-color: #00d4ff;
      box-shadow: 0 0 10px rgba(0, 212, 255, 0.2);
    }

    #botrix-input::placeholder {
      color: #888;
    }

    #botrix-send-btn {
      padding: 10px 20px;
      background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
      border: none;
      color: #000;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      font-size: 14px;
      transition: all 0.2s;
      flex-shrink: 0;
    }

    #botrix-send-btn:hover {
      box-shadow: 0 0 15px rgba(0, 212, 255, 0.4);
      transform: translateY(-1px);
    }

    #botrix-send-btn:active {
      transform: translateY(0);
    }

    #botrix-send-btn.loading {
      opacity: 0.7;
      cursor: not-allowed;
    }

    #botrix-footer {
      text-align: center;
      padding: 8px;
      font-size: 11px;
      color: #888;
      border-top: 1px solid #2d2d2d;
      background: #1a1a1a;
      border-radius: 0 0 12px 12px;
    }

    #botrix-footer strong {
      color: #00d4ff;
    }

    .botrix-typing {
      display: flex;
      gap: 4px;
      padding: 8px;
    }

    .botrix-typing span {
      width: 6px;
      height: 6px;
      background: #888;
      border-radius: 50%;
      animation: typing 1.4s infinite;
    }

    .botrix-typing span:nth-child(2) {
      animation-delay: 0.2s;
    }

    .botrix-typing span:nth-child(3) {
      animation-delay: 0.4s;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes typing {
      0%, 60%, 100% {
        opacity: 0.5;
      }
      30% {
        opacity: 1;
      }
    }

    @media (max-width: 480px) {
      #botrix-widget-container {
        width: 100%;
        height: 100%;
        right: 0;
        bottom: 0;
        border-radius: 0;
      }
    }
  `;

  // Create and inject styles
  function injectStyles() {
    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);
  }

  // Create widget HTML
  function createWidget() {
    const container = document.createElement('div');
    container.id = 'botrix-widget-container';
    container.className = 'dark';

    container.innerHTML = `
      <div id="botrix-widget-header">
        <div id="botrix-widget-header-title">
          <span>BotRix Chat</span>
        </div>
        <button id="botrix-close-btn">×</button>
      </div>

      <div id="botrix-messages">
        <div class="botrix-message bot">
          <div class="botrix-message-content">
            مرحباً! 👋 كيف يمكنني مساعدتك؟
          </div>
        </div>
      </div>

      <div id="botrix-input-area">
        <input 
          type="text" 
          id="botrix-input" 
          placeholder="اكتب رسالتك..."
          autocomplete="off"
        />
        <button id="botrix-send-btn">إرسال</button>
      </div>

      <div id="botrix-footer">
        Powered by <strong>BotRix</strong>
      </div>
    `;

    document.body.appendChild(container);
    return container;
  }

  // Add message to chat
  function addMessage(content, isUser = false) {
    const messagesDiv = document.getElementById('botrix-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `botrix-message ${isUser ? 'user' : 'bot'}`;
    messageDiv.innerHTML = `<div class="botrix-message-content">${escapeHtml(content)}</div>`;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  // Show typing indicator
  function showTyping() {
    const messagesDiv = document.getElementById('botrix-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'botrix-message bot';
    typingDiv.id = 'botrix-typing-indicator';
    typingDiv.innerHTML = `
      <div class="botrix-typing">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
    messagesDiv.appendChild(typingDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  // Remove typing indicator
  function removeTyping() {
    const typing = document.getElementById('botrix-typing-indicator');
    if (typing) {
      typing.remove();
    }
  }

  // Send message
  async function sendMessage() {
    const input = document.getElementById('botrix-input');
    const sendBtn = document.getElementById('botrix-send-btn');
    const message = input.value.trim();

    if (!message) return;

    // Disable input
    input.disabled = true;
    sendBtn.disabled = true;
    sendBtn.classList.add('loading');

    // Add user message
    addMessage(message, true);
    input.value = '';

    // Show typing
    showTyping();

    try {
      // Send to API
      const response = await fetch(`${appUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          botId,
          message,
          userId: sessionId,
        }),
      });

      const data = await response.json();

      removeTyping();

      if (data.success) {
        addMessage(data.response, false);
      } else {
        addMessage('عذراً، حدث خطأ في معالجة رسالتك.', false);
      }
    } catch (error) {
      console.error('Error:', error);
      removeTyping();
      addMessage('عذراً، حدث خطأ في الاتصال. حاول مرة أخرى.', false);
    } finally {
      // Re-enable input
      input.disabled = false;
      sendBtn.disabled = false;
      sendBtn.classList.remove('loading');
      input.focus();
    }
  }

  // Escape HTML special characters
  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (m) => map[m as keyof typeof map]);
  }

  // Initialize widget
  function init() {
    injectStyles();
    const widget = createWidget();

    // Event listeners
    document.getElementById('botrix-close-btn').addEventListener('click', () => {
      widget.remove();
    });

    const input = document.getElementById('botrix-input');
    const sendBtn = document.getElementById('botrix-send-btn');

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });

    input.focus();
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
