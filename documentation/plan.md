

# Lista de Tareas de Desarrollo - El Camino a la Luz - Desafío Adventista

Basado en el PRD, aquí tienes la lista completa de tareas de desarrollo, organizadas por fases y componentes.

---

## 📋 FASE 1: SETUP E INFRAESTRUCTURA

### 1.1 Docker y Contenedores

- [ ] **T1-001**: Crear archivo `docker-compose.yml` con servicios:
  - Frontend (Next.js)
  - Socket Service
  - PostgreSQL

- [ ] **T1-002**: Crear `Dockerfile.frontend` en root del proyecto
  - Multi-stage build
  - Build args correctos
  - Expose puerto 3000

- [ ] **T1-003**: Crear carpeta `mini-services/socket-service`
  - Estructura de directorios
  - Inicialización de proyecto Bun
  - `package.json` con dependencias

- [ ] **T1-004**: Crear `Dockerfile` para socket-service
  - Base image: oven/bun:1-alpine
  - Build script
  - Expose puerto 3003

- [ ] **T1-005**: Configurar volumen de datos para PostgreSQL
  - Volumen `postgres-data`
  - Persistencia de datos

- [ ] **T1-006**: Configurar health checks para PostgreSQL
  - `pg_isready` command
  - Intervalo y timeout apropiados

- [ ] **T1-007**: Configurar red Docker `game-network`
  - Bridge network
  - Comunicación entre contenedores

### 1.2 Environment Variables

- [ ] **T1-008**: Crear archivo `.env.example` con todas las variables:
  - DATABASE_URL
  - NODE_ENV
  - NEXT_PUBLIC_APP_URL
  - SOCKET_SERVICE_PORT
  - DB_PASSWORD

- [ ] **T1-009**: Crear archivo `.env` local para desarrollo
  - Configurar valores de desarrollo

- [ ] **T1-010**: Actualizar `.gitignore`
  - Excluir `.env`
  - Excluir archivos de Docker
  - Excluir `*.db` y logs

### 1.3 Database Setup (Prisma)

- [ ] **T1-011**: Instalar dependencias de Prisma:
  - `@prisma/client`
  - `prisma`

- [ ] **T1-012**: Crear archivo `prisma/schema.prisma` completo:
  - Generators y datasource
  - Enums: GameStatus, PlayerStatus, QuestionType, Difficulty, AchievementType
  - Modelos: Game, Player, Question, GameQuestion, PlayerAnswer, Achievement
  - Índices optimizados

- [ ] **T1-013**: Crear archivo `prisma/seed.ts`
  - Script de seed inicial
  - 50+ preguntas por categoría
  - Distribución balanceada por dificultad

- [ ] **T1-014**: Configurar Prisma en `package.json`
  - Scripts: `db:push`, `db:seed`, `db:studio`

- [ ] **T1-015**: Crear archivo `src/lib/db.ts`
  - Singleton Prisma client
  - Export para usar en toda la app

- [ ] **T1-016**: Ejecutar migración inicial:
  - `bun run db:push`
  - Verificar estructura en DB

---

## 📋 FASE 2: SOCKET SERVICE (BACKEND REAL-TIME)

### 2.1 Setup Básico

- [ ] **T2-001**: Instalar dependencias en `mini-services/socket-service`:
  - `socket.io`
  - `@prisma/client`
  - `zod`
  - `dotenv`

- [ ] **T2-002**: Crear archivo `mini-services/socket-service/index.ts`
  - Setup de servidor Socket.io
  - Configuración CORS
  - Health check endpoint

- [ ] **T2-003**: Crear archivo `mini-services/socket-service/lib/prisma.ts`
  - Prisma client para socket service
  - Singleton pattern

- [ ] **T2-004**: Crear archivo `mini-services/socket-service/types.ts`
  - TypeScript types para eventos
  - Interfaces para Game, Player, Answer

### 2.2 Game Manager

- [ ] **T2-005**: Crear `mini-services/socket-service/lib/game-manager.ts`
  - Clase `GameManager`
  - Método `createGame(config)`
  - Método `getGame(code)`
  - Método `updateGameStatus(code, status)`

- [ ] **T2-006**: Implementar `joinGame(playerData)` en GameManager
  - Validar código de juego
  - Validar status = WAITING
  - Crear jugador en DB
  - Actualizar contador de jugadores

- [ ] **T2-007**: Implementar `leaveGame(playerId)` en GameManager
  - Actualizar status jugador = DISCONNECTED
  - Notificar al juego

- [ ] **T2-008**: Implementar `startGame(gameId)` en GameManager
  - Validar jugadores mínimos
  - Generar preguntas para cada jugador
  - Cambiar status a IN_PROGRESS
  - Emitir evento `game:started`

