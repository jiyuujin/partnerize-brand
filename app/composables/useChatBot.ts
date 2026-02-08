import { onMounted } from 'vue';
import { surveyBotId } from '~/utils/constants';

declare global {
  interface Window {
    ChatBot: any;
  }
}

export function useChatBot() {
  const scriptSrc = `${surveyBotUrl}?id=${surveyBotId}`;

  function init() {
    if (document.querySelector(`script[src^="${scriptSrc}"]`)) {
      return;
    }
    const script = document.createElement('script');
    script.src = scriptSrc;
    script.async = true;
    document.body.appendChild(script);
  }

  function open() {
    const checkAndOpen = () => {
      if (window.ChatBot && typeof window.ChatBot.toggle === 'function') {
        window.ChatBot.toggle();
      } else {
        setTimeout(checkAndOpen, 100);
      }
    };
    checkAndOpen();
  }

  onMounted(function () {
    init();
  });

  return { open };
}
