export interface ServerToClientEvents {
  'player:joined': (data: { id: string; name: string; avatar: string | null }) => void;
  'player:left': (data: { id: string }) => void;
  'game:updated': (data: any) => void;
  'game:started': (data: any) => void;
  'game:paused': (data: any) => void;
  'game:ended': (data: any) => void;
  'answer:received': (data: { playerId: string; correct: boolean }) => void;
  'answer:feedback': (data: { correct: boolean; score: number; pointsEarned: number; correctAnswer?: string; explanation?: string }) => void;
  'error': (data: { message: string }) => void;
}

export interface ClientToServerEvents {
  'join:game': (data: { code: string; name: string; avatar?: string }, callback?: (response: { success: boolean; error?: string; playerId?: string; game?: any }) => void) => void;
  'game:start': (data: { gameId: string }) => void;
  'game:pause': (data: { gameId: string }) => void;
  'game:end': (data: { gameId: string }) => void;
  'answer:submit': (data: { playerId: string; questionId: string; selectedOption: string; timeTaken: number }) => void;
  'leave:game': (data: { playerId: string; gameId: string }) => void;
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  playerId?: string;
  gameId?: string;
  isAdmin?: boolean;
}