- [ ] **T2-009**: Implementar `pauseGame(gameId)` en GameManager
  - Cambiar status a PAUSED
  - Notificar a todos
  - Detener timers activos

- [ ] **T2-010**: Implementar `endGame(gameId)` en GameManager
  - Cambiar status a ENDED
  - Calcular rankings finales
  - Emitir evento `game:ended`
  - Guardar timestamp `endedAt`

### 2.3 Question Selector

- [ ] **T2-011**: Crear `mini-services/socket-service/lib/question-selector.ts`
  - Función `calculateQuestionDistribution()`
  - Lógica de redondeo para total exacto

- [ ] **T2-012**: Implementar `selectQuestionsForGame()` en QuestionSelector
  - Seleccionar por categoría
  - Filtrar por dificultad
  - Respetar distribución de porcentajes
  - Shuffle final

- [ ] **T2-013**: Implementar `assignQuestionsToPlayer()`
  - Asignar preguntas únicas
  - Crear registros en `game_questions`
  - Randomizar orden por jugador

### 2.4 Score Calculator

- [ ] **T2-014**: Crear `mini-services/socket-service/lib/score-calculator.ts`
  - Función `calculateBasePoints(difficulty)`
  - Valores: Easy=100, Medium=150, Hard=200

- [ ] **T2-015**: Implementar `calculateTimeBonus()`
  - Hasta 30% de puntos base
  - Fórmula basada en tiempo tomado vs tiempo máximo

- [ ] **T2-016**: Implementar `calculateStreakBonus()`
  - Detectar hitos de racha (3, 5, 7, 10)
  - Calcular bonus correspondiente

- [ ] **T2-017**: Implementar `checkAchievements()`
  - Primera respuesta correcta
  - Respuesta rápida (< 5s)
  - 3 difíciles seguidas
  - Perfect score (al finalizar)

- [ ] **T2-018**: Implementar `calculateTotalScore()`
  - Sumar: base + time + streak + achievements
  - Retornar breakdown detallado

### 2.5 Socket Event Handlers

- [ ] **T2-019**: Implementar handler `join:game`
  - Validar datos
  - Crear jugador
  - Unir a socket room
  - Emitir `player:joined` broadcast

- [ ] **T2-020**: Implementar handler `leave:game`
  - Actualizar status
  - Emitir `player:left` broadcast

- [ ] **T2-021**: Implementar handler `game:start`
  - Validar permisos (organizador)
  - Iniciar juego via GameManager
  - Asignar preguntas
  - Broadcast `game:started`

- [ ] **T2-022**: Implementar handler `answer:submit`
  - Validar respuesta
  - Calcular score via ScoreCalculator
  - Guardar en DB
  - Emitir `answer:feedback` al jugador
  - Emitir `answer:received` broadcast
  - Emitir `game:updated` broadcast

- [ ] **T2-023**: Implementar handler `game:pause`
  - Validar permisos
  - Pausar juego
  - Broadcast `game:paused`

- [ ] **T2-024**: Implementar handler `game:end`
  - Validar permisos
  - Finalizar juego
  - Broadcast `game:ended`
  - Incluir rankings finales

### 2.6 Error Handling y Logging

- [ ] **T2-025**: Implementar error handling global en socket server
  - Try-catch en todos los handlers
  - Mensajes de error claros
  - Logging de errores

- [ ] **T2-026**: Agregar logging para debugging
  - Log de conexiones
  - Log de eventos emitidos
  - Log de errores

---

## 📋 FASE 3: BACKEND API (NEXT.JS API ROUTES)

### 3.1 Games API

- [ ] **T3-001**: Crear `src/app/api/games/route.ts` (POST)
  - Crear nueva partida
  - Validar configuración (distribución = 100%, categorías seleccionadas)
  - Generar código único de 6 caracteres
  - Retornar game data

- [ ] **T3-002**: Crear `src/app/api/games/[code]/route.ts` (GET)
  - Obtener datos de partida por código
  - Incluir jugadores y estadísticas
  - Validar existencia

- [ ] **T3-003**: Crear `src/app/api/games/[code]/start/route.ts` (PUT)
  - Iniciar partida
  - Validar status = WAITING
  - Validar jugadores mínimos
  - Retornar confirmación

- [ ] **T3-004**: Crear `src/app/api/games/[code]/pause/route.ts` (PUT)
  - Pausar partida
  - Validar permisos
  - Retornar confirmación

- [ ] **T3-005**: Crear `src/app/api/games/[code]/end/route.ts` (PUT)
  - Finalizar partida
  - Validar permisos
  - Calcular rankings
  - Retornar resultados

- [ ] **T3-006**: Crear `src/app/api/games/[code]/results/route.ts` (GET)
  - Obtener resultados detallados
  - Incluir estadísticas por jugador
  - Incluir logros desbloqueados

