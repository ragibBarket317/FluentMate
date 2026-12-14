"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { createSpeechRecognition, type BrowserSpeechRecognition } from "@/lib/speech";

function subscribeNever() {
  return () => {};
}

function checkSupport(): boolean {
  return createSpeechRecognition() !== null;
}

export function useSpeechRecognition(onTranscript: (transcript: string) => void) {
  // Support is only known in the browser, so the server render assumes "not supported".
  const isSupported = useSyncExternalStore(subscribeNever, checkSupport, () => false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  function start() {
    const recognition = createSpeechRecognition();
    if (!recognition) {
      return;
    }
    recognition.onresult = (event) => {
      onTranscript(event.results[0]?.[0]?.transcript ?? "");
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  }

  function stop() {
    recognitionRef.current?.stop();
    setIsListening(false);
  }

  return { isSupported, isListening, start, stop };
}
