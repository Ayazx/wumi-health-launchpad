// Chatbot integration helpers
declare global {
  interface Window {
    $crisp?: any[];
    CRISP_WEBSITE_ID?: string;
    crispLoaded?: boolean;
    tidio?: any;
    tidioChatApi?: any;
    tidioLoaded?: boolean;
  }
}

export interface ChatbotUser {
  email?: string;
  name?: string;
}

// Check which chatbot provider is loaded
export const getChatbotProvider = (): 'crisp' | 'tidio' | null => {
  if (window.crispLoaded && window.$crisp) return 'crisp';
  if (window.tidioLoaded && window.tidio) return 'tidio';
  return null;
};

// Identify user with the active chatbot provider
export const identifyChatbotUser = (user: ChatbotUser): void => {
  const provider = getChatbotProvider();
  
  if (!provider) return;
  
  try {
    switch (provider) {
      case 'crisp':
        if (window.$crisp && user.email) {
          window.$crisp.push(['set', 'user:email', [user.email]]);
          if (user.name) {
            window.$crisp.push(['set', 'user:nickname', [user.name]]);
          }
        }
        break;
        
      case 'tidio':
        if (window.tidio && window.tidio.identify) {
          const tidioData: any = {};
          if (user.email) tidioData.email = user.email;
          if (user.name) tidioData.name = user.name;
          
          window.tidio.identify(tidioData);
        }
        break;
    }
  } catch (error) {
    console.warn('Failed to identify chatbot user:', error);
  }
};

// Reset user identification (for logout)
export const resetChatbotUser = (): void => {
  const provider = getChatbotProvider();
  
  if (!provider) return;
  
  try {
    switch (provider) {
      case 'crisp':
        if (window.$crisp) {
          window.$crisp.push(['set', 'user:email', null]);
          window.$crisp.push(['set', 'user:nickname', null]);
        }
        break;
        
      case 'tidio':
        // Tidio doesn't have a direct reset method, but we can hide/show to clear state
        if (window.tidio && window.tidio.hide && window.tidio.show) {
          window.tidio.hide();
          setTimeout(() => window.tidio.show(), 100);
        }
        break;
    }
  } catch (error) {
    console.warn('Failed to reset chatbot user:', error);
  }
};

// Open the chatbot programmatically
export const openChatbot = (): void => {
  const provider = getChatbotProvider();
  
  if (!provider) return;
  
  try {
    switch (provider) {
      case 'crisp':
        if (window.$crisp) {
          window.$crisp.push(['do', 'chat:open']);
        }
        break;
        
      case 'tidio':
        if (window.tidio && window.tidio.open) {
          window.tidio.open();
        }
        break;
    }
  } catch (error) {
    console.warn('Failed to open chatbot:', error);
  }
};