### 3.2 Players API

- [ ] **T3-007**: Crear `src/app/api/players/route.ts` (POST)
  - Registrar jugador en partida
  - Validar código de juego
  - Validar nombre único
  - Validar máximo de jugadores
  - Crear registro en DB
  - Retornar playerId y gameData

### 3.3 Questions API

- [ ] **T3-008**: Crear `src/app/api/questions/route.ts` (GET)
  - Listar preguntas
  - Filtros: category, difficulty, type, isActive
  - Búsqueda por texto
  - Paginación

- [ ] **T3-009**: Crear `src/app/api/questions/route.ts` (POST)
  - Crear nueva pregunta
  - Validar todos los campos
  - Validar opciones (mínimo 2, máximo 4)
  - Validar exactamente 1 correcta
  - Guardar en DB

- [ ] **T3-010**: Crear `src/app/api/questions/[id]/route.ts` (GET)
  - Obtener pregunta por ID

- [ ] **T3-011**: Crear `src/app/api/questions/[id]/route.ts` (PUT)
  - Actualizar pregunta
  - Validar cambios
  - Guardar en DB

- [ ] **T3-012**: Crear `src/app/api/questions/[id]/route.ts` (DELETE)
  - Soft delete (isActive = false)
  - Validar existencia

- [ ] **T3-013**: Crear `src/app/api/questions/import/route.ts` (POST)
  - Importar preguntas desde JSON/CSV
  - Validar estructura
  - Crear registros en DB
  - Retornar summary

- [ ] **T3-014**: Crear `src/app/api/questions/export/route.ts` (GET)
  - Exportar preguntas
  - Formato JSON/CSV
  - Incluir filtros

### 3.4 Validation Schemas (Zod)

- [ ] **T3-015**: Crear `src/lib/validations/game.ts`
  - Schema para crear juego
  - Schema para configuración de dificultad
  - Schema para categorías

- [ ] **T3-016**: Crear `src/lib/validations/player.ts`
  - Schema para registrar jugador
  - Schema para actualizar jugador

- [ ] **T3-017**: Crear `src/lib/validations/question.ts`
  - Schema para crear pregunta
  - Schema para actualizar pregunta
  - Schemas para cada tipo de pregunta

---

## 📋 FASE 4: FRONTEND - VISTA DEL ORGANIZADOR

### 4.1 Setup y Layout

- [ ] **T4-001**: Crear layout base `src/app/layout.tsx`
  - Configurar providers (ThemeProvider, etc.)
  - Navbar/Header común
  - Footer sticky
  - Dark mode toggle

- [ ] **T4-002**: Crear estructura principal en `src/app/page.tsx`
  - Layout responsive
  - Dashboard principal del organizador
  - Navegación entre secciones

### 4.2 Components UI Reutilizables

- [ ] **T4-003**: Crear `src/components/ui/game/Dashboard.tsx`
  - Header con info del juego
  - Sidebar de navegación
  - Área de contenido principal

- [ ] **T4-004**: Crear `src/components/ui/game/ConfigPanel.tsx`
  - Formulario de configuración
  - Sliders de dificultad
  - Checkbox de categorías
  - Presets rápidos

- [ ] **T4-005**: Crear `src/components/ui/game/Lobby.tsx`
  - Lista de jugadores conectados
  - Avatares con estados
  - Contador de jugadores
  - Código de partida con QR

- [ ] **T4-006**: Crear `src/components/ui/game/GameMonitor.tsx`
  - Dashboard en tiempo real
  - Timer global
  - Tarjetas de jugadores
  - Controles (pause, end)

- [ ] **T4-007**: Crear `src/components/ui/game/PlayerCard.tsx`
  - Tarjeta individual de jugador
  - Avatar, nombre, score
  - Progreso (pregunta X/Y)
  - Últimas respuestas (✓✗)
  - Racha actual

- [ ] **T4-008**: Crear `src/components/ui/game/Leaderboard.tsx`
  - Ranking dinámico
  - Medallas (🥇🥈🥉)
  - Actualización en tiempo real

### 4.3 Pantalla de Creación de Partida

- [ ] **T4-009**: Implementar formulario de creación de juego
  - Input para nombre (opcional)
  - Select para número de preguntas (5-30)
  - Sliders para dificultad (25%-50%-25% default)
  - Presets (Equilibrado, Desafío, Experto, Familiar)
  - Checkboxes para categorías
  - Inputs para tiempo por nivel

- [ ] **T4-010**: Implementar validaciones del formulario
  - Suma de porcentajes = 100%
  - Mínimo 1 categoría seleccionada
  - Tiempos positivos y lógicos

- [ ] **T4-011**: Implementar submit del formulario
  - Llamada a POST /api/games
  - Generación de código
  - Redirección al lobby

