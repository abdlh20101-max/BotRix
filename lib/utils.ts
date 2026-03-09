import { v4 as uuidv4 } from 'uuid';

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return uuidv4();
}

/**
 * Format date to readable string
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format time
 */
export function formatTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('ar-SA');
}

/**
 * Truncate text
 */
export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Validate email
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generate widget code
 */
export function generateWidgetCode(botId: string, appUrl: string): string {
  const script = `
(function() {
  const botId = '${botId}';
  const appUrl = '${appUrl}';
  
  // Create chat widget
  const widget = document.createElement('div');
  widget.id = 'botrix-widget-' + botId;
  widget.innerHTML = \`
    <div style="position: fixed; bottom: 20px; right: 20px; width: 400px; height: 500px; 
                background: #1a1a1a; border-radius: 12px; box-shadow: 0 0 40px rgba(0, 212, 255, 0.3);
                z-index: 9999; display: flex; flex-direction: column; font-family: Inter, sans-serif;">
      
      <div style="background: linear-gradient(135deg, #00d4ff, #0099cc); padding: 20px; border-radius: 12px 12px 0 0;
                  color: white; font-weight: bold; display: flex; justify-content: space-between; align-items: center;">
        <span>BotRix Chat</span>
        <button id="botrix-close-btn" style="background: none; border: none; color: white; cursor: pointer; font-size: 20px;">×</button>
      </div>
      
      <div id="botrix-messages" style="flex: 1; overflow-y: auto; padding: 15px; background: #0f0f0f;">
        <div style="color: #888; text-align: center; padding: 20px; font-size: 14px;">
          مرحباً! 👋 كيف يمكنني مساعدتك؟
        </div>
      </div>
      
      <div style="padding: 15px; border-top: 1px solid #2d2d2d; background: #1a1a1a; display: flex; gap: 10px;">
        <input id="botrix-input" type="text" placeholder="اكتب رسالتك..." 
               style="flex: 1; padding: 10px; border: 1px solid #2d2d2d; background: #0f0f0f; 
                      color: white; border-radius: 6px; font-family: inherit;">
        <button id="botrix-send-btn" style="padding: 10px 20px; background: #00d4ff; border: none; 
                                          color: black; border-radius: 6px; cursor: pointer; font-weight: bold;">
          إرسال
        </button>
      </div>
      
      <div style="text-align: center; padding: 8px; font-size: 12px; color: #888; border-top: 1px solid #2d2d2d;">
        Powered by <strong>BotRix</strong>
      </div>
    </div>
  \`;
  
  document.body.appendChild(widget);
  
  // Event listeners
  document.getElementById('botrix-close-btn').onclick = () => widget.remove();
  document.getElementById('botrix-send-btn').onclick = sendMessage;
  document.getElementById('botrix-input').onkeypress = (e) => {
    if (e.key === 'Enter') sendMessage();
  };
  
  function sendMessage() {
    const input = document.getElementById('botrix-input');
    const message = input.value.trim();
    if (!message) return;
    
    // Add user message to chat
    const messagesDiv = document.getElementById('botrix-messages');
    const userMsg = document.createElement('div');
    userMsg.style.cssText = 'margin: 10px 0; padding: 10px; background: #00d4ff; color: black; border-radius: 6px; max-width: 80%; margin-left: auto;';
    userMsg.textContent = message;
    messagesDiv.appendChild(userMsg);
    input.value = '';
    
    // Send to API
    fetch(appUrl + '/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ botId, message })
    })
    .then(r => r.json())
    .then(data => {
      const botMsg = document.createElement('div');
      botMsg.style.cssText = 'margin: 10px 0; padding: 10px; background: #2d2d2d; color: white; border-radius: 6px; max-width: 80%;';
      botMsg.textContent = data.response || 'حدث خطأ';
      messagesDiv.appendChild(botMsg);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    });
  }
})();
  \`;

  return script;
}

/**
 * Estimate tokens from text
 */
export function estimateTokens(text: string): number {
  // Rough estimation: 1 token ≈ 4 characters
  return Math.ceil(text.length / 4);
}

/**
 * Format number with locale
 */
export function formatNumber(num: number, locale = 'ar-SA'): string {
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Get remaining quota
 */
export function getRemainingQuota(
  quota: number,
  used: number
): { remaining: number; percentage: number } {
  const remaining = Math.max(0, quota - used);
  const percentage = (used / quota) * 100;

  return {
    remaining,
    percentage: Math.min(100, percentage),
  };
}

/**
 * Generate bot widget color scheme
 */
export function generateWidgetColors(tone: string) {
  const schemes: { [key: string]: { bg: string; text: string; button: string } } = {
    formal: {
      bg: '#1a1a1a',
      text: '#ffffff',
      button: '#00d4ff',
    },
    casual: {
      bg: '#1a1a1a',
      text: '#ffffff',
      button: '#ff6b9d',
    },
    friendly: {
      bg: '#1a1a1a',
      text: '#ffffff',
      button: '#00d4a2',
    },
    professional: {
      bg: '#1a1a1a',
      text: '#ffffff',
      button: '#0099cc',
    },
    technical: {
      bg: '#0f0f0f',
      text: '#00d4ff',
      button: '#00ff88',
    },
  };

  return schemes[tone] || schemes.formal;
}

/**
 * Check if subscription is valid
 */
export function isSubscriptionValid(
  status: string,
  endDate?: string
): boolean {
  if (status !== 'active') return false;

  if (endDate) {
    const end = new Date(endDate);
    const now = new Date();
    return end > now;
  }

  return true;
}

/**
 * Calculate subscription days remaining
 */
export function getDaysRemaining(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 3600 * 24));
  return Math.max(0, days);
}

/**
 * Parse error response
 */
export function parseError(error: any): string {
  if (typeof error === 'string') return error;
  if (error?.message) return error.message;
  if (error?.error) return error.error;
  return 'حدث خطأ غير متوقع';
}

/**
 * Sanitize user input
 */
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Generate system prompt template
 */
export function generateSystemPromptTemplate(
  botName: string,
  description: string,
  tone: string
): string {
  const tones: { [key: string]: string } = {
    formal: 'تحدث بطريقة رسمية واحترافية',
    casual: 'تحدث بطريقة ودية وطبيعية',
    friendly: 'كن ودياً وقريباً من المستخدم',
    professional: 'حافظ على احترافية عالية',
    technical: 'استخدم مصطلحات تقنية دقيقة',
  };

  return `أنت مساعد ذكي يسمى "${botName}".

الوصف: ${description}

التعليمات:
- ${tones[tone] || tones.formal}
- أجب على الأسئلة بشكل واضح وموجز
- إذا لم تعرف الإجابة، قل "عذراً، لا أملك معلومات كافية عن هذا الموضوع"
- كن مفيداً وودياً دائماً
- لا تتجاوز 200 كلمة في الرد`;
}
