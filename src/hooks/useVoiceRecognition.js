import { useState, useCallback, useRef, useEffect } from 'react';
import { Platform } from 'react-native';

/**
 * Voice recognition hook using Web Speech API.
 * Supports Hindi (hi-IN) and English (en-IN).
 * Falls back gracefully on unsupported platforms.
 */
export function useVoiceRecognition({ lang = 'en', onResult, onError }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported, setSupported] = useState(false);
  const recognitionRef = useRef(null);

  // Check Web Speech API support on mount
  useEffect(() => {
    if (Platform.OS === 'web') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSupported(true);
      }
    }
  }, []);

  const startListening = useCallback(() => {
    if (Platform.OS !== 'web') {
      onError?.('Voice recognition is available on web only');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      onError?.('Speech recognition not supported in this browser');
      return;
    }

    // Stop any existing session
    if (recognitionRef.current) {
      try { recognitionRef.current.abort(); } catch (e) {}
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    // Configure for Hindi or English
    recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }

      const currentText = finalTranscript || interimTranscript;
      setTranscript(currentText);

      if (finalTranscript) {
        onResult?.(finalTranscript.trim().toLowerCase());
      }
    };

    recognition.onerror = (event) => {
      console.log('Speech recognition error:', event.error);
      setIsListening(false);
      if (event.error === 'no-speech') {
        onError?.('no-speech');
      } else if (event.error === 'not-allowed') {
        onError?.('not-allowed');
      } else {
        onError?.(event.error);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch (e) {
      console.log('Failed to start recognition:', e);
      setIsListening(false);
    }
  }, [lang, onResult, onError]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);
    }
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  return {
    isListening,
    transcript,
    supported,
    startListening,
    stopListening,
    toggleListening,
  };
}

/**
 * Voice command matcher.
 * Maps recognized speech to app actions.
 */
export function matchVoiceCommand(text, lang = 'en') {
  const lower = text.toLowerCase().trim();

  // Command definitions: [keywords[], action, responseEn, responseHi]
  const commands = [
    {
      keywords: ['appointment', 'book', 'doctor', 'booking', 'appoint',
                 'डॉक्टर', 'अपॉइंटमेंट', 'बुक', 'बुकिंग', 'मिलें', 'दिखाओ डॉक्टर'],
      action: 'navigate_appointment',
      responseEn: 'Opening appointment booking for you.',
      responseHi: 'अपॉइंटमेंट बुकिंग खोल रहे हैं।',
    },
    {
      keywords: ['medicine', 'medicines', 'pill', 'pills', 'tablet', 'medication',
                 'दवाई', 'दवाइयाँ', 'दवा', 'गोली', 'टैबलेट', 'मेडिसिन'],
      action: 'navigate_medicine',
      responseEn: 'Opening your medicines.',
      responseHi: 'आपकी दवाइयाँ खोल रहे हैं।',
    },
    {
      keywords: ['report', 'reports', 'test', 'results', 'health report',
                 'रिपोर्ट', 'टेस्ट', 'जाँच', 'नतीजे', 'रिजल्ट'],
      action: 'navigate_reports',
      responseEn: 'Opening your health reports.',
      responseHi: 'आपकी स्वास्थ्य रिपोर्ट खोल रहे हैं।',
    },
    {
      keywords: ['profile', 'settings', 'setting', 'account',
                 'प्रोफाइल', 'सेटिंग', 'सेटिंग्स', 'अकाउंट', 'खाता'],
      action: 'navigate_profile',
      responseEn: 'Opening your profile.',
      responseHi: 'आपकी प्रोफाइल खोल रहे हैं।',
    },
    {
      keywords: ['emergency', 'ambulance', 'help me', 'urgent',
                 'आपातकाल', 'एम्बुलेंस', 'बचाओ', 'मदद करो', 'जल्दी'],
      action: 'emergency',
      responseEn: 'Calling emergency services now!',
      responseHi: 'एम्बुलेंस बुलाई जा रही है!',
    },
    {
      keywords: ['helpline', 'call', 'phone', 'talk',
                 'हेल्पलाइन', 'फोन', 'कॉल', 'बात करो', 'बात करनी है'],
      action: 'helpline',
      responseEn: 'Calling health helpline.',
      responseHi: 'स्वास्थ्य हेल्पलाइन पर कॉल कर रहे हैं।',
    },
    {
      keywords: ['hospital', 'nearby', 'near me',
                 'अस्पताल', 'हॉस्पिटल', 'नजदीक', 'पास में'],
      action: 'hospital',
      responseEn: 'Finding nearby hospitals.',
      responseHi: 'नजदीकी अस्पताल खोज रहे हैं।',
    },
    {
      keywords: ['home', 'main', 'go back', 'back',
                 'होम', 'घर', 'वापस', 'मुख्य'],
      action: 'navigate_home',
      responseEn: 'Going to home screen.',
      responseHi: 'होम पर जा रहे हैं।',
    },
    {
      keywords: ['hindi', 'change language', 'bhasha',
                 'हिंदी', 'भाषा', 'भाषा बदलो', 'अंग्रेजी'],
      action: 'toggle_language',
      responseEn: 'Switching language.',
      responseHi: 'भाषा बदल रहे हैं।',
    },
  ];

  for (const cmd of commands) {
    for (const kw of cmd.keywords) {
      if (lower.includes(kw)) {
        return {
          action: cmd.action,
          response: lang === 'hi' ? cmd.responseHi : cmd.responseEn,
        };
      }
    }
  }

  // No match
  return {
    action: 'unknown',
    response: lang === 'hi'
      ? `मुझे "${text}" समझ नहीं आया। कृपया डॉक्टर, दवाई, रिपोर्ट, या मदद बोलें।`
      : `I didn't understand "${text}". Try saying doctor, medicine, report, or help.`,
  };
}