- [ ] **T4-012**: Mostrar código de partida generado
  - Texto destacado con código
  - Botón para copiar
  - Opción de mostrar QR code

### 4.4 Pantalla de Lobby

- [ ] **T4-013**: Implementar lista de jugadores en tiempo real
  - Grid de avatares
  - Nombre de cada jugador
  - Estado de conexión
  - Actualización via WebSocket

- [ ] **T4-014**: Implementar contador de jugadores
  - X conectados
  - Mínimo necesario

- [ ] **T4-015**: Implementar botón "INICIAR PARTIDA"
  - Habilitado con ≥2 jugadores
  - Confirmación modal
  - Llamada a PUT /api/games/[code]/start

### 4.5 Pantalla de Monitoreo en Vivo

- [ ] **T4-016**: Implementar timer global
  - Contador desde inicio del juego
  - Formato MM:SS
  - Actualización cada segundo

- [ ] **T4-017**: Implementar tarjetas de jugadores
  - Posición en ranking
  - Avatar y nombre
  - Puntuación actual
  - Barra de progreso
  - Pregunta actual (texto abreviado)
  - Dificultad (🟢🟡🔴)
  - Últimas 5 respuestas
  - Racha actual (🔥 X)

- [ ] **T4-018**: Implementar actualización en tiempo real
  - Escuchar eventos WebSocket
  - Actualizar estado sin recargar
  - Animaciones suaves

- [ ] **T4-019**: Implementar controles del juego
  - Botón PAUSAR
  - Botón FINALIZAR
  - Botón VER DETALLES

- [ ] **T4-020**: Implementar leaderboard dinámico
  - Ordenamiento por score
  - Medallas animadas para top 3
  - Scroll para listas largas

### 4.6 Pantalla de Resultados

- [ ] **T4-021**: Implementar podio principal
  - Top 3 jugadores con medallas
  - Avatares grandes
  - Nombres y puntuaciones
  - Efecto confetti

- [ ] **T4-022**: Implementar tabla completa de posiciones
  - Columnas: Pos, Jugador, Puntos, % Correctas, Racha, Tiempo
  - Desglose por dificultad (🟢🟡🔴)
  - Sortable por columnas

- [ ] **T4-023**: Implementar estadísticas globales
  - Preguntas totales respondidas
  - % Promedio correctas
  - Pregunta más acertada
  - Pregunta más fallada
  - Racha más larga
  - Jugador más rápido

- [ ] **T4-024**: Implementar botones de acción
  - Exportar resultados (CSV/PDF)
  - Nueva partida (misma config)
  - Volver al inicio

### 4.7 Panel de Administración de Preguntas

- [ ] **T4-025**: Implementar listado de preguntas
  - Tabla con columnas: Tipo, Dificultad, Categoría, Texto, Estado
  - Filtros por categoría, dificultad, tipo
  - Búsqueda por texto
  - Paginación (20 por página)

- [ ] **T4-026**: Implementar editor de pregunta
  - Dropdown para tipo
  - Radio para dificultad
  - Dropdown para categoría
  - Textarea para texto de pregunta
  - Lista dinámica de opciones (2-4)
  - Checkbox para marcar correcta
  - Reordenamiento drag-and-drop
  - Textarea para explicación
  - Input para referencia bíblica
  - Number input para puntos base
  - Toggle para activar/desactivar

- [ ] **T4-027**: Implementar validaciones del editor
  - Al menos 2 opciones
  - Exactamente 1 correcta
  - Texto no vacío
  - Referencia válida

- [ ] **T4-028**: Implementar acciones CRUD
  - Crear nueva pregunta (POST)
  - Editar existente (PUT)
  - Eliminar (soft delete, DELETE)
  - Activar/Desactivar toggle

- [ ] **T4-029**: Implementar importación de preguntas
  - Upload de archivo JSON/CSV
  - Preview de preguntas
  - Manejo de duplicados (saltar/actualizar/crear)
  - Confirmación antes de importar

- [ ] **T4-030**: Implementar exportación de preguntas
  - Opciones: Todas / Filtradas
  - Formato: JSON/CSV
  - Download automático

---

## 📋 FASE 5: FRONTEND - VISTA DEL JUGADOR

### 5.1 Setup Responsive

- [ ] **T5-001**: Implementar detección de dispositivo
  - Mobile view para jugadores
  - Desktop/Tablet view para organizador
  - Responsive design completo

- [ ] **T5-002**: Crear `src/components/player/MobileGame.tsx`
  - Layout mobile-first
  - Header sticky
  - Área de contenido scrollable
  - Footer fixed con acciones

### 5.2 Pantalla de Registro

