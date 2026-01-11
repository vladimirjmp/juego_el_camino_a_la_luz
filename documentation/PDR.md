# PRD - Product Requirements Document
## El Camino a la Luz - Desafío Adventista

---

**Versión:** 1.0  
**Fecha:** 2025  
**Estado:** Draft - En desarrollo  
**Autoría:** Z.ai Code  

---

## 📋 Índice

1. [Introducción](#1-introducción)
2. [Visión del Producto](#2-visión-del-producto)
3. [Objetivos del Producto](#3-objetivos-del-producto)
4. [Público Objetivo](#4-público-objetivo)
5. [Descripción del Juego](#5-descripción-del-juego)
6. [Arquitectura del Sistema](#6-arquitectura-del-sistema)
7. [Stack Tecnológico](#7-stack-tecnológico)
8. [Diseño de Base de Datos](#8-diseño-de-base-de-datos)
9. [Funcionalidades del Producto](#9-funcionalidades-del-producto)
10. [Flujos de Usuario](#10-flujos-de-usuario)
11. [Sistema de Preguntas](#11-sistema-de-preguntas)
12. [Sistema de Puntuación](#12-sistema-de-puntuación)
13. [Diseño Visual y UX](#13-diseño-visual-y-ux)
14. [Requisitos Técnicos](#14-requisitos-técnicos)
15. [Requisitos Funcionales](#15-requisitos-funcionales)
16. [Requisitos No Funcionales](#16-requisitos-no-funcionales)
17. [Seguridad](#17-seguridad)
18. [Performance](#18-performance)
19. [Escalabilidad](#19-escalabilidad)
20. [Deploy y Despliegue](#20-deploy-y-despliegue)
21. [Testing](#21-testing)
22. [Roadmap de Desarrollo](#22-roadmap-de-desarrollo)
23. [Criterios de Aceptación](#23-criterios-de-aceptación)
24. [Métricas de Éxito](#24-métricas-de-éxito)

---

## 1. Introducción

### 1.1 Propósito del Documento

Este Product Requirements Document (PRD) define en detalle los requisitos funcionales, técnicos y de diseño para el desarrollo de "El Camino a la Luz - Desafío Adventista", un juego bíblico multijugador en tiempo real basado en las creencias de la Iglesia Adventista del Séptimo Día.

### 1.2 Alcance

El juego consiste en:
- Una vista general para el organizador/moderador (PC/Tablet)
- Una vista móvil para los jugadores (smartphones)
- Sistema de preguntas con múltiples tipos (opción múltiple, verdadero/falso, completación)
- Sistema de 3 niveles de dificultad configurable
- Comunicación en tiempo real via WebSockets
- Panel de administración de preguntas
- Base de datos PostgreSQL
- Arquitectura totalmente contenerizada (Docker Compose)

### 1.3 Restricciones

- Debe estar totalmente contenerizado
- Debe levantarse con `docker compose up -d`
- El stack ya está inicializado en Next.js 15
- Solo se puede usar la ruta `/` definida en `src/app/page.tsx`
- El servidor de desarrollo corre automáticamente en puerto 3000
- z-ai-web-dev-sdk debe usarse en backend únicamente
- No se pueden usar tests automatizados según requisitos

---

## 2. Visión del Producto

### 2.1 Misión

Crear una plataforma interactiva y divertida que permita a los miembros de la Iglesia Adventista del Séptimo Día (y público en general) aprender y reforzar sus conocimientos bíblicos y doctrinales a través de un juego competitivo y educativo multijugador en tiempo real.

### 2.2 Declaración de Producto

"El Camino a la Luz - Desafío Adventista" es un juego de preguntas y respuestas bíblico multijugador en tiempo real donde los jugadores compiten demostrando sus conocimientos sobre la Biblia y las doctrinas adventistas, con una experiencia moderna y atractiva accesible desde cualquier dispositivo móvil, gestionada desde un panel central por el organizador.

### 2.3 Valor Proposition

- **Educativo**: Refuerza conocimientos bíblicos y doctrinales adventistas
- **Interactivo**: Experiencia multijugador en tiempo real
- **Accesible**: Funciona en cualquier smartphone moderno
- **Configurable**: Organizador controla dificultad, categorías y parámetros
- **Moderno**: Diseño vistoso tipo gaming con avatares y animaciones
- **Flexible**: Sistema de preguntas extensible y personalizable
- **Contenerizado**: Despliegue simple con Docker Compose

---

## 3. Objetivos del Producto

### 3.1 Objetivos Principales

1. **Engagement Educativo**: Crear una herramienta que haga el aprendizaje bíblico entretenido
2. **Interacción Social**: Fomentar la competencia sana y el aprendizaje colaborativo
3. **Accesibilidad**: Permitir que grupos pequeños y grandes participen simultáneamente
4. **Administración Simplificada**: El organizador puede gestionar todo desde un panel central
5. **Escalabilidad**: La arquitectura soporta crecimiento en número de usuarios y funcionalidades
6. **Contenido Doctrinal**: Mantener fidelidad a las enseñanzas adventistas del séptimo día

### 3.2 Objetivos Técnicos

1. **Performance**: Respuestas en tiempo real (< 100ms latencia WebSocket)
2. **Disponibilidad**: 99% uptime en producción
3. **Escalabilidad**: Soportar hasta 50 jugadores concurrentes por partida (MVP)
4. **Portabilidad**: Despliegue simplificado con Docker Compose
5. **Mantenibilidad**: Código limpio, modular y bien documentado
6. **Testabilidad**: Arquitectura que permita testing manual exhaustivo

### 3.3 Objetivos de Usuario (Jugadores)

1. **Facilidad de Uso**: Registro en < 30 segundos
2. **Claridad**: Interfaz intuitiva sin necesidad de tutorial previo
3. **Feedback**: Respuestas inmediatas y visuales a cada acción
4. **Motivación**: Sistema de puntuación, rachas y logros
5. **Accesibilidad**: Funciona en cualquier smartphone iOS/Android

### 3.4 Objetivos de Usuario (Organizador)

1. **Control Total**: Visibilidad completa del estado del juego
2. **Flexibilidad**: Configuración de dificultad, categorías y tiempo
3. **Monitoreo**: Vista en tiempo real de progreso y respuestas
4. **Administración**: Panel para crear/editar preguntas
5. **Análisis**: Estadísticas y resultados detallados

---

## 4. Público Objetivo

### 4.1 Segmentos Primarios

**4.1.1 Grupos de Estudio Bíblico**
- **Perfil**: Miembros de iglesias adventistas que participan en estudios bíblicos
- **Edad**: 18-65 años
- **Nivel de conocimiento**: Intermedio a avanzado
- **Motivación**: Reforzar aprendizaje bíblico de manera interactiva
- **Uso esperado**: Sesiones semanales de estudio

**4.1.2 Escuelas Sabáticas (Clases de Escuela Sabática)**
- **Perfil**: Profesores y alumnos de Escuela Sabática
- **Edad**: 12-80 años (todas las divisiones)
- **Nivel de conocimiento**: Variable por división
- **Motivación**: Hacer la clase más interactiva y participativa
- **Uso esperado**: Clases sabáticas semanales

**4.1.3 Eventos de la Iglesia**
- **Perfil**: Organizadores de eventos juveniles, convenciones, campamentos
- **Edad**: 15-35 años (enfocado en juventud)
- **Nivel de conocimiento**: Variable
- **Motivación**: Actividad lúdica y educativa en eventos
- **Uso esperado**: Eventos ocasionales o programas especiales

**4.1.4 Familias Adventistas**
- **Perfil**: Familias que desean actividades educativas en casa
- **Edad**: Multi-generacional (niños, padres, abuelos)
- **Nivel de conocimiento**: Variable
- **Motivación**: Actividad familiar educativa y divertida
- **Uso esperado**: Actividades familiares semanales

### 4.2 Segmentos Secundarios

**4.2.1 Personas Interesadas en la Biblia**
- **Perfil**: No adventistas interesados en conocimiento bíblico
- **Edad**: 18-50 años
- **Motivación**: Curiosidad sobre doctrinas cristianas
- **Uso esperado**: Exploración casual

**4.2.2 Instituciones Educativas Adventistas**
- **Perfil**: Colegios y universidades adventistas
- **Edad**: Estudiantes de secundaria y universidad
- **Motivación**: Herramienta educativa complementaria
- **Uso esperado**: Actividades en clase

---

## 5. Descripción del Juego

### 5.1 Concepto Central

"El Camino a la Luz - Desafío Adventista" es un juego competitivo de preguntas y respuestas en tiempo real donde múltiples jugadores responden preguntas bíblicas y doctrinales desde sus dispositivos móviles mientras un organizador monitorea y gestiona la partida desde una vista central.

### 5.2 Mecánica de Juego

#### 5.2.1 Fase de Configuración

1. El organizador accede a la vista general (PC/Tablet)
2. Configura los parámetros de la partida:
   - **Nombre de la partida** (opcional)
   - **Número de preguntas** por jugador (5, 10, 15, 20, 25, 30)
   - **Distribución de dificultad**: Porcentajes para Fácil, Medio, Difícil
   - **Categorías**: Selección de temáticas (Doctrinas, Historia, Profecías, Vida Cristiana)
   - **Tiempo por pregunta**: Configurable por nivel de dificultad
3. Sistema genera un código único de partida (ej: LUZ-4721)
4. Organizador comparte el código con los jugadores (QR code opcional)

#### 5.2.2 Fase de Registro

1. Los jugadores acceden desde sus smartphones a la URL del juego
2. Ingresan:
   - **Nombre/Nickname**
   - **Código de partida**
   - **Avatar** (opcional, selección de iconos)
3. Sistema valida el código y conecta al jugador a la partida
4. Jugador ve pantalla de espera con lista de otros jugadores conectados
5. Organizador ve lista en tiempo real de jugadores registrados

#### 5.2.3 Fase de Inicio

1. Cuando suficientes jugadores se han registrado (mínimo 2, máximo configurable)
2. Organizador presiona botón "INICIAR PARTIDA"
3. Sistema:
   - Calcula distribución de preguntas según configuración
   - Selecciona preguntas aleatorias del banco disponible
   - Asigna preguntas a cada jugador (pueden variar entre jugadores)
   - Notifica a todos los jugadores que el juego ha comenzado

#### 5.2.4 Fase de Juego (Competición)

1. Cada jugador recibe preguntas según la configuración
2. Los jugadores responden a su propio ritmo (no sincronizado)
3. Para cada pregunta:
   - Jugador ve pregunta con tipo (opción múltiple, V/F, completación)
   - Timer visual muestra tiempo restante
   - Jugador selecciona respuesta
   - Sistema valida respuesta inmediatamente
   - Feedback visual:
     - ✓ Correcto: Muestra puntos ganados, animación positiva
     - ✗ Incorrecto: Muestra respuesta correcta, referencia bíblica
   - Botón "SIGUIENTE PREGUNTA" aparece para continuar

4. Mientras tanto, el organizador ve en tiempo real:
   - Estado de cada jugador (esperando, respondiendo, finalizado)
   - Pregunta actual que está respondiendo cada uno
   - Dificultad de la pregunta actual
   - Puntuación acumulada
   - Progreso (pregunta X de Y)
   - Últimas respuestas (historial visual con ✓✗)
   - Rachas activas (ej: 🔥 3 correctas consecutivas)

#### 5.2.5 Fase de Finalización

1. Cuando todos los jugadores terminan o el organizador detiene el juego
2. Sistema calcula rankings finales
3. Vista general:
   - Muestra tabla de posiciones con medallas (🥇🥈🥉)
   - Muestra estadísticas globales de la partida
   - Ofrece opción de ver detalles por jugador
4. Vista móvil de cada jugador:
   - Muestra su posición final
   - Estadísticas individuales:
     - Puntuación total
     - % de respuestas correctas
     - Racha máxima
     - Tiempo promedio por respuesta
     - Desempeño por dificultad (Fácil/Medio/Difícil)
   - Botones para "JUGAR DE NUEVO" o "SALIR"

### 5.3 Tipos de Preguntas

#### 5.3.1 Opción Múltiple (4 opciones)

**Formato:**
```
Pregunta: ¿Cuál es el cuarto mandamiento?

Opciones:
A) Honra a tu padre y a tu madre
B) No matarás
C) Acuérdate del día de reposo para santificarlo
D) No hurtarás

Respuesta correcta: C
```

**Características:**
- 4 opciones de respuesta
- Una única respuesta correcta
- Aplicable a todos los niveles de dificultad
- Mayor dificultad = opciones más similares/confusas

#### 5.3.2 Verdadero / Falso

**Formato:**
```
Pregunta: El Sábado fue santificado como el séptimo día de la semana según el cuarto mandamiento.

Opciones:
○ Verdadero
● Falso

Respuesta correcta: Verdadero
```

**Características:**
- 2 opciones solamente
- Una única respuesta correcta
- Ideal para preguntas de afirmación doctrinal
- Puede ser engañoso en nivel difícil

#### 5.3.3 Completación con Opciones

**Formato:**
```
Pregunta: Juan 3:16 dice:
"De tal manera ______ Dios al _____ que dió a su ________ para que todo aquel que en él crea no se pierda más tenga vida eterna"

Opciones:
A) consintió, hijo, vida
B) amó, mundo, hijo unigénito
C) miró, pueblo, ser amado

Respuesta correcta: B
```

**Características:**
- 3-4 opciones de completación
- Frase bíblica con espacios en blanco
- La opción completa todos los espacios
- Ideal para memorización de versículos

#### 5.3.4 Referencia Bíblica (Identificar Versículo)

**Formato:**
```
Pregunta: ¿Qué versículo dice: "El principio de sabiduría es el temor de Jehová"?

Opciones:
A) Proverbios 1:7
B) Salmos 111:10
C) Job 28:28
D) Todas las anteriores

Respuesta correcta: D
```

**Características:**
- 4 opciones (versículos diferentes)
- Una o múltiples correctas (configurable)
- Prueba conocimiento de ubicación bíblica
- Mayor dificultad = versículos menos conocidos

#### 5.3.5 Secuencia (Identificar Evento)

**Formato:**
```
Pregunta: ¿Cuál fue el primer evento del diluvio según Génesis?

Opciones:
A) Noé entró en el arca
B) Las aguas cubrieron la tierra
C) Llovió por 40 días y 40 noches
D) Dios le dijo a Noé que construyera el arca

Respuesta correcta: D
```

**Características:**
- 4 opciones (eventos relacionados)
- Una única respuesta correcta
- Prueba conocimiento cronológico
- Ideal para historia bíblica

---

## 6. Arquitectura del Sistema

### 6.1 Arquitectura de Alto Nivel

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        DOCKER COMPOSE ENVIRONMENT                           │
│                  (docker-compose up -d levanta todo)                       │
└─────────────────────────────────────────────────────────────────────────────┘
                                       │
                    ┌──────────────────┴──────────────────┐
                    │                                      │
         ┌──────────────────────┐              ┌──────────────────────┐
         │   FRONTEND SERVICE   │              │   POSTGRESQL DB      │
         │   (Next.js 15)       │              │   (Contenedor)       │
         │   Puerto 3000        │              │   Puerto 5432        │
         │                      │              │                      │
         │  - Paginas Web       │◄────────────►│  - Datos persistentes│
         │  - API Routes        │  Prisma ORM   │  - Preguntas        │
         │  - Server Components  │              │  - Juegos           │
         │  - Client Components │              │  - Jugadores        │
         └──────────────────────┘              └──────────────────────┘
                    │                                      │
                    │              Socket Events            │
                    └──────────────────┐                  │
                                       ▼                  │
                    ┌──────────────────────┐              │
                    │   SOCKET SERVICE     │              │
                    │   (Bun + Socket.io)  │              │
                    │   Puerto 3003        │              │
                    │                      │              │
                    │  - Game Logic        │              │
                    │  - Real-time Events  │              │
                    │  - Player Sync       │◄─────────────┘
                    │  - Score Updates     │
                    └──────────────────────┘
                                       │
                    ┌──────────────────┴──────────────────┐
                    │                                      │
         ┌──────────────────────┐              ┌──────────────────────┐
         │  ORGANIZADOR VIEW     │              │  JUGADOR VIEW        │
         │  (PC/Tablet)         │              │  (Móvil)             │
         │  - Dashboard         │              │  - Registro          │
         │  - Lobby             │              │  - Juego             │
         │  - Monitoreo         │              │  - Resultados        │
         │  - Configuración     │              │  - Feedback          │
         └──────────────────────┘              └──────────────────────┘
                    │                                      │
                    └──────────────────┬──────────────────┘
                                       ▼
                    ┌──────────────────────────────┐
                    │     CADDY GATEWAY             │
                    │     (Reverse Proxy)           │
                    │     Puertos 80/443            │
                    │                              │
                    │  - SSL Termination           │
                    │  - Port Transformation       │
                    │  - XTransformPort routing    │
                    └──────────────────────────────┘
                                       │
                    ┌──────────────────┴──────────────────┐
                    │                                      │
         ┌──────────────────────┐              ┌──────────────────────┐
         │   ORGANIZADOR        │              │   JUGADORES          │
         │   (Browser)          │              │   (Smartphones)      │
         │                      │              │                      │
         │  - localhost:3000   │              │  - URL compartida    │
         │  - Vista General     │              │  - iOS / Android     │
         │                      │              │  - Vista Móvil        │
         └──────────────────────┘              └──────────────────────┘
```

### 6.2 Diagrama de Componentes

#### 6.2.1 Frontend Service (Next.js 15)

**Componentes:**

1. **App Router Pages**
   - `/` - Vista principal (Organizador)
   - `/player` - Vista móvil (Jugador) - mismo route pero responsive

2. **API Routes (Server Actions)**
   - `POST /api/games` - Crear nueva partida
   - `GET /api/games/[code]` - Obtener datos de partida
   - `PUT /api/games/[code]/start` - Iniciar partida
   - `PUT /api/games/[code]/pause` - Pausar partida
   - `PUT /api/games/[code]/end` - Finalizar partida
   - `POST /api/players` - Registrar jugador
   - `GET /api/questions` - Listar preguntas
   - `POST /api/questions` - Crear pregunta
   - `PUT /api/questions/[id]` - Editar pregunta
   - `DELETE /api/questions/[id]` - Eliminar pregunta
   - `GET /api/games/[code]/results` - Obtener resultados

3. **UI Components**
   - **Game Components**:
     - `Dashboard` - Panel principal del organizador
     - `Lobby` - Sala de espera
     - `GameMonitor` - Monitoreo en tiempo real
     - `Leaderboard` - Tabla de posiciones
     - `ConfigPanel` - Configuración de partida
   
   - **Player Components**:
     - `MobileGame` - Vista principal móvil
     - `QuestionCard` - Tarjeta de pregunta
     - `AnswerFeedback` - Feedback visual
     - `ResultsView` - Vista de resultados
     - `AvatarSelector` - Selector de avatares
   
   - **Admin Components**:
     - `QuestionBank` - Banco de preguntas
     - `QuestionEditor` - Editor de preguntas
     - `QuestionList` - Lista de preguntas
     - `StatsDashboard` - Estadísticas

4. **Client State (Zustand)**
   - `useGameStore` - Estado del juego
   - `usePlayerStore` - Estado del jugador
   - `useUIStore` - Estado de UI (modal, toasts)

5. **Server State (TanStack Query)**
   - Fetching de preguntas
   - Fetching de resultados
   - Caching de datos estáticos

#### 6.2.2 Socket Service (Bun + Socket.io)

**Componentes:**

1. **Socket Server (`index.ts`)**
   - Configuración de Socket.io
   - CORS handling
   - Connection management
   - Event routing

2. **Game Manager (`lib/game-manager.ts`)**
   - Creación de salas
   - Gestión de estado del juego
   - Transiciones de estado (WAITING → IN_PROGRESS → ENDED)
   - Validación de reglas del juego

3. **Question Selector (`lib/question-selector.ts`)**
   - Selección aleatoria de preguntas
   - Distribución por dificultad
   - Mezcla de categorías
   - Asignación a jugadores

4. **Score Calculator (`lib/score-calculator.ts`)**
   - Cálculo de puntos por respuesta
   - Bonus por tiempo
   - Bonus por rachas
   - Cálculo de rankings

5. **Socket Events**
   - `join:game` - Jugador se une
   - `leave:game` - Jugador sale
   - `game:start` - Iniciar juego
   - `game:pause` - Pausar juego
   - `game:end` - Finalizar juego
   - `answer:submit` - Jugador responde
   - `player:joined` - Broadcast de nuevo jugador
   - `player:left` - Broadcast de jugador saliente
   - `game:updated` - Broadcast de estado actualizado
   - `answer:received` - Broadcast de respuesta
   - `game:started` - Broadcast de inicio
   - `game:ended` - Broadcast de fin

#### 6.2.3 PostgreSQL Database

**Tablas principales:**

1. **`games`** - Partidas/Juegos
2. **`players`** - Jugadores
3. **`questions`** - Banco de preguntas
4. **`game_questions`** - Preguntas asignadas a juegos
5. **`player_answers`** - Respuestas de jugadores
6. **`achievements`** - Logros desbloqueados

### 6.3 Flujo de Datos

#### 6.3.1 Flujo de Registro

```
Jugador Frontend                    Socket Service              PostgreSQL
     │                                   │                           │
     ├─► POST /api/players               │                           │
     │   {name, code, avatar}           │                           │
     │                                   │                           │
     │◄─── 200 OK                        │                           │
     │   {playerId, gameStatus}          │                           │
     │                                   │                           │
     ├─► socket.emit('join:game')        │                           │
     │   {playerId, gameId, name, avatar}                           │
     │                                   │                           │
     │                                   ├─► INSERT players         │
     │                                   │                           │
     │                                   ├─► UPDATE games            │
     │                                   │   (playerCount++)        │
     │                                   │                           │
     │◄──── socket.on('player:joined')   │                           │
     │◄──── socket.on('game:updated')     │                           │
     │◄──── socket.on('players:list')    │                           │
     │                                   │                           │
```

#### 6.3.2 Flujo de Respuesta

```
Jugador Frontend                    Socket Service              PostgreSQL
     │                                   │                           │
     ├─► socket.emit('answer:submit')    │                           │
     │   {playerId, questionId,          │                           │
     │    selectedOption, timeTaken}     │                           │
     │                                   │                           │
     │                                   ├─► SELECT question         │
     │                                   │                           │
     │                                   ├─► Calculate score        │
     │                                   │   (base + time + streak)  │
     │                                   │                           │
     │                                   ├─► INSERT player_answers  │
     │                                   │                           │
     │                                   ├─► UPDATE players          │
     │                                   │   (score, currentQuestion,│
     │                                   │    streak, stats)         │
     │                                   │                           │
     │◄──── socket.on('answer:feedback')  │                           │
     │◄──── socket.on('game:updated')    │                           │
     │                                   │                           │
```

#### 6.3.3 Flujo de Monitoreo

```
Organizador Frontend                 Socket Service              PostgreSQL
     │                                   │                           │
     ├─► socket.on('player:joined')      │                           │
     │◄──── socket.on('game:updated')    │                           │
     │◄──── socket.on('answer:received') │                           │
     │                                   │                           │
     │◄───── GET /api/games/[code]       │                           │
     │       (periodic refresh)         │                           │
     │                                   │                           │
     │                                   ├─► SELECT games, players  │
     │                                   │   WHERE game.id          │
     │                                   │                           │
```

---

## 7. Stack Tecnológico

### 7.1 Stack Frontend

| Componente | Tecnología | Versión | Propósito |
|------------|------------|---------|-----------|
| **Framework** | Next.js | 15 | Framework React con App Router |
| **Lenguaje** | TypeScript | 5 | Type safety y developer experience |
| **Estilos** | Tailwind CSS | 4 | Utility-first CSS framework |
| **UI Components** | shadcn/ui | Latest | Component library pre-built |
| **Icons** | Lucide React | Latest | Icon library moderna |
| **State Management** | Zustand | Latest | Client state management |
| **Server State** | TanStack Query | Latest | Server state & caching |
| **Real-time** | Socket.io Client | Latest | WebSocket communication |
| **Theme** | next-themes | Latest | Dark/light mode |
| **Animations** | Framer Motion | Latest | UI animations |
| **Forms** | React Hook Form | Latest | Form management |
| **Validation** | Zod | Latest | Schema validation |

### 7.2 Stack Backend

| Componente | Tecnología | Versión | Propósito |
|------------|------------|---------|-----------|
| **API** | Next.js API Routes | 15 | RESTful API endpoints |
| **Runtime** | Bun | Latest | Fast JavaScript runtime (socket service) |
| **WebSocket** | Socket.io | 4 | Real-time bidirectional communication |
| **ORM** | Prisma | Latest | Database ORM & migrations |
| **Database** | PostgreSQL | 16 | Relational database |
| **Validation** | Zod | Latest | Request/Response validation |

### 7.3 Stack Infraestructura

| Componente | Tecnología | Versión | Propósito |
|------------|------------|---------|-----------|
| **Containerization** | Docker | Latest | Containerization |
| **Orchestration** | Docker Compose | Latest | Multi-container orchestration |
| **Reverse Proxy** | Caddy | Latest | SSL, routing, port transformation |
| **SSL** | Let's Encrypt | Auto | HTTPS certificates |
| **Volumen** | Docker Volumes | - | Data persistence |

### 7.4 Stack Development

| Componente | Tecnología | Versión | Propósito |
|------------|------------|---------|-----------|
| **Package Manager** | Bun | Latest | Fast dependency management |
| **Linting** | ESLint | Latest | Code linting |
| **Type Checking** | TypeScript Compiler | 5 | Static type checking |
| **Formatting** | Prettier | Latest | Code formatting |
| **Git** | Git | Latest | Version control |

---

## 8. Diseño de Base de Datos

### 8.1 Diagrama ER (Entity Relationship)

```
┌─────────────┐       1:N       ┌─────────────┐       N:1       ┌─────────────┐
│    Game     │◄────────────────│   Player    │─────────────────►│ Achievement │
├─────────────┤                 ├─────────────┤                 └─────────────┘
│ id (PK)     │                 │ id (PK)     │
│ code        │                 │ gameId (FK) │
│ name        │                 │ name        │
│ status      │       1:N       │ avatar      │
│ totalQuestions│◄─────────────│ score       │
│ easyPercent │                 │ status      │
│ mediumPercent│                │ currentQuestion│
│ hardPercent │                 │ streak      │
│ timePerQuestion │            │ maxStreak   │
│ categories  │                 │ correctAnswers│
│ createdAt   │       N:1       │ totalAnswers│
│ startedAt   │────────────────►│ timeSpent   │
│ endedAt     │                 │ connectedAt │
└─────────────┘                 │ lastActive  │
       │                         └─────────────┘
       │                               │
       │                               │ 1:N
       │                               │
       │                         ┌─────────────┐
       │                         │PlayerAnswer │
       │                         ├─────────────┤
       │                         │ id (PK)     │
       │                  N:1    │ playerId (FK)│
       │                         │ questionId (FK)
       │                         │ selectedOption│
       │                         │ isCorrect   │
       │                         │ timeTaken   │
       │                         │ pointsEarned│
       │                         │ answeredAt  │
       │                         └─────────────┘
       │                               │
       │                               │
       │                         N:1   │
       │                               │
       │                         ┌──────┴──────┐
       │                         │   Question  │
       │                         ├─────────────┤
       │                    N:1  │ id (PK)     │
       │◄────────────────────────│ text        │
       │                         │ type        │
       │                         │ difficulty  │
       │                         │ category    │
       │                         │ options     │
       │                         │ correctOption│
       │                         │ explanation │
       │                         │ bibleReference│
       │                         │ points      │
       │                         │ createdAt   │
       │                         └─────────────┘
       │
       │                   N:N
       │
       ┌─────────────────────────────────┐
       │        GameQuestion             │
       ├─────────────────────────────────┤
       │ id (PK)                         │
       │ gameId (FK)                     │
       │ questionId (FK)                 │
       │ order                           │
       │ difficulty                      │
       └─────────────────────────────────┘
```

### 8.2 Schema Prisma Completo

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgres"
  url      = env("DATABASE_URL")
}

// ===========================
// ENUMS
// ===========================

enum GameStatus {
  WAITING
  IN_PROGRESS
  PAUSED
  ENDED
}

enum PlayerStatus {
  WAITING
  PLAYING
  FINISHED
  DISCONNECTED
}

enum QuestionType {
  MULTIPLE_CHOICE
  TRUE_FALSE
  FILL_BLANK
  BIBLE_REFERENCE
  SEQUENCE
}

enum Difficulty {
  EASY
  MEDIUM
  HARD
}

enum AchievementType {
  FIRST_CORRECT
  STREAK_3
  STREAK_5
  STREAK_7
  STREAK_10
  PERFECT_SCORE
  ALL_EASY_CORRECT
  ALL_MEDIUM_CORRECT
  ALL_HARD_CORRECT
  FAST_ANSWER
  HARD_STREAK_3
  HARD_STREAK_5
  SPEED_DEMON
  BIBLICAL_SCHOLAR
}

// ===========================
// MODELS
// ===========================

model Game {
  id                String        @id @default(cuid())
  code              String        @unique @db.VarChar(10)
  name              String?       @db.VarChar(100)
  status            GameStatus    @default(WAITING)
  
  // Configuración de preguntas
  totalQuestions    Int           @default(10)
  easyPercent       Int           @default(25)
  mediumPercent     Int           @default(50)
  hardPercent       Int           @default(25)
  
  // Tiempos por nivel (segundos)
  easyTime          Int           @default(30)
  mediumTime        Int           @default(25)
  hardTime          Int           @default(20)
  
  // Categorías seleccionadas (JSON array)
  categories        String        @db.Text
  
  // Fechas
  createdAt         DateTime      @default(now())
  startedAt         DateTime?
  endedAt           DateTime?
  
  // Relaciones
  players           Player[]
  gameQuestions     GameQuestion[]
  
  @@index([code])
  @@index([status])
  @@map("games")
}

model Player {
  id                String        @id @default(cuid())
  gameId            String
  game              Game          @relation(fields: [gameId], references: [id], onDelete: Cascade)
  
  // Información del jugador
  name              String        @db.VarChar(50)
  avatar            String?       @db.VarChar(10)
  
  // Estado
  status            PlayerStatus  @default(WAITING)
  
  // Puntuación y progreso
  score             Int           @default(0)
  currentQuestion   Int           @default(0)
  maxQuestions      Int
  
  // Estadísticas
  streak            Int           @default(0)
  maxStreak         Int           @default(0)
  correctAnswers    Int           @default(0)
  totalAnswers      Int           @default(0)
  timeSpent         Int           @default(0)
  
  // Estadísticas por dificultad
  easyCorrect       Int           @default(0)
  easyTotal         Int           @default(0)
  mediumCorrect     Int           @default(0)
  mediumTotal       Int           @default(0)
  hardCorrect       Int           @default(0)
  hardTotal         Int           @default(0)
  
  // Fechas
  connectedAt       DateTime      @default(now())
  lastActive        DateTime      @default(now())
  finishedAt        DateTime?
  
  // Relaciones
  answers           PlayerAnswer[]
  achievements      Achievement[]
  
  @@index([gameId])
  @@index([status])
  @@map("players")
}

model Question {
  id                String        @id @default(cuid())
  
  // Contenido
  text              String        @db.Text
  type              QuestionType
  difficulty        Difficulty
  category          String        @db.VarChar(50)
  
  // Opciones (JSON array)
  options           String        @db.Text
  correctOption     Int           // Index de la opción correcta
  
  // Explicación
  explanation       String?       @db.Text
  bibleReference    String?       @db.VarChar(100)
  
  // Puntos base
  points            Int           @default(100)
  
  // Metadatos
  isActive          Boolean       @default(true)
  createdAt         DateTime      @default(now())
  updatedAt         DateTime      @updatedAt
  
  // Relaciones
  gameQuestions     GameQuestion[]
  playerAnswers     PlayerAnswer[]
  
  @@index([difficulty])
  @@index([category])
  @@index([type])
  @@index([isActive])
  @@map("questions")
}

model GameQuestion {
  id                String        @id @default(cuid())
  gameId            String
  game              Game          @relation(fields: [gameId], references: [id], onDelete: Cascade)
  
  questionId        String
  question          Question      @relation(fields: [questionId], references: [id])
  
  order             Int
  difficulty        Difficulty
  
  @@unique([gameId, questionId])
  @@index([gameId])
  @@index([questionId])
  @@map("game_questions")
}

model PlayerAnswer {
  id                String        @id @default(cuid())
  
  playerId          String
  player            Player        @relation(fields: [playerId], references: [id], onDelete: Cascade)
  
  questionId        String
  question          Question      @relation(fields: [questionId], references: [id])
  
  // Respuesta
  selectedOption    Int?
  isCorrect         Boolean
  timeTaken         Int           // Segundos
  
  // Puntos
  pointsEarned      Int           @default(0)
  timeBonus         Int           @default(0)
  streakBonus       Int           @default(0)
  totalPoints       Int           @default(0)
  
  answeredAt        DateTime      @default(now())
  
  @@index([playerId])
  @@index([questionId])
  @@index([playerId, questionId])
  @@map("player_answers")
}

model Achievement {
  id                String        @id @default(cuid())
  
  playerId          String
  player            Player        @relation(fields: [playerId], references: [id], onDelete: Cascade)
  
  type              AchievementType
  name              String        @db.VarChar(100)
  description       String        @db.Text
  
  points            Int           @default(0)
  
  unlockedAt        DateTime      @default(now())
  
  @@index([playerId])
  @@index([type])
  @@map("achievements")
}
```

### 8.3 Índices y Optimizaciones

**Índices definidos:**
- `games.code` - Lookup rápido por código de partida
- `games.status` - Filtrado de partidas activas
- `players.gameId` - Consultas de jugadores por juego
- `players.status` - Filtrado de jugadores activos
- `questions.difficulty` - Selección por dificultad
- `questions.category` - Filtrado por categoría
- `questions.type` - Filtrado por tipo
- `questions.isActive` - Solo preguntas activas
- `player_answers.playerId` - Historial de respuestas
- `achievements.playerId` - Logros por jugador

**Optimizaciones de queries:**
- Uso de índices compuestos para queries frecuentes
- LIMIT en listas grandes con paginación
- Caching con TanStack Query para datos estáticos
- JOIN optimizados con Prisma

---

## 9. Funcionalidades del Producto

### 9.1 Funcionalidades del Organizador

#### 9.1.1 Creación de Partida

**Descripción:**
El organizador puede crear una nueva partida configurando todos los parámetros.

**Campos configurables:**
- **Nombre de partida** (opcional, max 100 caracteres)
- **Número de preguntas** (5, 10, 15, 20, 25, 30)
- **Distribución de dificultad:**
  - Porcentaje Fácil (slider 0-100%)
  - Porcentaje Medio (slider 0-100%)
  - Porcentaje Difícil (slider 0-100%)
  - Validación: Total debe ser 100%
- **Presets rápidos:**
  - "Equilibrado": 33% Fácil | 34% Medio | 33% Difícil
  - "Desafío": 20% Fácil | 60% Medio | 20% Difícil
  - "Experto": 10% Fácil | 40% Medio | 50% Difícil
  - "Familiar": 50% Fácil | 40% Medio | 10% Difícil
- **Categorías** (checkboxes):
  - Doctrinas Fundamentales
  - Historia Bíblica
  - Profecías
  - Vida Cristiana
- **Tiempo por pregunta** (por nivel):
  - Fácil: 30s (configurable 15-60s)
  - Medio: 25s (configurable 10-45s)
  - Difícil: 20s (configurable 5-30s)

**Validaciones:**
- Suma de porcentajes debe ser 100%
- Mínimo 1 categoría seleccionada
- Número de preguntas válido (5-30)
- Tiempos positivos y lógicos

**Output:**
- Código único de 6 caracteres (ej: LUZ-4721)
- URL para compartir con jugadores

#### 9.1.2 Sala de Espera (Lobby)

**Descripción:**
Vista donde el organizador ve los jugadores que se están registrando.

**Características:**
- Lista en tiempo real de jugadores conectados
- Avatar de cada jugador
- Nombre del jugador
- Estado de conexión (✅ conectado, ⚠️ desconectado)
- Contador de jugadores (ej: 5/8)
- Botón "UNIR MÁS JUGADORES" (muestra código + QR)
- Botón "INICIAR PARTIDA" (habilitado con ≥2 jugadores)
- Actualización automática vía WebSocket

**Información mostrada por jugador:**
```
┌──────────────┐
│   👩🏽        │
│   María      │
│   Pérez      │
│   ⚡ Lista    │
└──────────────┘
```

#### 9.1.3 Panel de Monitoreo en Vivo

**Descripción:**
Dashboard que muestra el estado en tiempo real de todos los jugadores.

**Características:**
- **Timer global:** Tiempo transcurrido desde inicio
- **Leaderboard dinámico:** Rankings actualizados en vivo
- **Tarjetas de jugadores:**
  - Posición (🥇🥈🥉)
  - Avatar y nombre
  - Puntuación total
  - Barra de progreso (ej: [████████░░] 8/10)
  - Pregunta actual:
    - Texto abreviado
    - Nivel de dificultad (🟢🟡🔴)
    - Categoría
  - Últimas 5 respuestas (✓✗)
  - Racha actual (🔥 3)
  - Estado (esperando, respondiendo, finalizado)

**Actualizaciones en tiempo real:**
- Cada 5 segundos o cuando un jugador responde
- Via WebSocket para latencia mínima

**Controles:**
- [⏸️ PAUSAR] - Pausa el juego para todos
- [📊 VER DETALLES] - Muestra estadísticas detalladas
- [🏁 FINALIZAR] - Termina la partida anticipadamente

#### 9.1.4 Gestión de Preguntas (Panel Admin)

**Descripción:**
Panel para crear, editar y gestionar el banco de preguntas.

**Secciones:**

**1. Listado de Preguntas**
- Tabla con todas las preguntas
- Filtros:
  - Por categoría
  - Por dificultad
  - Por tipo
  - Por estado (activa/inactiva)
  - Búsqueda por texto
- Paginación (20 por página)
- Acciones por fila: [Editar] [Eliminar] [Desactivar]
- Acciones masivas: [Exportar] [Importar]

**2. Editor de Pregunta**
- Campos:
  - **Tipo:** Dropdown (Opción Múltiple, V/F, Completación, Referencia, Secuencia)
  - **Dificultad:** Radio (🟢 Fácil, 🟡 Medio, 🔴 Difícil)
  - **Categoría:** Dropdown (customizable)
  - **Texto de pregunta:** Textarea con preview
  - **Opciones:**
    - Lista dinámica de opciones (2-4 según tipo)
    - Cada opción con checkbox "Correcta"
    - Reordenamiento drag-and-drop
  - **Explicación:** Textarea (referencia bíblica y explicación)
  - **Referencia bíblica:** Input (ej: Juan 3:16)
  - **Puntos base:** Number input
  - **Estado:** Toggle (Activa/Inactiva)
- Validaciones:
  - Al menos 2 opciones
  - Exactamente 1 opción correcta (para la mayoría de tipos)
  - Texto de pregunta no vacío
  - Referencia bíblica válida (formato)

**3. Importación/Exportación**
- **Exportar:**
  - Formato: JSON/CSV
  - Opciones: Todas / Filtradas
- **Importar:**
  - Formato: JSON/CSV
  - Validación de estructura
  - Preview antes de importar
  - Manejo de duplicados (saltar/actualizar/crear)

#### 9.1.5 Vista de Resultados

**Descripción:**
Pantalla que muestra los resultados finales de la partida.

**Secciones:**

**1. Podio Principal**
- Top 3 jugadores con medallas animadas
- Avatar grande, nombre, puntuación
- Efectos de confetti

**2. Tabla Completa de Posiciones**
- Todas las columnas:
  - Posición
  - Jugador (avatar + nombre)
  - Puntuación total
  - % Correctas
  - Racha máxima
  - Tiempo promedio
  - Desglose por dificultad (🟢🟡🔴)

**3. Estadísticas Globales de la Partida**
- Preguntas totales respondidas
- % Promedio de respuestas correctas
- Pregunta más acertada
- Pregunta más fallada
- Racha más larga
- Jugador más rápido
- Categoría con mejor desempeño

**4. Acciones**
- [📥 EXPORTAR RESULTADOS] - CSV/PDF
- [🔄 NUEVA PARTIDA] - Reiniciar con misma configuración
- [🏠 VOLVER AL INICIO] - Crear nueva partida

### 9.2 Funcionalidades del Jugador

#### 9.2.1 Registro en el Juego

**Descripción:**
Formulario simple para que los jugadores se unan a una partida.

**Campos:**
- **Nombre/Nickname:**
  - Text input
  - Max 50 caracteres
  - Validación: No vacío, caracteres especiales permitidos
- **Código de partida:**
  - Text input (uppercase automático)
  - Formato: XXXXXX (ej: LUZ-4721)
  - Validación: Código válido y juego en estado WAITING
- **Avatar:** (opcional)
  - Grid de avatares disponibles
  - Selección por click
  - Avatar por defecto si no selecciona

**Validaciones:**
- Código válido
- Juego existe y está en estado WAITING
- Nombre no duplicado en la partida
- Máximo de jugadores no excedido (configurable, default 50)

**Botón:**
- [🚀 UNIRSE AL JUEGO] - Submit del formulario

#### 9.2.2 Pantalla de Espera (Lobby del Jugador)

**Descripción:**
Pantalla que el jugador ve después de registrarse y antes de iniciar.

**Elementos:**
- **Mensaje principal:** "Esperando que el organizador inicie el juego..."
- **Animación:** Spinner/loader animado
- **Lista de jugadores conectados:**
  - Grid de avatares con nombres
  - Estado de conexión
  - Contador: "X jugadores conectados"
- **Información de la partida:**
  - Nombre de la partida (si existe)
  - Categorías seleccionadas (iconos)
  - Tiempo estimado por pregunta
- **Auto-refresh:** Actualización automática vía WebSocket

#### 9.2.3 Pantalla de Juego

**Descripción:**
Pantalla principal donde el jugador responde las preguntas.

**Layout:**

**1. Header**
```
┌─────────────────────────────────┐
│ 👩🏽 María Pérez  450 pts        │
│      5 de 10                    │
│  🟡 MEDIO                       │
└─────────────────────────────────┘
```

**2. Timer**
- Círculo o barra visual
- Cuenta regresiva (segundos)
- Cambio de color según tiempo:
  - > 50%: Verde
  - 20-50%: Amarillo
  - < 20%: Rojo + parpadeo

**3. Tarjeta de Pregunta**
```
┌───────────────────────────────┐
│                               │
│ ¿Cuál de los Diez Mandamientos│
│ nos recuerda el Sábado como   │
│ día de reposo?                │
│                               │
└───────────────────────────────┘
```

**4. Opciones de Respuesta**
- 2-4 opciones según tipo de pregunta
- Botones grandes y touch-friendly
- Selección por tap/click
- Estado hover con feedback visual

**5. Footer**
- Botón "SIGUIENTE PREGUNTA" (aparece después de responder)

**Comportamiento:**
- Selección de opción:
  - Immediate feedback (sin delay para evitar cheating)
  - Deshabilitar otras opciones
  - Mostrar resultado (✓✗)
  - Calcular puntos
  - Mostrar puntos ganados

**Feedback Visual:**

**Correcto:**
- Fondo verde suave
- Icono ✓ grande animado
- Texto: "¡CORRECTO!"
- Puntos: "+200 puntos"
- Bonus indicador: "+30 bonus tiempo", "+50 bonus racha"
- Botón "SIGUIENTE PREGUNTA"

**Incorrecto:**
- Fondo rojo suave
- Icono ✗ grande animado
- Texto: "INCORRECTO"
- Respuesta correcta resaltada
- Referencia bíblica: "Juan 3:16"
- Explicación breve
- Botón "SIGUIENTE PREGUNTA"

**Tiempo agotado:**
- Fondo gris/naranja
- Texto: "TIEMPO AGOTADO"
- Respuesta correcta mostrada
- 0 puntos
- Botón "SIGUIENTE PREGUNTA"

#### 9.2.4 Pantalla de Resultados

**Descripción:**
Pantalla que muestra los resultados individuales del jugador.

**Secciones:**

**1. Posición Final**
```
┌─────────────┐
│   🥉 3º     │
│             │
│   👩🏽 María │
│   Pérez     │
│             │
│  1,200 pts │
└─────────────┘
```

**2. Estadísticas Generales**
- Puntuación total
- Posición en el ranking
- % de respuestas correctas
- Racha máxima alcanzada
- Tiempo promedio por respuesta

**3. Desglose por Dificultad**
```
🟢 Fácil:    3/3  (100%)   300 pts
🟡 Medio:    3/4  (75%)    450 pts
🔴 Difícil:  2/3  (67%)    400 pts
```

**4. Logros Desbloqueados**
```
🔥 Racha de 5 correctas    +100 pts
�️ Respuesta rápida (<5s)   +20 pts
```

**5. Acciones**
- [🔄 JUGAR DE NUEVO] - Se une a nueva partida (si existe)
- [🚪 SALIR] - Vuelve a pantalla de inicio

---

## 10. Flujos de Usuario

### 10.1 Flujo del Organizador

```mermaid
flowchart TD
    Start[Inicio] --> CrearPartida[Crear Nueva Partida]
    CrearPartida --> Configurar[Configurar Parámetros]
    Configurar --> GenerarCodigo[Generar Código]
    GenerarCodigo --> Compartir[Compartir Código con Jugadores]
    Compartir --> EsperarJugadores{¿Jugadores suficientes?}
    EsperarJugadores -->|No| EsperarJugadores
    EsperarJugadores -->|Sí| Iniciar[Iniciar Partida]
    Iniciar --> Monitorear[Monitorear en Tiempo Real]
    Monitorear -->{¿Todos terminaron?}
    {¿Todos terminaron?} -->|No| Monitorear
    {¿Todos terminaron?} -->|Sí| VerResultados[Ver Resultados]
    VerResultados --> ExportarResultados[Exportar Resultados]
    ExportarResultados -->{¿Nueva Partida?}
    {¿Nueva Partida?} -->|Sí| CrearPartida
    {¿Nueva Partida?} -->|No| End[Fin]
```

### 10.2 Flujo del Jugador

```mermaid
flowchart TD
    Start[Inicio] --> AccederURL[Abrir URL del Juego]
    AccederURL --> IngresarDatos[Ingresar Nombre y Código]
    IngresarDatos --> SeleccionarAvatar[Seleccionar Avatar]
    SeleccionarAvatar --> Unirse[Unirse al Juego]
    Unirse --> LobbyEspera[Lobby de Espera]
    LobbyEspera --> JuegoIniciado{¿Juego Iniciado?}
    JuegoIniciado -->|No| LobbyEspera
    JuegoIniciado -->|Sí| RecibirPreguntas[Recibir Preguntas]
    RecibirPreguntas --> Responder[Responder Pregunta]
    Responder --> VerFeedback[Ver Feedback]
    VerFeedback -->{¿Más Preguntas?}
    {¿Más Preguntas?} -->|Sí| RecibirPreguntas
    {¿Más Preguntas?} -->|No| VerResultados[Ver Resultados]
    VerResultados --> JugarOtraVez{¿Jugar Otra Vez?}
    JugarOtraVez -->|Sí| AccederURL
    JugarOtraVez -->|No| End[Fin]
```

### 10.3 Flujo de Respuesta del Jugador

```mermaid
sequenceDiagram
    participant J as Jugador
    participant F as Frontend
    participant S as Socket Service
    participant D as Database
    
    J->>F: Selecciona opción
    F->>S: socket.emit('answer:submit', {...})
    S->>D: SELECT question
    D-->>S: question data
    S->>S: Calculate score
    S->>D: INSERT player_answer
    S->>D: UPDATE player
    S-->>F: socket.emit('answer:feedback', {...})
    S->>F: socket.emit('game:updated', {...})
    F-->>J: Mostrar feedback (✓✗)
    F->>J: Mostrar puntos y bonus
```

---

## 11. Sistema de Preguntas

### 11.1 Categorías de Preguntas

#### 11.1.1 Doctrinas Fundamentales (28 Creencias)

**Preguntas por nivel:**

🟢 **Fácil (Nivel Básico)**
1. ¿Qué día fue santificado como día de reposo según el cuarto mandamiento?
2. ¿Cuántos mandamientos tiene la ley de Dios?
3. ¿Quiénes forman la Trinidad según las creencias adventistas?
4. ¿Qué significa el bautismo por inmersión?
5. ¿Qué ceremonia recuerda la muerte de Jesús?
6. ¿Qué es el diezmo según la Biblia?
7. ¿Cuál es el don de profecía mencionado en la Biblia?
8. ¿Qué sucederá en la segunda venida de Jesús?
9. ¿Qué es el juicio investigador?
10. ¿Qué dice la Biblia sobre el origen del hombre?

🟡 **Medio (Nivel Intermedio)**
1. ¿Qué acontece en el santuario celestial desde 1844?
2. ¿Qué es el juicio investigador y cuándo comenzó?
3. ¿Cuál es el propósito del don de profecía y quién lo manifestó?
4. ¿Qué significa la Santa Cena según 1 Corintios 11?
5. ¿Cuál es la relación entre los tres ángeles de Apocalipsis 14 y el mensaje adventista?
6. ¿Qué es el milenio según Apocalipsis 20?
7. ¿Qué significa la santificación como proceso continuo?
8. ¿Cuál es el propósito del sábado según la enseñanza de Jesús?
9. ¿Qué relación existe entre el santuario terrenal y el celestial?
10. ¿Qué enseñan los adventistas sobre el estado de los muertos?

🔴 **Difícil (Nivel Avanzado)**
1. Explique la doctrina del santuario y sus dos fases principales
2. ¿Qué relación existe entre Daniel 8:14 y el año 1844?
3. Describa la doctrina de la Trinidad según la perspectiva adventista
4. ¿Qué son los tres mensajes de los ángeles de Apocalipsis 14:6-12?
5. Explique la relación entre el día de la expiación y el juicio investigador
6. ¿Qué significa la purificación del santuario celestial?
7. Describa la naturaleza de Cristo según las creencias adventistas
8. ¿Qué es la obra del Espíritu Santo en la santificación?
9. Explique la doctrina del pecado original y su solución
10. ¿Qué significa vivir según los principios del reino de Dios?

#### 11.1.2 Historia Bíblica

🟢 **Fácil**
1. ¿Quién construyó el arca para escapar del diluvio?
2. ¿Quién fue el primer rey de Israel?
3. ¿Quién mató al gigante Goliat?
4. ¿Quién fue engullido por un gran pez?
5. ¿Quién recibió las tablas de la ley en el Monte Sinaí?
6. ¿Quién traicionó a Jesús por 30 piezas de plata?
7. ¿Quién fue el primer hombre creado por Dios?
8. ¿Quién fue vendido como esclavo por sus hermanos?
9. ¿Quién derribó las paredes de Jericó?
10. ¿Quién resucitó a Lázaro de la muerte?

🟡 **Medio**
1. ¿Cuántos años duró el diluvio en total?
2. ¿Qué acontecimientos ocurrieron en el Monte Sinaí además de recibir la ley?
3. ¿Quiénes fueron los doce patriarcas hijos de Jacob?
4. ¿Qué milagros realizó Jesús durante su ministerio en Caná de Galilea?
5. ¿Quién fue Pablo antes de convertirse al cristianismo?
6. ¿Cuál fue el viaje de Pablo a Roma y cuál fue su propósito?
7. ¿Qué reino dividió Israel después de la muerte de Salomón?
8. ¿Quiénes fueron los profetas mayores en el Antiguo Testamento?
9. ¿Qué significan los 40 años de Israel en el desierto?
10. ¿Quién fue la primera mujer mentioned en la Biblia?

🔴 **Difícil**
1. ¿Cuál es el significado espiritual de los 70 años de cautividad en Babilonia?
2. Explique el ciclo de los jueces en Israel y su significado
3. ¿Qué relación existe entre el tabernáculo del desierto y el santuario celestial?
4. Describa el viaje de Pablo a Roma y su ministerio allí en detalle
5. ¿Qué son las 70 semanas de Daniel 9 y cómo se cumplieron?
6. Explique la relación entre el pacto abrahámico y la descendencia de Israel
7. ¿Qué significa el éxodo de Egipto en el plan de redención?
8. Describa el ministerio de Eliseo y su conexión con el de Elías
9. ¿Qué significan las visiones de Ezequiel sobre el templo?
10. Explique el contexto histórico de los reyes de Judá e Israel

#### 11.1.3 Profecías

🟢 **Fácil**
1. ¿Qué libro de la Biblia contiene muchas profecías sobre el fin de los tiempos?
2. ¿Quién escribió el libro de Daniel?
3. ¿Qué profeta fue llevado cautivo a Babilonia?
4. ¿Qué libro habla sobre el fin del mundo y la nueva tierra?
5. ¿Quién vio visiones de bestias y animales simbólicos?
6. ¿Qué profeta fue tragado por un gran pez por desobedecer a Dios?
7. ¿Qué profeta vio visiones de serafines y la gloria de Dios?
8. ¿Qué libro tiene siete cartas a siete iglesias?
9. ¿Quién es el autor del libro de Apocalipsis?
10. ¿Qué profeta predijo la destrucción de Jerusalén?

🟡 **Medio**
1. ¿Qué representan los cuatro reinos en la estatua de Daniel 2?
2. ¿Qué es la "abominación desoladora" mencionada por Jesús?
3. ¿Qué son las siete trompetas de Apocalipsis?
4. ¿Qué profecía predice la destrucción del templo de Jerusalén?
5. ¿Qué significa "el tiempo del fin" en el libro de Daniel?
6. ¿Qué representan los cuatro jinetes del Apocalipsis?
7. ¿Qué profecía habla de 2300 tardes y mañanas?
8. ¿Qué significa el sello de los 144,000 en Apocalipsis?
9. ¿Qué profecía describe a Babilonia como una mujer vestida de púrpura?
10. ¿Qué significa el día del Señor en las profecías?

🔴 **Difícil**
1. Interprete la profecía de las 70 semanas de Daniel 9:24-27 en detalle
2. Explique la profecía de los 1260 días en Daniel y Apocalipsis
3. ¿Qué representan los siete sellos de Apocalipsis 6 y su significado?
4. Describa la profecía de los dos testigos de Apocalipsis 11
5. ¿Cuál es la relación entre Daniel 7 y Apocalipsis 13?
6. Explique la profecía de las siete plagas de Apocalipsis 16
7. ¿Qué significa el misterio de Babilonia la grande en Apocalipsis 17-18?
8. Describa la visión de Daniel 7 sobre el juicio celestial
9. ¿Qué significa la profecía de los 70 años de Jeremías?
10. Explique la conexión entre Daniel 2, 7, 8, 9 y Apocalipsis

#### 11.1.4 Vida Cristiana

🟢 **Fácil**
1. ¿Qué es la oración según la enseñanza de Jesús?
2. ¿Qué significa el diezmo y para qué sirve?
3. ¿Qué es la temperancia en la vida cristiana?
4. ¿Por qué debemos cuidar nuestro cuerpo según la Biblia?
5. ¿Qué significa ser mayordomo de Dios?
6. ¿Qué es el evangelismo y por qué es importante?
7. ¿Qué dice la Biblia sobre la familia cristiana?
8. ¿Qué significa el perdón en la vida cristiana?
9. ¿Qué es el servicio en el contexto cristiano?
10. ¿Qué dice la Biblia sobre el amor al prójimo?

🟡 **Medio**
1. ¿Cómo podemos fortalecer nuestra vida devocional diaria?
2. ¿Qué principios bíblicos guían la mayordomía cristiana?
3. ¿Qué relación existe entre cuerpo, mente y espíritu en el cristianismo?
4. ¿Cómo podemos ser testigos efectivos del evangelio?
5. ¿Qué papel juega el Espíritu Santo en la vida cristiana?
6. ¿Qué significa el discipulado en la iglesia?
7. ¿Cómo aplicar los principios del Sermón del Monte hoy?
8. ¿Qué significa vivir bajo la gracia versus bajo la ley?
9. ¿Qué principios guían las relaciones interpersonales cristianas?
10. ¿Qué significa la santidad en la vida diaria?

🔴 **Difícil**
1. Explique la teología adventista sobre salud y temperancia
2. ¿Cómo aplicar los principios del Sermón del Monte en el siglo XXI?
3. ¿Qué significa vivir en el "tiempo de angustia de Jacob"?
4. Describa la preparación espiritual para el tiempo del fin
5. ¿Qué relación existe entre la santificación y la justificación?
6. ¿Qué significa el concepto de "cristo en vosotros, la esperanza de gloria"?
7. Explique la relación entre fe y obras según Santiago y Pablo
8. ¿Qué significa vivir bajo la dirección del Espíritu Santo?
9. ¿Qué principios guían la toma de decisiones éticas cristianas?
10. Describa el concepto de "muerte al yo" en la vida cristiana

### 11.2 Tipos de Preguntas - Ejemplos Completos

#### 11.2.1 Opción Múltiple

**Pregunta:**
```
¿Cuál es el cuarto mandamiento de la ley de Dios?

A) No tendrás dioses ajenos delante de mí
B) No tomarás el nombre de Jehová tu Dios en vano
C) Acuérdate del día de reposo para santificarlo
D) Honra a tu padre y a tu madre
```

**Datos en DB:**
```json
{
  "text": "¿Cuál es el cuarto mandamiento de la ley de Dios?",
  "type": "MULTIPLE_CHOICE",
  "difficulty": "EASY",
  "category": "Doctrinas Fundamentales",
  "options": [
    "No tendrás dioses ajenos delante de mí",
    "No tomarás el nombre de Jehová tu Dios en vano",
    "Acuérdate del día de reposo para santificarlo",
    "Honra a tu padre y a tu madre"
  ],
  "correctOption": 2,
  "explanation": "El cuarto mandamiento se encuentra en Éxodo 20:8-11 y establece el sábado como día de reposo.",
  "bibleReference": "Éxodo 20:8-11",
  "points": 100
}
```

#### 11.2.2 Verdadero / Falso

**Pregunta:**
```
El sábado fue santificado por Dios como el séptimo día de la semana, según el cuarto mandamiento.
```

**Datos en DB:**
```json
{
  "text": "El sábado fue santificado por Dios como el séptimo día de la semana, según el cuarto mandamiento.",
  "type": "TRUE_FALSE",
  "difficulty": "MEDIUM",
  "category": "Doctrinas Fundamentales",
  "options": [
    "Verdadero",
    "Falso"
  ],
  "correctOption": 0,
  "explanation": "El cuarto mandamiento establece el séptimo día como sábado de reposo.",
  "bibleReference": "Éxodo 20:8-11",
  "points": 150
}
```

#### 11.2.3 Completación con Opciones

**Pregunta:**
```
Juan 3:16 dice:
"Porque de tal manera ______ Dios al _______, que ha dado a su ________, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna."

A) miró, pueblo, amor
B) amó, mundo, Hijo unigénito
C) bendijo, hombre, Salvador
D) eligió, pueblo, Señor
```

**Datos en DB:**
```json
{
  "text": "Juan 3:16 dice: 'Porque de tal manera ______ Dios al _______, que ha dado a su ________, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.'",
  "type": "FILL_BLANK",
  "difficulty": "EASY",
  "category": "Historia Bíblica",
  "options": [
    "miró, pueblo, amor",
    "amó, mundo, Hijo unigénito",
    "bendijo, hombre, Salvador",
    "eligió, pueblo, Señor"
  ],
  "correctOption": 1,
  "explanation": "Juan 3:16 es considerado el versículo más conocido de la Biblia.",
  "bibleReference": "Juan 3:16",
  "points": 100
}
```

#### 11.2.4 Referencia Bíblica

**Pregunta:**
```
¿Qué versículo dice: "El principio de sabiduría es el temor de Jehová"?

A) Proverbios 1:7
B) Salmos 111:10
C) Job 28:28
D) Todas las anteriores
```

**Datos en DB:**
```json
{
  "text": "¿Qué versículo dice: 'El principio de sabiduría es el temor de Jehová'?",
  "type": "BIBLE_REFERENCE",
  "difficulty": "MEDIUM",
  "category": "Historia Bíblica",
  "options": [
    "Proverbios 1:7",
    "Salmos 111:10",
    "Job 28:28",
    "Todas las anteriores"
  ],
  "correctOption": 3,
  "explanation": "Este versículo aparece en Proverbios 1:7, Salmos 111:10 y Job 28:28.",
  "bibleReference": "Proverbios 1:7; Salmos 111:10; Job 28:28",
  "points": 150
}
```

#### 11.2.5 Secuencia

**Pregunta:**
```
¿Cuál fue el primer evento del diluvio según el relato de Génesis?

A) Noé entró en el arca con su familia y los animales
B) Las aguas del diluvio cubrieron la tierra
C) Llovió por 40 días y 40 noches
D) Dios le dijo a Noé que construyera el arca
```

**Datos en DB:**
```json
{
  "text": "¿Cuál fue el primer evento del diluvio según el relato de Génesis?",
  "type": "SEQUENCE",
  "difficulty": "MEDIUM",
  "category": "Historia Bíblica",
  "options": [
    "Noé entró en el arca con su familia y los animales",
    "Las aguas del diluvio cubrieron la tierra",
    "Llovió por 40 días y 40 noches",
    "Dios le dijo a Noé que construyera el arca"
  ],
  "correctOption": 3,
  "explanation": "Génesis 6:13-22 describe a Dios instruyendo a Noé para construir el arca antes del diluvio.",
  "bibleReference": "Génesis 6:13-22",
  "points": 150
}
```

### 11.3 Algoritmo de Selección de Preguntas

#### 11.3.1 Distribución por Dificultad

**Algoritmo:**
```typescript
function calculateQuestionDistribution(
  totalQuestions: number,
  easyPercent: number,
  mediumPercent: number,
  hardPercent: number
) {
  // Validar que los porcentajes sumen 100
  const totalPercent = easyPercent + mediumPercent + hardPercent;
  if (totalPercent !== 100) {
    throw new Error('Los porcentajes deben sumar 100%');
  }

  // Calcular cantidad por nivel
  const easyCount = Math.round(totalQuestions * (easyPercent / 100));
  const mediumCount = Math.round(totalQuestions * (mediumPercent / 100));
  
  // El hard es el resto para asegurar el total exacto
  const hardCount = totalQuestions - easyCount - mediumCount;

  return {
    easy: easyCount,
    medium: mediumCount,
    hard: hardCount
  };
}

// Ejemplo: 20 preguntas con 25% Fácil, 50% Medio, 25% Difícil
// Resultado: { easy: 5, medium: 10, hard: 5 }
```

#### 11.3.2 Selección de Preguntas

**Algoritmo:**
```typescript
async function selectQuestionsForGame(
  categories: string[],
  distribution: { easy: number; medium: number; hard: number }
): Promise<Question[]> {
  const questions: Question[] = [];

  // Seleccionar preguntas fáciles
  const easyQuestions = await prisma.question.findMany({
    where: {
      category: { in: categories },
      difficulty: 'EASY',
      isActive: true
    },
    orderBy: { createdAt: 'desc' }
  });

  questions.push(
    ...shuffle(easyQuestions).slice(0, distribution.easy)
  );

  // Seleccionar preguntas medias
  const mediumQuestions = await prisma.question.findMany({
    where: {
      category: { in: categories },
      difficulty: 'MEDIUM',
      isActive: true
    },
    orderBy: { createdAt: 'desc' }
  });

  questions.push(
    ...shuffle(mediumQuestions).slice(0, distribution.medium)
  );

  // Seleccionar preguntas difíciles
  const hardQuestions = await prisma.question.findMany({
    where: {
      category: { in: categories },
      difficulty: 'HARD',
      isActive: true
    },
    orderBy: { createdAt: 'desc' }
  });

  questions.push(
    ...shuffle(hardQuestions).slice(0, distribution.hard)
  );

  // Shuffle final para mezclar el orden
  return shuffle(questions);
}

function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
```

### 11.4 Seed Inicial de Preguntas

**Script de seed debe incluir:**
- Mínimo 50 preguntas por categoría (200 total)
- Distribución balanceada por dificultad
- Todos los tipos de preguntas
- Explicaciones claras y referencias bíblicas

---

## 12. Sistema de Puntuación

### 12.1 Puntos Base por Nivel

| Nivel | Puntos Base |
|-------|-------------|
| 🟢 Fácil | 100 puntos |
| 🟡 Medio | 150 puntos |
| 🔴 Difícil | 200 puntos |

### 12.2 Bonus por Tiempo

**Fórmula:**
```
TiempoBonus = TiempoMaximo - TiempoTomado
TiempoBonusMax = 30% de puntos base

Ejemplo (Pregunta Difícil de 20 segundos):
- Respondida en 5s: 200 base + 50 bonus = 250 pts
- Respondida en 10s: 200 base + 40 bonus = 240 pts
- Respondida en 15s: 200 base + 20 bonus = 220 pts
- Respondida en 20s: 200 base + 0 bonus = 200 pts
```

**Cálculo:**
```typescript
function calculateTimeBonus(
  basePoints: number,
  timeTaken: number,
  timeMax: number
): number {
  const maxBonus = Math.round(basePoints * 0.3);
  const timeRatio = (timeMax - timeTaken) / timeMax;
  return Math.round(maxBonus * Math.max(0, timeRatio));
}
```

### 12.3 Bonus por Rachas (Streaks)

| Racha | Bonus |
|-------|-------|
| 2 correctas consecutivas | 0 puntos |
| 3 correctas consecutivas | 50 puntos |
| 5 correctas consecutivas | 100 puntos |
| 7 correctas consecutivas | 150 puntos |
| 10 correctas consecutivas | 200 puntos |

**Lógica:**
- El bonus solo se otorga cuando se alcanza el hito
- Una respuesta incorrecta reinicia la racha
- La racha se mantiene al cambiar de pregunta
- No hay límite en el tiempo entre respuestas de la misma racha

### 12.4 Logros con Puntos Extra

| Logro | Descripción | Puntos |
|-------|-------------|--------|
| 🎯 Primera respuesta correcta | Primera respuesta del juego | 10 puntos |
| 🔥 Racha de 3 | 3 correctas consecutivas | 50 puntos |
| 🔥🔥 Racha de 5 | 5 correctas consecutivas | 100 puntos |
| 🔥🔥🔥 Racha de 7 | 7 correctas consecutivas | 150 puntos |
| ⚡ Respuesta rápida | Respuesta en < 5 segundos | 20 puntos |
| ⚡⚡⚡ Velocista | 3 respuestas en < 5s cada una | 50 puntos |
| 💎 3 difíciles seguidas | 3 difíciles correctas consecutivas | 200 puntos |
| 🌟 Perfect score | Todas las respuestas correctas | 300 puntos |
| 📚 Maestro de Fáciles | 100% en preguntas fáciles | 50 puntos |
| 🧠 Maestro de Medios | 100% en preguntas medias | 100 puntos |
| 🏆 Maestro de Difíciles | 100% en preguntas difíciles | 150 puntos |
| 📖 Erudito bíblico | 95% o más de respuestas correctas | 200 puntos |
| ⏱️ Contrarreloj | Tiempo promedio < 10s por respuesta | 50 puntos |

### 12.5 Cálculo Total de Puntos

**Fórmula:**
```
PuntosTotales = PuntosBase + TiempoBonus + RachasBonus + LogrosBonus

Ejemplo:
Pregunta: Difícil (200 base)
Tiempo: 8s de 20s (bonus de 30)
Racha: 4 correctas (ya recibió bonus de 3)
Puntos = 200 + 30 + 0 = 230 puntos
```

**Implementación:**
```typescript
function calculateTotalScore(answer: {
  question: Question;
  timeTaken: number;
  timeMax: number;
  currentStreak: number;
}): {
  basePoints: number;
  timeBonus: number;
  streakBonus: number;
  achievementBonus: number;
  totalPoints: number;
  achievementsUnlocked: Achievement[];
} {
  const basePoints = answer.question.points;
  const timeBonus = calculateTimeBonus(basePoints, answer.timeTaken, answer.timeMax);
  
  // Bonus de racha (solo al alcanzar hitos)
  let streakBonus = 0;
  const achievementsUnlocked: Achievement[] = [];
  
  if (answer.currentStreak === 3) {
    streakBonus = 50;
    achievementsUnlocked.push({
      type: 'STREAK_3',
      name: 'Racha de 3',
      description: '3 respuestas correctas consecutivas',
      points: 50
    });
  } else if (answer.currentStreak === 5) {
    streakBonus = 100;
    achievementsUnlocked.push({
      type: 'STREAK_5',
      name: 'Racha de 5',
      description: '5 respuestas correctas consecutivas',
      points: 100
    });
  }
  
  // Logros especiales
  let achievementBonus = 0;
  
  if (answer.timeTaken < 5) {
    achievementBonus += 20;
    achievementsUnlocked.push({
      type: 'FAST_ANSWER',
      name: 'Respuesta Relámpago',
      description: 'Respondió en menos de 5 segundos',
      points: 20
    });
  }
  
  const totalPoints = basePoints + timeBonus + streakBonus + achievementBonus;
  
  return {
    basePoints,
    timeBonus,
    streakBonus,
    achievementBonus,
    totalPoints,
    achievementsUnlocked
  };
}
```

---

## 13. Diseño Visual y UX

### 13.1 Principios de Diseño

#### 13.1.1 Mobile-First

**Filosofía:**
- Diseñar primero para smartphones (vista del jugador)
- Luego mejorar para tablet/desktop (vista del organizador)
- Touch targets mínimos de 44px
- Contenido legible sin zoom

#### 13.1.2 Modern Gaming Aesthetic

**Características:**
- Gradientes vibrantes pero no abrumadores
- Sombras suaves con blur
- Animaciones fluidas (60fps)
- Micro-interacciones en cada acción
- Feedback visual inmediato
- Uso de neón sutil para destacar elementos importantes

#### 13.1.3 Accessibility (a11y)

**Requisitos:**
- Alto contraste de colores (WCAG AA mínimo)
- Texto escalable sin romper layout
- Navegación por teclado
- Screen reader friendly (aria-labels)
- Semantic HTML (main, header, nav, section)

### 13.2 Paleta de Colores

#### 13.2.1 Colores Primarios

| Color | Hex | Tailwind | Uso |
|-------|-----|----------|-----|
| **Primary** | `#6366f1` | `bg-indigo-500` | Botones principales, highlights |
| **Secondary** | `#8b5cf6` | `bg-violet-500` | Acentos, gradients |
| **Accent** | `#06b6d4` | `bg-cyan-500` | Info, secondary actions |

#### 13.2.2 Colores de Dificultad

| Nivel | Hex | Tailwind | Uso |
|-------|-----|----------|-----|
| 🟢 **Fácil** | `#10b981` | `bg-emerald-500` | Badges, bordes |
| 🟡 **Medio** | `#f59e0b` | `bg-amber-500` | Badges, bordes |
| 🔴 **Difícil** | `#ef4444` | `bg-red-500` | Badges, bordes |

#### 13.2.3 Colores de Estado

| Estado | Hex | Tailwind | Uso |
|--------|-----|----------|-----|
| **Correcto** | `#22c55e` | `bg-green-500` | Feedback positivo |
| **Incorrecto** | `#ef4444` | `bg-red-500` | Feedback negativo |
| **Warning** | `#f59e0b` | `bg-amber-500` | Advertencias |
| **Info** | `#3b82f6` | `bg-blue-500` | Información |
| **Neutral** | `#6b7280` | `bg-gray-500` | Texto secundario |

#### 13.2.4 Colores de Background

| Theme | Background | Surface | Card |
|-------|------------|---------|------|
| **Light** | `#ffffff` | `#f8fafc` | `rgba(255, 255, 255, 0.8)` |
| **Dark** | `#0f172a` | `#1e293b` | `rgba(30, 41, 59, 0.8)` |

#### 13.2.5 Colores Neón (Effects)

| Color | Hex | Tailwind | Uso |
|-------|-----|----------|-----|
| **Cyan Neon** | `#22d3ee` | `text-cyan-400` | Glows, highlights |
| **Magenta Neon** | `#e879f9` | `text-fuchsia-400` | Special effects |
| **Yellow Neon** | `#facc15` | `text-yellow-400` | Streaks, achievements |

### 13.3 Tipografía

#### 13.3.1 Fuente Principal

- **Font Family**: System UI / Inter (default de Tailwind)
- **Weights**:
  - Light (300): Textos secundarios
  - Regular (400): Body text
  - Medium (500): UI elements
  - Semibold (600): Títulos, preguntas
  - Bold (700): Acciones importantes

#### 13.3.2 Escalas de Tamaño

| Elemento | Font Size | Line Height | Weight |
|----------|-----------|-------------|--------|
| **H1 - Título Principal** | 2rem (32px) | 2.5rem (40px) | 700 |
| **H2 - Título Sección** | 1.5rem (24px) | 2rem (32px) | 600 |
| **H3 - Título Card** | 1.25rem (20px) | 1.75rem (28px) | 600 |
| **Body - Texto** | 1rem (16px) | 1.5rem (24px) | 400 |
| **Small - Metadatos** | 0.875rem (14px) | 1.25rem (20px) | 400 |
| **XSmall - Labels** | 0.75rem (12px) | 1rem (16px) | 500 |

#### 13.3.3 Responsive Typography

| Breakpoint | H1 | H2 | Body |
|------------|----|----|----|
| **Mobile (<640px)** | 1.5rem | 1.25rem | 0.875rem |
| **Tablet (640-1024px)** | 1.75rem | 1.375rem | 1rem |
| **Desktop (>1024px)** | 2rem | 1.5rem | 1rem |

### 13.4 Spacing

#### 13.4.1 Spacing System

Tailwind spacing scale:
- **4 (0.25rem)**: Spacing muy pequeño, entre elementos relacionados
- **8 (0.5rem)**: Spacing pequeño, labels e inputs
- **12 (0.75rem)**: Spacing medio-small
- **16 (1rem)**: Spacing estándar, entre elementos de un card
- **24 (1.5rem)**: Spacing medio, entre secciones
- **32 (2rem)**: Spacing grande, entre cards
- **48 (3rem)**: Spacing muy grande, entre secciones principales

#### 13.4.2 Card Padding

- **Mobile**: `p-4` (16px)
- **Tablet**: `p-5` (20px)
- **Desktop**: `p-6` (24px)

#### 13.4.3 Gap en Grids

- **Mobile**: `gap-3` (12px)
- **Tablet**: `gap-4` (16px)
- **Desktop**: `gap-6` (24px)

### 13.5 Componentes UI

#### 13.5.1 Buttons

**Primary Button:**
```css
bg-gradient-to-r from-indigo-500 to-violet-500
text-white font-semibold
px-6 py-3 rounded-xl
hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/25
active:scale-95
transition-all duration-200
```

**Secondary Button:**
```css
bg-slate-800/50 text-slate-100
px-6 py-3 rounded-xl border border-slate-700
hover:bg-slate-700/50
active:scale-95
transition-all duration-200
```

**Success Button:**
```css
bg-emerald-500 text-white
hover:bg-emerald-600 hover:shadow-emerald-500/25
```

**Danger Button:**
```css
bg-red-500 text-white
hover:bg-red-600 hover:shadow-red-500/25
```

#### 13.5.2 Cards

**Card Standard:**
```css
bg-white/80 backdrop-blur-lg
rounded-2xl p-6
shadow-lg shadow-slate-900/5
border border-slate-200/50
hover:shadow-xl hover:shadow-slate-900/10
transition-all duration-300
```

**Card Dark Mode:**
```css
bg-slate-900/80 backdrop-blur-lg
rounded-2xl p-6
shadow-lg
border border-slate-700/50
```

**Card Hover Effect:**
```css
hover:-translate-y-1
hover:shadow-2xl
```

#### 13.5.3 Inputs

**Standard Input:**
```css
bg-white/50 border border-slate-300
rounded-xl px-4 py-3
text-slate-900 placeholder-slate-400
focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
transition-all duration-200
```

**Input Dark Mode:**
```css
bg-slate-800/50 border border-slate-600
rounded-xl px-4 py-3
text-slate-100 placeholder-slate-400
focus:ring-indigo-500
```

#### 13.5.4 Badges

**Difficulty Badges:**
```css
// Fácil
bg-emerald-100 text-emerald-700
px-2.5 py-0.5 rounded-full text-xs font-medium

// Medio
bg-amber-100 text-amber-700
px-2.5 py-0.5 rounded-full text-xs font-medium

// Difícil
bg-red-100 text-red-700
px-2.5 py-0.5 rounded-full text-xs font-medium
```

**Status Badges:**
```css
// Conectado
bg-emerald-500/10 text-emerald-600
border border-emerald-500/20

// Desconectado
bg-slate-500/10 text-slate-600
border border-slate-500/20
```

#### 13.5.5 Avatars

**Avatar Size Variants:**
```css
// Small (listas)
w-10 h-10 rounded-xl

// Medium (cards)
w-12 h-12 rounded-xl

// Large (ranking)
w-16 h-16 rounded-2xl

// XL (ganador)
w-24 h-24 rounded-full
```

**Avatar with Glow Effect (Líder):**
```css
avatar relative
ring-4 ring-emerald-400/20
ring-offset-2 ring-offset-background
```

**Avatar with Gold Ring (1er lugar):**
```css
avatar relative
ring-4 ring-yellow-400
ring-offset-2 ring-offset-background
```

### 13.6 Animaciones

#### 13.6.1 Page Transitions

```typescript
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  transition={{ duration: 0.3 }}
>
  {/* Content */}
</motion.div>
```

#### 13.6.2 Fade In/Out

```typescript
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  transition={{ duration: 0.2 }}
>
  {/* Content */}
</motion.div>
```

#### 13.6.3 Scale on Hover

```typescript
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  transition={{ duration: 0.2 }}
>
  {/* Content */}
</motion.button>
```

#### 13.6.4 Stagger Children (List Animation)

```typescript
<motion.div
  variants={{
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }}
  initial="hidden"
  animate="show"
>
  {items.map((item, i) => (
    <motion.div
      key={i}
      variants={{
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
      }}
    >
      {item}
    </motion.div>
  ))}
</motion.div>
```

#### 13.6.5 Confetti (Celebration)

Usar `canvas-confetti` library:
```typescript
import confetti from 'canvas-confetti';

const triggerConfetti = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
};
```

#### 13.6.6 Shake Animation (Error)

```typescript
<motion.div
  animate={{ x: [0, -10, 10, -10, 10, 0] }}
  transition={{ duration: 0.5 }}
>
  {/* Error message */}
</motion.div>
```

### 13.7 Layouts

#### 13.7.1 Dashboard Layout (Organizador)

**Desktop (>1024px):**
```
┌─────────────────────────────────────────────────────────────────┐
│  Header (Logo + Game Info + Status)                            │
├───────────────────┬───────────────────────────────────────────┤
│                   │                                            │
│  Sidebar          │   Main Content Area                        │
│  - Config         │   ┌───────────────────────────────────────┐ │
│  - Questions      │   │   Game Monitor Dashboard             │ │ │
│  - Stats          │   │   - Leaderboard                      │ │ │
│  - Players        │   │   - Player Cards                     │ │ │
│                   │   │   - Global Timer                     │ │ │
│  (Fixed 250px)    │   │   - Controls                         │ │ │
│                   │   └───────────────────────────────────────┘ │
│                   │                                            │
├───────────────────┴───────────────────────────────────────────┤
│  Footer (Version + Links)                                      │
└─────────────────────────────────────────────────────────────────┘
```

**Mobile (<640px):**
```
┌─────────────────────────────────┐
│  Header (Hamburger Menu)       │
├─────────────────────────────────┤
│                                 │
│  Main Content Area              │
│  - Stacked Cards                │
│  - Full-width                   │
│                                 │
├─────────────────────────────────┤
│  Sticky Footer                  │
│  - Primary Action               │
└─────────────────────────────────┘
```

#### 13.7.2 Player Game View (Mobile)

```
┌─────────────────────────────────┐
│  Header (Avatar + Score + Q/N)  │
├─────────────────────────────────┤
│                                 │
│  Timer (Circular Progress)      │
│                                 │
│  Question Card                  │
│  ┌─────────────────────────────┐ │
│  │  Texto de pregunta         │ │
│  └─────────────────────────────┘ │
│                                 │
│  Answer Options                 │
│  ┌─────────────────────────────┐ │
│  │  Option A  ○               │ │
│  ├─────────────────────────────┤ │
│  │  Option B  ○               │ │
│  ├─────────────────────────────┤ │
│  │  Option C  ○               │ │
│  ├─────────────────────────────┤ │
│  │  Option D  ○               │ │
│  └─────────────────────────────┘ │
│                                 │
│  Next Button (Fixed bottom)     │
└─────────────────────────────────┘
```

### 13.8 Responsive Breakpoints

| Breakpoint | Size | Devices | Description |
|------------|------|---------|-------------|
| **xs** | < 480px | Small phones | Extra small |
| **sm** | 480px - 640px | Phones | Small |
| **md** | 640px - 768px | Tablets landscape | Medium |
| **lg** | 768px - 1024px | Laptops | Large |
| **xl** | 1024px - 1280px | Desktops | Extra large |
| **2xl** | > 1280px | Wide screens | Extra extra large |

### 13.9 Dark Mode

**Implementación con next-themes:**
- Toggle en header
- Persistencia en localStorage
- System preference detection
- Smooth transition on toggle

**Color Adjustments:**
- Backgrounds: More saturated in dark mode
- Text: White/off-white instead of black
- Borders: Lighter in dark mode
- Shadows: More prominent

---

## 14. Requisitos Técnicos

### 14.1 Requisitos de Hardware (Desarrollo)

| Componente | Mínimo | Recomendado |
|------------|--------|-------------|
| **CPU** | 2 cores | 4+ cores |
| **RAM** | 4GB | 8GB+ |
| **Storage** | 10GB SSD | 20GB+ SSD |
| **Network** | Broadband | Broadband |

### 14.2 Requisitos de Software (Desarrollo)

| Componente | Versión Mínima | Recomendado |
|------------|----------------|-------------|
| **OS** | Ubuntu 20.04+, macOS 12+, Windows 10+ | Latest stable |
| **Docker** | 20.10+ | Latest |
| **Docker Compose** | 2.0+ | Latest |
| **Node.js** | 20.x | Latest 20.x |
| **Bun** | 1.x | Latest 1.x |
| **Git** | 2.30+ | Latest |
| **Browser** | Chrome 90+, Firefox 88+, Safari 14+ | Latest |

### 14.3 Requisitos de Hardware (Producción)

| Componente | Mínimo | Recomendado |
|------------|--------|-------------|
| **CPU** | 2 cores | 4+ cores |
| **RAM** | 2GB | 4GB+ |
| **Storage** | 20GB SSD | 50GB+ SSD |
| **Network** | 100 Mbps | 1 Gbps |
| **Bandwidth** | 1 TB/mes | 5 TB/mes+ |

### 14.4 Requisitos de Software (Producción)

| Componente | Versión | Notes |
|------------|---------|-------|
| **OS** | Ubuntu 22.04 LTS | Debian 12+ compatible |
| **Docker** | 24.x | Latest stable |
| **Docker Compose** | 2.20+ | Latest stable |
| **SSL Certificate** | Let's Encrypt | Auto-renewal via Caddy |

### 14.5 Requisitos de Browser (Cliente)

| Browser | Versión Mínima | Recomendado |
|---------|----------------|-------------|
| **Chrome** | 90+ | Latest |
| **Firefox** | 88+ | Latest |
| **Safari** | 14+ (iOS 14+) | Latest |
| **Edge** | 90+ | Latest |

### 14.6 Requisitos de Dispositivos Móviles

| Plataforma | Versión Mínima | Recomendado |
|------------|----------------|-------------|
| **iOS** | iOS 14+ | iOS 16+ |
| **Android** | Android 10+ | Android 13+ |
| **Screen Size** | 320px width | 375px+ width |
| **Browser** | Safari 14+, Chrome 90+ | Latest |

### 14.7 Requisitos de Red

**Latency:**
- WebSocket: < 100ms ideal, < 200ms aceptable
- API requests: < 500ms ideal

**Bandwidth:**
- Mobile: 3G minimum (1 Mbps down)
- WiFi: 5 Mbps+ ideal

**Concurrent Connections:**
- Max 50 jugadores por partida (MVP)
- WebSocket connections: 1 por jugador
- HTTP requests: As needed

---

## 15. Requisitos Funcionales

### 15.1 RF-001: Creación de Partida

**Descripción:** El sistema debe permitir al organizador crear una nueva partida con configuración personalizada.

**Criterios de Aceptación:**
- [ ] Formulario con todos los campos de configuración
- [ ] Validación de datos ingresados
- [ ] Generación de código único de 6 caracteres
- [ ] Guardado en base de datos
- [ ] Notificación de éxito

**Campos Requeridos:**
- Número de preguntas (5-30)
- Distribución de dificultad (3 porcentajes que sumen 100)
- Selección de categorías (mínimo 1)
- Tiempo por dificultad (Fácil: 15-60s, Medio: 10-45s, Difícil: 5-30s)

### 15.2 RF-002: Registro de Jugadores

**Descripción:** Los jugadores pueden registrarse en una partida usando código.

**Criterios de Aceptación:**
- [ ] Formulario de registro (nombre + código)
- [ ] Selector de avatares
- [ ] Validación de código de partida
- [ ] Validación de nombre único
- [ ] Conexión a WebSocket
- [ ] Notificación al organizador

**Validaciones:**
- Código válido (existe y status = WAITING)
- Nombre no vacío y max 50 caracteres
- Nombre único en la partida
- Máximo de jugadores no excedido

### 15.3 RF-003: Lobby de Espera

**Descripción:** Muestra jugadores conectados en tiempo real.

**Criterios de Aceptación:**
- [ ] Lista de jugadores con avatares
- [ ] Actualización en tiempo real via WebSocket
- [ ] Contador de jugadores conectados
- [ ] Indicador de estado de conexión
- [ ] Mensaje de "esperando inicio..."

### 15.4 RF-004: Inicio de Partida

**Descripción:** El organizador puede iniciar la partida cuando esté listo.

**Criterios de Aceptación:**
- [ ] Botón "INICIAR PARTIDA" habilitado con ≥2 jugadores
- [ ] Confirmación antes de iniciar (modal)
- [ ] Transición de status: WAITING → IN_PROGRESS
- [ ] Notificación a todos los jugadores via WebSocket
- [ ] Asignación de preguntas a cada jugador

### 15.5 RF-005: Sistema de Preguntas

**Descripción:** Los jugadores reciben y responden preguntas.

**Criterios de Aceptación:**
- [ ] Soporte para 5 tipos de preguntas
- [ ] Visualización de timer con countdown
- [ ] Selección de respuesta via tap/click
- [ ] Validación inmediata de respuesta
- [ ] Feedback visual (correcto/incorrecto)
- [ ] Navegación a siguiente pregunta

**Tipos Soportados:**
- Opción múltiple (4 opciones)
- Verdadero/Falso (2 opciones)
- Completación (3-4 opciones)
- Referencia bíblica (4 opciones)
- Secuencia (4 opciones)

### 15.6 RF-006: Sistema de Puntuación

**Descripción:** Cálculo automático de puntos y bonus.

**Criterios de Aceptación:**
- [ ] Puntos base por dificultad (100/150/200)
- [ ] Bonus por tiempo (hasta 30% de base)
- [ ] Bonus por rachas (3, 5, 7, 10)
- [ ] Logros con puntos extra
- [ ] Actualización en tiempo real
- [ ] Ranking dinámico

### 15.7 RF-007: Monitoreo en Tiempo Real

**Descripción:** El organizador ve el estado del juego en vivo.

**Criterios de Aceptación:**
- [ ] Dashboard con tarjetas de jugadores
- [ ] Progreso individual (pregunta X/Y)
- [ ] Puntuación actual
- [ ] Historial de respuestas (✓✗)
- [ ] Racha actual
- [ ] Actualización automática via WebSocket

### 15.8 RF-008: Gestión de Preguntas

**Descripción:** Panel CRUD para el banco de preguntas.

**Criterios de Aceptación:**
- [ ] Listado de preguntas con filtros
- [ ] Crear nueva pregunta
- [ ] Editar pregunta existente
- [ ] Eliminar pregunta (soft delete)
- [ ] Importar preguntas (JSON/CSV)
- [ ] Exportar preguntas (JSON/CSV)

### 15.9 RF-009: Finalización de Partida

**Descripción:** Muestra resultados finales de la partida.

**Criterios de Aceptación:**
- [ ] Podio con top 3 (medallas animadas)
- [ ] Tabla completa de rankings
- [ ] Estadísticas por jugador
- [ ] Desglose por dificultad
- [ ] Logros desbloqueados
- [ ] Exportar resultados (CSV/PDF)

### 15.10 RF-010: Comunicación en Tiempo Real

**Descripción:** WebSockets para sincronización de estado.

**Criterios de Aceptación:**
- [ ] Jugador se une al juego
- [ ] Jugador sale del juego
- [ ] Estado del juego actualizado
- [ ] Respuesta recibida
- [ ] Juego iniciado
- [ ] Juego finalizado

### 15.11 RF-011: Validación de Reglas del Juego

**Descripción:** El sistema enforcea las reglas del juego.

**Criterios de Aceptación:**
- [ ] Tiempo máximo por pregunta (enforced)
- [ ] Solo una respuesta por pregunta
- [ ] No cambiar respuesta después de seleccionar
- [ ] Partida no iniciable sin jugadores mínimos
- [ ] Distribución de dificultad respetada

### 15.12 RF-012: Contenerización

**Descripción:** Todo debe levantarse con Docker Compose.

**Criterios de Aceptación:**
- [ ] Dockerfile para frontend
- [ ] Dockerfile para socket service
- [ ] PostgreSQL como contenedor
- [ ] docker-compose.yml con todos los servicios
- [ ] Volumen persistente para DB
- [ ] Red de Docker para comunicación
- [ ] Comando `docker compose up -d` levanta todo

---

## 16. Requisitos No Funcionales

### 16.1 RNF-001: Performance

**Descripción:** El sistema debe responder rápido y ser fluido.

**Criterios:**
- [ ] WebSocket latency < 100ms (ideal), < 200ms (aceptable)
- [ ] API response time < 500ms
- [ ] Page load time < 2s (3G connection)
- [ ] 60fps animations (Framer Motion)
- [ ] No jank en scroll y transiciones

### 16.2 RNF-002: Escalabilidad

**Descripción:** El sistema debe soportar crecimiento.

**Criterios:**
- [ ] Soportar 50 jugadores concurrentes por partida (MVP)
- [ ] Arquitectura modular para agregar microservicios
- [ ] Database connection pooling
- [ ] Efficient WebSocket handling

### 16.3 RNF-003: Disponibilidad

**Descripción:** El sistema debe estar disponible cuando se necesite.

**Criterios:**
- [ ] 99% uptime en producción (MVP)
- [ ] Auto-restart en caso de crash
- [ ] Health checks en Docker containers
- [ ] Graceful shutdown

### 16.4 RNF-004: Seguridad

**Descripción:** El sistema debe ser seguro.

**Criterios:**
- [ ] HTTPS en producción (SSL via Caddy)
- [ ] Input validation en todas las entradas
- [ ] SQL injection prevention (via Prisma)
- [ ] XSS prevention (via React)
- [ ] CORS configurado correctamente
- [ ] Rate limiting en endpoints públicos
- [ ] Environment variables para datos sensibles

### 16.5 RNF-005: Mantenibilidad

**Descripción:** El código debe ser fácil de mantener.

**Criterios:**
- [ ] TypeScript en todo el código
- [ ] ESLint configurado y ejecutado
- [ ] Prettier para formato consistente
- [ ] Code comments en funciones complejas
- [ ] Modular architecture
- [ ] DRY (Don't Repeat Yourself)

### 16.6 RNF-007: Usabilidad

**Descripción:** El sistema debe ser fácil de usar.

**Criterios:**
- [ ] Interface intuitiva sin tutorial
- [ ] Touch targets ≥ 44px
- [ ] Texto legible sin zoom
- [ ] Feedback visual para todas las acciones
- [ ] Error messages claros y accionables
- [ ] Loading states en async operations

### 16.8 RNF-008: Accessibility

**Descripción:** El sistema debe ser accesible.

**Criterios:**
- [ ] WCAG AA compliance (mínimo)
- [ ] High contrast ratios (4.5:1 para texto normal)
- [ ] Semantic HTML elements
- [ ] ARIA labels donde necesario
- [ ] Keyboard navigation
- [ ] Screen reader friendly

### 16.9 RNF-009: Responsiveness

**Descripción:** El sistema debe funcionar en todos los dispositivos.

**Criterios:**
- [ ] Mobile-first design
- [ ] Breakpoints: xs, sm, md, lg, xl, 2xl
- [ ] Portrait y landscape orientations
- [ ] Safe area insets en iOS
- [ ] Touch-friendly UI en móvil

### 16.10 RNF-010: Internacionalización (Future)

**Descripción:** Preparado para múltiples idiomas (post-MVP).

**Criterios:**
- [ ] Text strings separados del código
- [ ] Soporte para RTL (Right-to-Left)
- [ ] Unicode support
- [ ] Date/time formatting locale-aware

---

## 17. Seguridad

### 17.1 Authentication & Authorization

**MVP:**
- No se requiere authentication compleja
- Jugadores se identifican por nombre (pseudo-anon)
- Código de partida como "token" de acceso

**Future:**
- NextAuth.js integration
- User accounts
- Role-based access control (RBAC)

### 17.2 Data Protection

**Medidas:**
- Input validation en todos los endpoints
- Prepared statements (via Prisma)
- Sanitización de datos de entrada
- No exponer datos sensibles en logs

### 17.3 Network Security

**Medidas:**
- HTTPS obligatorio en producción (Caddy SSL)
- CORS configurado correctamente
- WebSocket secure (WSS) en producción
- Rate limiting en endpoints públicos

### 17.4 Application Security

**Medidas:**
- Environment variables para secrets
- No hardcoding de contraseñas/tokens
- Dependencies actualizadas regularmente
- Security audits en dependencias

### 17.5 Docker Security

**Medidas:**
- Use official/base images
- Minimal containers (alpine)
- Non-root user en contenedores
- Read-only filesystem donde sea posible
- Resource limits en containers

---

## 18. Performance

### 18.1 Frontend Performance

**Optimizaciones:**
- Code splitting (Next.js automatic)
- Image optimization (Next.js Image component)
- Lazy loading de componentes pesados
- Debouncing/throttling en event handlers
- Memoization (React.useMemo, React.useCallback)
- TanStack Query caching para server state

### 18.2 Backend Performance

**Optimizaciones:**
- Database indexes en campos frecuentes
- Connection pooling (Prisma default)
- Efficient queries con SELECT específicos
- Caching de preguntas frecuentes
- Async operations donde sea posible

### 18.3 WebSocket Performance

**Optimizaciones:**
- Binary mode para mensajes grandes
- Batch updates cuando sea posible
- Minimizar payload de mensajes
- Connection limits y timeouts

### 18.4 Database Performance

**Optimizaciones:**
- Indexes definidos en schema
- Query optimization
- Regular vacuuming (PostgreSQL automatic)
- Connection pool sizing

### 18.5 Monitoring & Observability

**MVP:**
- Docker logs (`docker-compose logs`)
- Dev server log (`/home/z/my-project/dev.log`)

**Future:**
- Application metrics (Prometheus)
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Uptime monitoring (UptimeRobot)

---

## 19. Escalabilidad

### 19.1 Vertical Scaling

**Medidas:**
- Efficient code (CPU optimization)
- Memory optimization (garbage collection)
- Database query optimization

### 19.2 Horizontal Scaling (Future)

**Arquitectura:**
```
Load Balancer → Multiple Frontend Instances
               → Socket Service Cluster
               → PostgreSQL with Replication
```

**Medidas:**
- Stateless backend services
- Session storage en Redis
- Database read replicas

### 19.3 Database Scaling

**Medidas:**
- Connection pooling
- Read replicas (future)
- Partitioning (future)
- Caching layer (Redis, future)

---

## 20. Deploy y Despliegue

### 20.1 Docker Compose Setup

**Estructura:**
```yaml
version: '3.9'

services:
  postgres:
    image: postgres:16-alpine
    container_name: biblical-game-db
    ports:
      - "5432:5432"
    volumes:
      - postgres-data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: biblical_game
      POSTGRES_USER: game_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U game_user"]
      interval: 10s
      timeout: 5s
      retries: 5

  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    container_name: biblical-game-frontend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - NEXT_PUBLIC_SOCKET_URL=/api/socket
    depends_on:
      postgres:
        condition: service_healthy

  socket-service:
    build:
      context: ./mini-services/socket-service
      dockerfile: Dockerfile
    container_name: biblical-game-socket
    ports:
      - "3003:3003"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - PORT=3003

volumes:
  postgres-data:
```

### 20.2 Comandos de Despliegue

**Desarrollo:**
```bash
# Iniciar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reconstruir
docker-compose up -d --build
```

**Producción:**
```bash
# Configurar environment
cp .env.example .env
# Editar .env con datos de producción

# Desplegar
docker-compose -f docker-compose.prod.yml up -d

# Ver logs
docker-compose logs -f
```

### 20.3 Environment Variables

**Archivo `.env`:**
```env
# Database
DATABASE_URL="postgresql://game_user:password@postgres:5432/biblical_game"

# Next.js
NODE_ENV="production"
NEXT_PUBLIC_APP_URL="https://your-domain.com"

# Socket Service
SOCKET_SERVICE_PORT="3003"
CORS_ORIGIN="https://your-domain.com"

# Secret (Future)
NEXTAUTH_SECRET="your-secret-here"
```

### 20.4 Dockerfiles

**Dockerfile.frontend:**
```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json bun.lockb ./
RUN npm install -g bun
RUN bun install --frozen-lockfile

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
RUN bun run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
CMD ["bun", "run", "start"]
```

**mini-services/socket-service/Dockerfile:**
```dockerfile
FROM oven/bun:1-alpine
WORKDIR /app
COPY package.json bun.lockb ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build
USER bun
EXPOSE 3003
ENV PORT=3003
ENV HOSTNAME="0.0.0.0"
CMD ["bun", "run", "start"]
```

### 20.5 Health Checks

**PostgreSQL:**
```yaml
healthcheck:
  test: ["CMD-SHELL", "pg_isready -U game_user"]
  interval: 10s
  timeout: 5s
  retries: 5
```

**Frontend & Socket:**
```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
  interval: 30s
  timeout: 10s
  retries: 3
```

### 20.6 Backup Strategy

**Database Backup:**
```bash
# Backup manual
docker-compose exec postgres pg_dump -U game_user biblical_game > backup_$(date +%Y%m%d).sql

# Backup automático (cron)
0 2 * * * docker-compose exec postgres pg_dump -U game_user biblical_game > /backups/db_$(date +\%Y\%m\%d).sql
```

**Restore:**
```bash
docker-compose exec -T postgres psql -U game_user biblical_game < backup_20240101.sql
```

---

## 21. Testing

**NOTA:** Según requisitos del proyecto, no se escribirán tests automatizados. Se realizará testing manual exhaustivo.

### 21.1 Manual Testing Plan

#### 21.1.1 Unit Testing (Manual)

**Functions:**
- Puntuation calculation
- Question distribution algorithm
- Score calculation with bonuses
- Answer validation

#### 21.1.2 Integration Testing (Manual)

**Scenarios:**
1. Crear partida → registrar jugador → iniciar juego → responder → finalizar
2. Múltiples jugadores conectados simultáneamente
3. Casos límite (tiempo agotado, desconexión, etc.)

#### 21.1.3 E2E Testing (Manual)

**User Flows:**
1. Organizador crea y gestiona una partida completa
2. Jugador se registra y completa el juego
3. Sistema de monitoreo en tiempo real
4. Panel de administración de preguntas

#### 21.1.4 Performance Testing (Manual)

**Load Testing:**
- Simular 10, 25, 50 jugadores concurrentes
- Medir latencia de WebSocket
- Medir response time de API

#### 21.1.5 Cross-Browser Testing

**Browsers:**
- Chrome (latest)
- Firefox (latest)
- Safari (iOS y macOS)
- Edge (latest)

**Devices:**
- iPhone (iOS 14+)
- Android (Android 10+)
- iPad
- Desktop

#### 21.1.6 Accessibility Testing

**Tools:**
- WAVE (Web Accessibility Evaluation Tool)
- Lighthouse Accessibility Audit
- Manual keyboard navigation testing

---

## 22. Roadmap de Desarrollo

### 22.1 Fase 1: Core MVP (Sprint 1-2)

**Objetivo:** Funcionalidad básica del juego.

**Tasks:**
- [ ] Setup de Docker Compose con PostgreSQL
- [ ] Prisma schema migrations
- [ ] Database seed inicial de preguntas
- [ ] API Routes básicas (games, players, questions)
- [ ] Socket service setup
- [ ] Frontend - Vista del organizador (create game)
- [ ] Frontend - Vista del jugador (register + play)
- [ ] Sistema de puntuación básico
- [ ] Monitoreo básico en tiempo real

**Entregable:** Juego funcional con 1 organizador y 2-5 jugadores.

### 22.2 Fase 2: UI/UX Polish (Sprint 3)

**Objetivo:** Diseño vistoso y moderno.

**Tasks:**
- [ ] Implementar tema dark/light
- [ ] Animaciones con Framer Motion
- [ ] Componentes UI customizados (cards, buttons, inputs)
- [ ] Avatares con efectos
- [ ] Feedback visual mejorado (confetti, shake, etc.)
- [ ] Responsive design completo
- [ ] Accessibility improvements

**Entregable:** UI vistoso, moderno y accesible.

### 22.3 Fase 3: Advanced Features (Sprint 4)

**Objetivo:** Funcionalidades avanzadas.

**Tasks:**
- [ ] Panel de administración de preguntas (CRUD)
- [ ] Import/Export de preguntas
- [ ] Sistema de logros
- [ ] Estadísticas detalladas
- [ ] Exportar resultados (CSV/PDF)
- [ ] Presets de configuración

**Entregable:** Feature-complete según PRD.

### 22.4 Fase 4: Polish & Optimization (Sprint 5)

**Objetivo:** Optimización y bug fixes.

**Tasks:**
- [ ] Performance optimization
- [ ] Error handling mejorado
- [ ] Edge cases coverage
- [ ] Code review y refactoring
- [ ] Documentation updates

**Entregable:** Producto production-ready.

---

## 23. Criterios de Aceptación

### 23.1 Criterios Generales

**El producto se considera completo cuando:**

1. ✅ Todos los servicios levantan con `docker compose up -d`
2. ✅ El organizador puede crear una partida con configuración completa
3. ✅ Los jugadores pueden registrarse usando el código
4. ✅ El juego se inicia y todos los jugadores reciben preguntas
5. ✅ Los jugadores pueden responder y recibir feedback
6. ✅ El organizador ve el progreso en tiempo real
7. ✅ La puntuación se calcula correctamente
8. ✅ El juego termina y muestra resultados
9. ✅ La UI es responsive y vistosa
10. ✅ El sistema funciona en iOS y Android

### 23.2 Criterios Técnicos

- [ ] TypeScript en todo el código (no any types)
- [ ] ESLint pasa sin errores (`bun run lint`)
- [ ] Docker containers build sin errores
- [ ] PostgreSQL funciona correctamente
- [ ] WebSockets communication estable
- [ ] No memory leaks en el frontend

### 23.3 Criterios de UX/UI

- [ ] Mobile-first design implementado
- [ ] Touch targets ≥ 44px
- [ ] Animaciones a 60fps
- [ ] Dark mode funcional
- [ ] Accesibilidad WCAG AA
- [ ] Loading states en todas las async operations

### 23.4 Criterios de Performance

- [ ] Page load < 2s (3G)
- [ ] WebSocket latency < 200ms
- [ ] API response < 500ms
- [ ] No jank en scroll/interactions

---

## 24. Métricas de Éxito

### 24.1 Métricas de Uso (Post-Launch)

**Engagement:**
- Número de partidas creadas por semana
- Número promedio de jugadores por partida
- Tiempo promedio de sesión
- Tasa de retorno (juega más de 1 vez)

**Retención:**
- % de jugadores que completan una partida
- % de jugadores que regresan después de 1 semana
- % de preguntas respondidas correctamente

### 24.2 Métricas Técnicas

**Performance:**
- P95 WebSocket latency
- P95 API response time
- Error rate (HTTP + WebSocket)
- Uptime percentage

**Infraestructura:**
- CPU usage promedio
- Memory usage promedio
- Database query time promedio
- Disk usage

### 24.3 Métricas de Satisfacción (Post-Launch)

**Feedback:**
- NPS (Net Promoter Score)
- Rating de la experiencia (1-5 stars)
- Comentarios cualitativos

---

## 25. Anexos

### 25.1 Glosario de Términos

| Término | Definición |
|---------|------------|
| **Organizador** | Persona que crea y gestiona la partida desde PC/Tablet |
| **Jugador** | Persona que juega desde smartphone móvil |
| **Partida** | Instancia de un juego (Game) |
| **Código de partida** | Identificador único de 6 caracteres para unirse |
| **Pregunta** | Item del banco de preguntas |
| **Racha (Streak)** | Número de respuestas correctas consecutivas |
| **Socket** | Conexión WebSocket para comunicación en tiempo real |
| **Lobby** | Sala de espera antes de iniciar el juego |
| **MVP** | Minimum Viable Product (Producto Mínimo Viable) |
| **WCAG** | Web Content Accessibility Guidelines |
| **SSR** | Server-Side Rendering |
| **CSR** | Client-Side Rendering |

### 25.2 Referencias

**Documentación Oficial:**
- Next.js: https://nextjs.org/docs
- Prisma: https://www.prisma.io/docs
- Socket.io: https://socket.io/docs/v4/
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com/
- PostgreSQL: https://www.postgresql.org/docs/
- Docker: https://docs.docker.com/
- Framer Motion: https://www.framer.com/motion/

**Recurso Adventista:**
- 28 Creencias Fundamentales: https://www.adventist.org/es/creencias/
- Guía de Estudio Bíblico: (referencia local)

---

## 26. Conclusión

Este PRD define exhaustivamente "El Camino a la Luz - Desafío Adventista", un juego bíblico multijugador en tiempo real diseñado para ser educativo, interactivo y accesible.

**Puntos Clave:**
- Stack moderno: Next.js 15, PostgreSQL, Socket.io, Docker
- Dos vistas diferenciadas: organizador y jugador
- Sistema de preguntas con 5 tipos y 3 niveles de dificultad
- Puntuación con bonus por tiempo, rachas y logros
- Diseño vistoso tipo gaming con animaciones
- Arquitectura totalmente contenerizada
- Deployment simple: `docker compose up -d`

**Próximos Pasos:**
1. Revisión y aprobación del PRD
2. Setup inicial del proyecto
3. Desarrollo por fases según roadmap
4. Testing manual exhaustivo
5. Deployment en producción

---

**Fin del PRD**

**Versión:** 1.0  
**Fecha:** 2025  
**Autor:** Z.ai Code
