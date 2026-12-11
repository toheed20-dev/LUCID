'use client';

import { Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSpeechRecognition } from '@/lib/hooks/use-speech-recognition';
import { cn } from '@/lib/utils';

interface VoiceSearchButtonProps {
  onTranscript: (transcript: string) => void;
}

export function VoiceSearchButton({ onTranscript }: VoiceSearchButtonProps) {
  const { supported, listening, start, stop } = useSpeechRecognition({ onTranscript });

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-pressed={listening}
      aria-label={listening ? 'Stop voice search' : 'Start voice search'}
      title={supported ? 'Voice search' : 'Voice search needs a browser with speech recognition'}
      disabled={!supported}
      onClick={listening ? stop : start}
      className={cn(listening && 'bg-primary/20 text-primary ring-2 ring-primary/60')}
    >
      {listening ? <MicOff aria-hidden="true" /> : <Mic aria-hidden="true" />}
    </Button>
  );
}