- [ ] **T5-003**: Implementar formulario de registro
  - Input para nombre/nickname (max 50 caracteres)
  - Input para código de partida (uppercase automático)
  - Selector de avatares (grid de opciones)
  - Botón "UNIRSE AL JUEGO"

- [ ] **T5-004**: Implementar validaciones del formulario
  - Nombre no vacío
  - Código válido
  - Código correspondiente a juego WAITING
  - Nombre único en partida

- [ ] **T5-005**: Implementar selector de avatares
  - Grid de 12-16 opciones
  - Selección por tap/click
  - Avatar por defecto si no selecciona
  - Preview del avatar seleccionado

- [ ] **T5-006**: Implementar submit del formulario
  - Llamada a POST /api/players
  - Conexión a WebSocket
  - Redirección al lobby

### 5.3 Pantalla de Espera (Lobby)

- [ ] **T5-007**: Implementar pantalla de espera
  - Mensaje "Esperando inicio..."
  - Animación de loader/spinner
  - Lista de jugadores conectados
  - Contador de jugadores

- [ ] **T5-008**: Implementar lista de jugadores
  - Grid de avatares con nombres
  - Indicador de estado (conectado/desconectado)
  - Actualización en tiempo real via WebSocket

- [ ] **T5-009**: Implementar info de la partida
  - Nombre de la partida (si existe)
  - Categorías seleccionadas (iconos)
  - Tiempo estimado

### 5.4 Pantalla de Juego

- [ ] **T5-010**: Implementar header del juego
  - Avatar y nombre del jugador
  - Puntuación actual
  - Progreso (pregunta X de Y)
  - Badge de dificultad (🟢🟡🔴)

- [ ] **T5-011**: Implementar timer visual
  - Círculo o barra de progreso
  - Cuenta regresiva en segundos
  - Cambio de color por tiempo restante:
    - > 50%: Verde
    - 20-50%: Amarillo
    - < 20%: Rojo + parpadeo

- [ ] **T5-012**: Implementar tarjeta de pregunta
  - Texto de pregunta grande y legible
  - Badge de tipo de pregunta
  - Badge de categoría
  - Formato responsivo

- [ ] **T5-013**: Implementar opciones de respuesta
  - 2-4 opciones según tipo
  - Botones grandes y touch-friendly (min 44px)
  - Estados: default, selected, correct, incorrect
  - Hover/active effects

- [ ] **T5-014**: Implementar selección de respuesta
  - Tap/click para seleccionar
  - Immediate feedback (no delay)
  - Deshabilitar otras opciones
  - Mostrar resultado (✓✗)
  - Calcular puntos
  - Mostrar puntos ganados

- [ ] **T5-015**: Implementar feedback visual para correcto
  - Fondo verde suave
  - Icono ✓ grande animado
  - Texto "¡CORRECTO!"
  - Puntos: "+200 puntos"
  - Bonus indicators: "+30 bonus tiempo", "+50 bonus racha"
  - Botón "SIGUIENTE PREGUNTA"

- [ ] **T5-016**: Implementar feedback visual para incorrecto
  - Fondo rojo suave
  - Icono ✗ grande animado
  - Texto "INCORRECTO"
  - Respuesta correcta resaltada
  - Referencia bíblica: "Juan 3:16"
  - Explicación breve
  - Botón "SIGUIENTE PREGUNTA"

- [ ] **T5-017**: Implementar feedback para tiempo agotado
  - Fondo gris/naranja
  - Texto "TIEMPO AGOTADO"
  - Respuesta correcta mostrada
  - 0 puntos
  - Botón "SIGUIENTE PREGUNTA"

- [ ] **T5-018**: Implementar navegación entre preguntas
  - Botón "SIGUIENTE PREGUNTA"
  - Llamada a socket `answer:submit`
  - Actualizar estado local
  - Cargar siguiente pregunta

### 5.5 Pantalla de Resultados

- [ ] **T5-019**: Implementar posición final
  - Badge con medalla (🥇🥈🥉) si aplica
  - Avatar grande
  - Nombre del jugador
  - Puntuación total
  - Animación de confetti si top 3

- [ ] **T5-020**: Implementar estadísticas generales
  - Puntuación total
  - Posición en el ranking
  - % de respuestas correctas
  - Racha máxima alcanzada
  - Tiempo promedio por respuesta

- [ ] **T5-021**: Implementar desglose por dificultad
  - 🟢 Fácil: X/Y (Z%) P pts
  - 🟡 Medio: X/Y (Z%) P pts
  - 🔴 Difícil: X/Y (Z%) P pts
  - Barras de progreso visuales

- [ ] **T5-022**: Implementar logros desbloqueados
  - Lista de logros con iconos
  - Nombre y descripción
  - Puntos ganados
  - Animación de desbloqueo

