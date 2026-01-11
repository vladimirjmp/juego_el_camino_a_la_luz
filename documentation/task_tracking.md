# Seguimiento de Tareas - El Camino a la Luz

## 📋 FASE 1: SETUP E INFRAESTRUCTURA

- [x] **T1-001**: Crear archivo `docker-compose.yml` con servicios
- [x] **T1-002**: Crear `Dockerfile.frontend` en root del proyecto
- [x] **T1-003**: Crear carpeta `mini-services/socket-service` y proyecto
- [x] **T1-004**: Crear `Dockerfile` para socket-service
- [x] **T1-005**: Configurar volumen de datos para PostgreSQL
- [x] **T1-006**: Configurar health checks para PostgreSQL
- [x] **T1-007**: Configurar red Docker `game-network`
- [x] **T1-008**: Crear archivo `.env.example`
- [x] **T1-009**: Crear archivo `.env` local para desarrollo
- [x] **T1-010**: Actualizar `.gitignore`
- [x] **T1-011**: Instalar dependencias de Prisma
- [x] **T1-012**: Crear archivo `prisma/schema.prisma` completo
- [x] **T1-016**: Ejecutar migración inicial y seed

## 📋 FASE 2: SOCKET SERVICE (BACKEND REAL-TIME)

### 2.1 Setup Básico

- [x] **T2-001**: Instalar dependencias en `mini-services/socket-service`
- [x] **T2-002**: Crear archivo `mini-services/socket-service/index.ts`
- [x] **T2-003**: Crear archivo `mini-services/socket-service/lib/prisma.ts`
- [x] **T2-004**: Crear archivo `mini-services/socket-service/types.ts`

### 2.2 Game Manager

- [x] **T2-005**: Crear `mini-services/socket-service/lib/game-manager.ts`
- [x] **T2-006**: Implementar `joinGame(playerData)` en GameManager
- [x] **T2-007**: Implementar `leaveGame(playerId)` en GameManager
- [x] **T2-008**: Implementar `startGame(gameId)` en GameManager
- [x] **T2-009**: Implementar `pauseGame(gameId)` en GameManager
- [x] **T2-010**: Implementar `endGame(gameId)` en GameManager

### 2.3 Question Selector

- [x] **T2-011**: Crear `mini-services/socket-service/lib/question-selector.ts`
- [x] **T2-012**: Implementar `selectQuestionsForGame()` en QuestionSelector
- [x] **T2-013**: Implementar `assignQuestionsToPlayer()`

### 2.4 Score Calculator

- [x] **T2-014**: Crear `mini-services/socket-service/lib/score-calculator.ts`
- [x] **T2-015**: Implementar `calculateTimeBonus()`
- [x] **T2-016**: Implementar `calculateStreakBonus()`
- [x] **T2-017**: Implementar `checkAchievements()`
- [x] **T2-018**: Implementar `calculateTotalScore()`

### 2.5 Socket Event Handlers

- [x] **T2-019**: Implementar handler `join:game`
- [x] **T2-020**: Implementar handler `leave:game`
- [x] **T2-021**: Implementar handler `game:start`
- [x] **T2-022**: Implementar handler `answer:submit`
- [x] **T2-023**: Implementar handler `game:pause`
- [x] **T2-024**: Implementar handler `game:end`

### 2.6 Error Handling y Logging

- [x] **T2-025**: Implementar error handling global en socket server
- [x] **T2-026**: Agregar logging para debugging

## 📋 FASE 3: BACKEND API (NEXT.JS API ROUTES)

### 3.1 Games API

- [x] **T3-001**: Crear `src/app/api/games/route.ts` (POST)
- [x] **T3-002**: Crear `src/app/api/games/[code]/route.ts` (GET)
- [x] **T3-003**: Crear `src/app/api/games/[code]/start/route.ts` (PUT)
- [x] **T3-004**: Crear `src/app/api/games/[code]/pause/route.ts` (PUT)
- [x] **T3-005**: Crear `src/app/api/games/[code]/end/route.ts` (PUT)
- [x] **T3-006**: Crear `src/app/api/games/[code]/results/route.ts` (GET)

### 3.2 Players API

- [x] **T3-007**: Crear `src/app/api/players/route.ts` (POST)

### 3.3 Questions API

- [x] **T3-008**: Crear `src/app/api/questions/route.ts` (GET)
- [x] **T3-009**: Crear `src/app/api/questions/route.ts` (POST)
- [x] **T3-010**: Crear `src/app/api/questions/[id]/route.ts` (GET)
- [x] **T3-011**: Crear `src/app/api/questions/[id]/route.ts` (PUT)
- [x] **T3-012**: Crear `src/app/api/questions/[id]/route.ts` (DELETE)
- [x] **T3-013**: Crear `src/app/api/questions/import/route.ts` (POST)
- [x] **T3-014**: Crear `src/app/api/questions/export/route.ts` (GET)

### 3.4 Validation Schemas (Zod)

- [x] **T3-015**: Crear `src/lib/validations/game.ts`
- [x] **T3-016**: Crear `src/lib/validations/player.ts`
- [x] **T3-017**: Crear `src/lib/validations/question.ts`

## 📋 FASE 4: FRONTEND - VISTA DEL ORGANIZADOR

### 4.1 Layout y Dashboard

- [ ] **T4-001**: Crear \`src/app/organizer/layout.tsx\` (Sidebar/Nav)
- [ ] **T4-002**: Crear \`src/app/organizer/page.tsx\` (Dashboard Home)
- [ ] **T4-003**: Implementar Auth Guard (simulado o real) para Organizador

### 4.2 Gestión de Juegos

- [ ] **T4-004**: Crear \`src/app/organizer/games/new/page.tsx\` (Formulario Crear Juego)
- [ ] **T4-005**: Crear \`src/app/organizer/games/[code]/page.tsx\` (Vista Detalle Juego - Lobby/Control)
- [ ] **T4-006**: Implementar Hooks de Socket para Organizador (\`useOrganizerSocket\`)

### 4.3 Control de Partida (Game Room)

- [ ] **T4-007**: Crear componentes de control (Start, Pause, Next Question)
- [ ] **T4-008**: Crear visualización de Leaderboard en tiempo real
- [ ] **T4-009**: Crear visualización de Pregunta actual y respuestas

### 4.4 Gestión de Preguntas (Banco)

- [ ] **T4-010**: Crear \`src/app/organizer/questions/page.tsx\` (Listado)
- [ ] **T4-011**: Crear \`src/app/organizer/questions/new/page.tsx\` (Formulario Crear)
- [ ] **T4-012**: Implementar importación masiva (CSV/JSON)