- [ ] **T5-023**: Implementar botones de acción
  - "JUGAR DE NUEVO" - Unirse a nueva partida
  - "SALIR" - Volver a pantalla de registro

---

## 📋 FASE 6: CLIENTE SOCKET (FRONTEND)

### 6.1 Setup de Socket Client

- [ ] **T6-001**: Instalar `socket.io-client`

- [ ] **T6-002**: Crear `src/lib/socket.ts`
  - Singleton de socket client
  - Configuración de conexión
  - Helper functions para emitir eventos

- [ ] **T6-003**: Crear hook `src/hooks/useSocket.ts`
  - Manejo de conexión/desconexión
  - Escucha de eventos
  - Cleanup automático

### 6.2 Event Listeners

- [ ] **T6-004**: Implementar listener `player:joined`
  - Actualizar lista de jugadores
  - Mostrar notificación toast

- [ ] **T6-005**: Implementar listener `player:left`
  - Remover jugador de lista
  - Mostrar notificación toast

- [ ] **T6-006**: Implementar listener `game:updated`
  - Actualizar estado del juego
  - Refresh dashboard

- [ ] **T6-007**: Implementar listener `answer:received`
  - Actualizar score de jugador
  - Actualizar UI del organizador

- [ ] **T6-008**: Implementar listener `answer:feedback`
  - Mostrar feedback al jugador
  - Calcular y mostrar puntos

- [ ] **T6-009**: Implementar listener `game:started`
  - Redirigir a pantalla de juego
  - Cargar preguntas

- [ ] **T6-010**: Implementar listener `game:ended`
  - Redirigir a pantalla de resultados
  - Cargar rankings

---

## 📋 FASE 7: ESTADO Y GESTIÓN DE DATOS

### 7.1 Client State (Zustand)

- [ ] **T7-001**: Crear `src/store/gameStore.ts`
  - Estado del juego actual
  - Acciones: createGame, updateGame, resetGame

- [ ] **T7-002**: Crear `src/store/playerStore.ts`
  - Estado del jugador actual
  - Acciones: setPlayer, updateScore, nextQuestion

- [ ] **T7-003**: Crear `src/store/uiStore.ts`
  - Estado de UI (modales, toasts, loading)
  - Acciones: showModal, showToast, setLoading

### 7.2 Server State (TanStack Query)

- [ ] **T7-004**: Configurar QueryClientProvider
  - Setup en `src/app/layout.tsx`
  - Configurar retries, cache time

- [ ] **T7-005**: Crear hooks para games:
  - `useCreateGame()` - POST /api/games
  - `useGetGame(code)` - GET /api/games/[code]
  - `useStartGame(code)` - PUT /api/games/[code]/start
  - `useEndGame(code)` - PUT /api/games/[code]/end
  - `useGetResults(code)` - GET /api/games/[code]/results

- [ ] **T7-006**: Crear hooks para players:
  - `useRegisterPlayer()` - POST /api/players

- [ ] **T7-007**: Crear hooks para questions:
  - `useGetQuestions(filters)` - GET /api/questions
  - `useCreateQuestion()` - POST /api/questions
  - `useUpdateQuestion(id)` - PUT /api/questions/[id]
  - `useDeleteQuestion(id)` - DELETE /api/questions/[id]
  - `useImportQuestions()` - POST /api/questions/import
  - `useExportQuestions(filters)` - GET /api/questions/export

---

## 📋 FASE 8: DISEÑO VISUAL Y UX

### 8.1 Colores y Temas

- [ ] **T8-001**: Configurar paleta de colores Tailwind
  - Primary colors (indigo, violet, cyan)
  - Difficulty colors (emerald, amber, red)
  - Status colors (green, red, amber, blue, gray)
  - Background colors (light/dark modes)

- [ ] **T8-002**: Configurar dark mode con next-themes
  - Provider setup
  - Toggle en header
  - Persistencia en localStorage
  - System preference detection

### 8.2 Componentes shadcn/ui

- [ ] **T8-003**: Instalar y configurar componentes shadcn/ui:
  - Button
  - Card
  - Input
  - Select
  - Switch/Toggle
  - Badge
  - Dialog/Modal
  - Toast
  - Avatar
  - Progress/Slider
  - Table

- [ ] **T8-004**: Customizar componentes según diseño
  - Colores del tema
  - Border radius
  - Shadows
  - Effects

### 8.3 Animaciones (Framer Motion)

- [ ] **T8-005**: Instalar `framer-motion`

- [ ] **T8-006**: Crear animaciones de page transitions
  - Fade in/out
  - Slide effects
  - Stagger children

- [ ] **T8-007**: Implementar animaciones de hover/active
  - Scale effects
  - Elevation changes
  - Color transitions

- [ ] **T8-008**: Implementar animaciones de feedback
  - Success animation (checkmark)
  - Error animation (shake)
  - Confetti (usar `canvas-confetti`)

### 8.4 Responsive Design

- [ ] **T8-009**: Implementar breakpoints
  - xs (<480px), sm (480-640px), md (640-768px)
  - lg (768-1024px), xl (1024-1280px), 2xl (>1280px)

- [ ] **T8-010**: Implementar layouts responsivos
  - Mobile-first design
  - Grid/flex que adapta
  - Typography responsive

### 8.5 Accessibility

- [ ] **T8-011**: Implementar high contrast ratios
  - Mínimo WCAG AA (4.5:1)

- [ ] **T8-012**: Agregar ARIA labels
  - En botones sin texto
  - En inputs
  - En componentes interactivos

- [ ] **T8-013**: Implementar keyboard navigation
  - Tab order lógico
  - Focus visible
  - Shortcuts si aplica

- [ ] **T8-014**: Implementar semantic HTML
  - main, header, nav, section, article
  - Correct heading hierarchy

---

## 📋 FASE 9: SEED DE PREGUNTAS

### 9.1 Preguntas Iniciales

- [ ] **T9-001**: Crear 50 preguntas de Doctrinas Fundamentales
  - 20 Fácil
  - 20 Medio
  - 10 Difícil
  - Todos los tipos

- [ ] **T9-002**: Crear 50 preguntas de Historia Bíblica
  - 20 Fácil
  - 20 Medio
  - 10 Difícil
  - Todos los tipos

- [ ] **T9-003**: Crear 50 preguntas de Profecías
  - 20 Fácil
  - 20 Medio
  - 10 Difícil
  - Todos los tipos

- [ ] **T9-004**: Crear 50 preguntas de Vida Cristiana
  - 20 Fácil
  - 20 Medio
  - 10 Difícil
  - Todos los tipos

- [ ] **T9-005**: Validar calidad de las preguntas
  - Textos claros y correctos
  - Referencias bíblicas verificadas
  - Explicaciones adecuadas
  - Opciones plausibles

- [ ] **T9-006**: Ejecutar seed script
  - `bun run db:seed`
  - Verificar datos en DB
  - Usar Prisma Studio para revisar

---

## 📋 FASE 10: TESTING MANUAL

### 10.1 Unit Testing Manual

- [ ] **T10-001**: Probar cálculo de distribución de preguntas
  - Variar porcentajes
  - Verificar total exacto

- [ ] **T10-002**: Probar algoritmo de selección de preguntas
  - Filtros por categoría
  - Filtrado por dificultad
  - Shuffle aleatorio

- [ ] **T10-003**: Probar cálculo de puntaje
  - Base points
  - Time bonus
  - Streak bonus
  - Achievement bonus

- [ ] **T10-004**: Probar validaciones de formularios
  - Casos válidos
  - Casos inválidos
  - Edge cases

### 10.2 Integration Testing Manual

- [ ] **T10-005**: Probar flujo completo: crear → registrar → iniciar → jugar → finalizar
  - Crear partida desde organizador
  - Registrar 2+ jugadores
  - Iniciar partida
  - Jugar hasta el final
  - Verificar resultados

- [ ] **T10-006**: Probar múltiples jugadores concurrentes
  - 5-10 jugadores simultáneos
  - Verificar respuestas sincronizadas
  - Verificar rankings actualizados

- [ ] **T10-007**: Probar WebSocket communication
  - Latencia < 200ms
  - Eventos recibidos correctamente
  - Reconnection on disconnect

### 10.3 E2E Testing Manual

- [ ] **T10-008**: Probar flujo del organizador
  - Crear partida
  - Configurar parámetros
  - Monitorear en vivo
  - Ver resultados
  - Gestionar preguntas

- [ ] **T10-009**: Probar flujo del jugador
  - Registrarse
  - Esperar inicio
  - Responder preguntas
  - Ver resultados

- [ ] **T10-010**: Probar casos límite
  - Tiempo agotado
  - Desconexión de jugador
  - Jugador se une tarde
  - Todos fallan una pregunta

### 10.4 Cross-Browser Testing

- [ ] **T10-011**: Probar en Chrome
  - Última versión
  - Desktop y mobile

- [ ] **T10-012**: Probar en Firefox
  - Última versión
  - Desktop

- [ ] **T10-013**: Probar en Safari
  - iOS (iPhone/iPad)
  - macOS

- [ ] **T10-014**: Probar en Edge
  - Última versión
  - Desktop

### 10.5 Mobile Testing

- [ ] **T10-015**: Probar en iPhone (iOS 14+)
  - Portrait y landscape
  - Touch interactions
  - Safe areas

- [ ] **T10-016**: Probar en Android (Android 10+)
  - Portrait y landscape
  - Touch interactions
  - Various screen sizes

### 10.6 Performance Testing

- [ ] **T10-017**: Probar carga con 25 jugadores
  - Latencia WebSocket
  - API response time
  - UI responsiveness

- [ ] **T10-018**: Probar carga con 50 jugadores
  - Verificar estabilidad
  - Medir rendimiento
  - Identificar bottlenecks

- [ ] **T10-019**: Probar en conexión 3G
  - Page load time
  - Asset loading
  - Socket connection

### 10.7 Accessibility Testing

- [ ] **T10-020**: Probar con WAVE tool
  - WCAG AA compliance
  - Corregir errores

- [ ] **T10-021**: Probar keyboard navigation
  - Tab por todo el flujo
  - Sin mouse

- [ ] **T10-022**: Probar con screen reader
  - VoiceOver (macOS/iOS)
  - NVDA (Windows)

---

## 📋 FASE 11: POLISH Y OPTIMIZACIÓN

### 11.1 Code Quality

- [ ] **T11-001**: Ejecutar `bun run lint` y corregir errores
- [ ] **T11-002**: Revisar TypeScript strict mode
- [ ] **T11-003**: Revisar y optimizar imports
- [ ] **T11-004**: Agregar comentarios en código complejo
- [ ] **T11-005**: Eliminar código duplicado (DRY)
- [ ] **T11-006**: Refactorizar componentes grandes

### 11.2 Performance Optimization

- [ ] **T11-007**: Optimizar imágenes
  - Usar Next.js Image component
  - Lazy loading

- [ ] **T11-008**: Optimizar bundles
  - Code splitting
  - Dynamic imports

- [ ] **T11-009**: Optimizar queries de DB
  - Revisar N+1 queries
  - Agregar índices faltantes
  - Optimizar joins

- [ ] **T11-010**: Optimizar WebSocket
  - Minimizar payload
  - Batch updates

### 11.3 Error Handling

- [ ] **T11-011**: Implementar error boundaries
- [ ] **T11-012**: Agregar toast notifications para errores
- [ ] **T11-013**: Implementar retry logic en API calls
- [ ] **T11-014**: Agregar fallbacks para casos edge

### 11.4 Final Polish

- [ ] **T11-015**: Probar todos los tooltips
- [ ] **T11-016**: Probar todos los loading states
- [ ] **T11-017**: Probar todos los empty states
- [ ] **T11-018**: Probar todas las animaciones
- [ ] **T11-019**: Verificar consistencia de UI
- [ ] **T11-020**: Verificar textos y ortografía

---

## 📋 FASE 12: DOCUMENTACIÓN Y DEPLOY

### 12.1 Documentation

- [ ] **T12-001**: Crear README.md
  - Descripción del proyecto
  - Stack tecnológico
  - Instalación
  - Uso
  - Deploy

- [ ] **T12-002**: Documentar variables de entorno
  - `.env.example` con descripciones

- [ ] **T12-003**: Documentar estructura del proyecto
  - Directorios y archivos
  - Propósito de cada uno

- [ ] **T12-004**: Documentar API endpoints
  - Métodos, parámetros, respuestas

### 12.2 Deploy Preparation

- [ ] **T12-005**: Preparar `docker-compose.prod.yml`
  - Configuración de producción
  - Optimizaciones

- [ ] **T12-006**: Configurar Caddyfile para producción
  - SSL con Let's Encrypt
  - Routing correcto

- [ ] **T12-007**: Configurar health checks
  - Para todos los servicios

- [ ] **T12-008**: Configurar auto-restart
  - Restart policies en Docker

### 12.3 Final Deploy Test

- [ ] **T12-009**: Deploy en entorno staging
  - `docker-compose -f docker-compose.prod.yml up -d`
  - Verificar todos los servicios levantan
  - Probar flujo completo

- [ ] **T12-010**: Verificar logs
  - Revisar errores
  - Verificar performance

- [ ] **T12-011**: Probar backup/restore de DB
  - Backup manual
  - Restore manual

---

## RESUMEN

**Total de Tareas:** ~150 tareas organizadas en 12 fases

**Por Fase:**
1. Setup e Infraestructura: 17 tareas
2. Socket Service: 27 tareas
3. Backend API: 17 tareas
4. Frontend Organizador: 30 tareas
5. Frontend Jugador: 23 tareas
6. Cliente Socket: 10 tareas
7. Estado y Datos: 7 tareas
8. Diseño Visual y UX: 14 tareas
9. Seed de Preguntas: 6 tareas
10. Testing Manual: 22 tareas
11. Polish y Optimización: 20 tareas
12. Documentación y Deploy: 11 tareas

---

**¿Quieres que proceda a comenzar el desarrollo con esta lista de tareas, o prefieres ajustar alguna tarea o fase específica?**