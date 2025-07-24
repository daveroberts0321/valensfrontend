<!-- Student Classroom Layout - Mobile-First Bootstrap Design -->
<script lang="ts">
  // StudentClassroom: Import Svelte stores and WebRTC utilities
  import { session, connection, remoteStream } from '$lib/webrtcStore';
  import { joinSession, connectVideoWS, generateUserId } from '$lib/webrtc';
  import { onMount } from 'svelte';

  // StudentClassroom: Component state management
  let sessionCode = '';
  let userId = '';
  let error = '';
  let isConnected = false;
  
  // StudentClassroom: DOM element references
  let videoEl: HTMLVideoElement;
  let chatMessagesEl: HTMLDivElement;
  
  // StudentClassroom: Chat functionality state
  let chatMessage = '';
  let chatMessages: Array<{id: string, user: string, message: string, timestamp: Date}> = [];
  let chatSocket: WebSocket | null = null;
  
  // StudentClassroom: Slide state management
  let currentSlide = 0;
  let totalSlides = 0;
  let slideSocket: WebSocket | null = null;
  let slideImageUrl = '';
  
  // StudentClassroom: Quiz functionality state
  let currentQuiz: any = null;
  let quizAnswers: Record<string, string> = {};
  let showQuizResults = false;

  // StudentClassroom: Subscribe to error state from store
  $: error = $session.error;
  $: isConnected = $session.connected;

  // StudentClassroom: Auto-load session code from URL if available
  onMount(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionParam = urlParams.get('session');
    if (sessionParam) {
      sessionCode = sessionParam;
    }
  });

  // StudentClassroom: Join the training session
  async function handleJoinSession() {
    if (!sessionCode.trim()) {
      error = 'Please enter a session code';
      return;
    }
    
    try {
      userId = generateUserId();
      const ok = await joinSession(sessionCode);
      if (ok) {
        // StudentClassroom: Connect to video WebSocket
        connectVideoWS(sessionCode, userId, 'student');
        
        // StudentClassroom: Connect to chat WebSocket
        connectToChat();
        
        // StudentClassroom: Connect to slide synchronization WebSocket
        connectToSlides();
        
        error = '';
      }
    } catch (err) {
      error = 'Failed to join session. Please check your session code.';
      console.error('Join session error:', err);
    }
  }

  // StudentClassroom: Connect to chat WebSocket
  function connectToChat() {
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const chatWsUrl = `${wsProtocol}//${window.location.host}/ws/chat/${sessionCode}?user=${userId}`;
    
    chatSocket = new WebSocket(chatWsUrl);
    
    chatSocket.onopen = () => {
      console.log('Connected to chat');
    };
    
    chatSocket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'chat') {
        addChatMessage(message.user, message.message);
      }
    };
    
    chatSocket.onclose = () => {
      console.log('Chat disconnected');
    };
  }

  // StudentClassroom: Connect to slide synchronization WebSocket
  function connectToSlides() {
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const slideWsUrl = `${wsProtocol}//${window.location.host}/ws/slides?session=${sessionCode}&user=${userId}&role=student`;
    
    slideSocket = new WebSocket(slideWsUrl);
    
    slideSocket.onopen = () => {
      console.log('Connected to slide sync');
    };
    
    slideSocket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      
      if (message.type === 'slideState') {
        currentSlide = message.slideNumber;
        totalSlides = message.totalSlides;
        slideImageUrl = message.slideUrl || '';
      } else if (message.type === 'quiz') {
        currentQuiz = message.quiz;
        showQuizResults = false;
        quizAnswers = {};
      }
    };
    
    slideSocket.onclose = () => {
      console.log('Slide sync disconnected');
    };
  }

  // StudentClassroom: Send chat message
  function sendChatMessage() {
    if (!chatMessage.trim() || !chatSocket) return;
    
    chatSocket.send(JSON.stringify({
      type: 'chat',
      user: userId,
      message: chatMessage.trim(),
      timestamp: new Date().toISOString()
    }));
    
    chatMessage = '';
  }

  // StudentClassroom: Add message to chat display
  function addChatMessage(user: string, message: string) {
    chatMessages = [...chatMessages, {
      id: Math.random().toString(36),
      user,
      message,
      timestamp: new Date()
    }];
    
    // StudentClassroom: Auto-scroll chat to bottom
    setTimeout(() => {
      if (chatMessagesEl) {
        chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
      }
    }, 100);
  }

  // StudentClassroom: Handle quiz answer submission
  function submitQuizAnswer(questionId: string, answer: string) {
    quizAnswers[questionId] = answer;
  }

  // StudentClassroom: Submit complete quiz
  function submitQuiz() {
    if (!slideSocket) return;
    
    slideSocket.send(JSON.stringify({
      type: 'quizSubmission',
      sessionId: sessionCode,
      userId: userId,
      answers: quizAnswers,
      timestamp: new Date().toISOString()
    }));
    
    showQuizResults = true;
  }

  // StudentClassroom: Handle video stream updates
  $: if (videoEl) {
    remoteStream.subscribe(stream => {
      if (stream && videoEl.srcObject !== stream) {
        videoEl.srcObject = stream;
      }
    });
  }

  // StudentClassroom: Handle Enter key in chat input
  function handleChatKeypress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      sendChatMessage();
    }
  }
</script>

<style>
  /* StudentClassroom: Custom CSS for mobile-first design */
  .classroom-container {
    padding: 1rem;
    max-width: 100vw;
    overflow-x: hidden;
  }
  
  .video-container {
    background: #000;
    border-radius: 8px;
    overflow: hidden;
    position: relative;
    aspect-ratio: 16/9;
  }
  
  .video-container video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .slide-container {
    background: #f8f9fa;
    border: 2px solid #dee2e6;
    border-radius: 8px;
    min-height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  
  .slide-container img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  
  .chat-container {
    border: 1px solid #dee2e6;
    border-radius: 8px;
    background: #fff;
    height: 300px;
    display: flex;
    flex-direction: column;
  }
  
  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 0.5rem;
    background: #f8f9fa;
  }
  
  .chat-message {
    margin-bottom: 0.5rem;
    padding: 0.25rem 0.5rem;
    background: #e9ecef;
    border-radius: 4px;
    font-size: 0.875rem;
  }
  
  .chat-message strong {
    color: #495057;
  }
  
  .chat-input {
    border-top: 1px solid #dee2e6;
    padding: 0.5rem;
  }
  
  .quiz-container {
    border: 1px solid #dee2e6;
    border-radius: 8px;
    background: #fff;
    padding: 1rem;
    height: 300px;
    overflow-y: auto;
  }
  
  .connection-status {
    position: fixed;
    top: 10px;
    right: 10px;
    z-index: 1000;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.875rem;
    font-weight: 500;
  }
  
  .status-connected {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
  }
  
  .status-disconnected {
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }
  
  .slide-info {
    position: absolute;
    bottom: 10px;
    right: 10px;
    background: rgba(0,0,0,0.7);
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
  }
  
  /* StudentClassroom: Mobile-specific optimizations */
  @media (max-width: 768px) {
    .classroom-container {
      padding: 0.5rem;
    }
    
    .chat-container,
    .quiz-container {
      height: 250px;
    }
    
    .video-container {
      aspect-ratio: 4/3;
    }
  }
</style>

<!-- StudentClassroom: Main container with Bootstrap grid -->
<div class="classroom-container">
  <!-- StudentClassroom: Connection status indicator -->
  <div class="connection-status" class:status-connected={isConnected} class:status-disconnected={!isConnected}>
    {isConnected ? 'Connected' : 'Disconnected'}
  </div>

  <!-- StudentClassroom: Session join form (shown when not connected) -->
  {#if !isConnected}
    <div class="row justify-content-center mb-4">
      <div class="col-12 col-md-6">
        <div class="card">
          <div class="card-header">
            <h5 class="mb-0">Join Training Session</h5>
          </div>
          <div class="card-body">
            <!-- StudentClassroom: Session code input -->
            <div class="mb-3">
              <label for="sessionCode" class="form-label">Session Code</label>
              <input 
                type="text" 
                id="sessionCode"
                class="form-control" 
                bind:value={sessionCode}
                placeholder="Enter session code"
                class:is-invalid={error}
              />
              {#if error}
                <div class="invalid-feedback">{error}</div>
              {/if}
            </div>
            
            <!-- StudentClassroom: Join button -->
            <button 
              type="button" 
              class="btn btn-primary w-100"
              on:click={handleJoinSession}
              disabled={!sessionCode.trim()}
            >
              Join Session
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}

  <!-- StudentClassroom: Main classroom interface (shown when connected) -->
  {#if isConnected}
    <!-- StudentClassroom: Top row - Video and Slides -->
    <div class="row mb-3">
      <!-- StudentClassroom: Video stream (top left) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">Instructor Video</h6>
        <div class="video-container">
          <video 
            bind:this={videoEl} 
            autoplay 
            playsinline 
            controls={false}
            class="w-100 h-100"
          ></video>
          {#if !$remoteStream}
            <div class="position-absolute top-50 start-50 translate-middle text-white">
              <div class="text-center">
                <div class="spinner-border mb-2" role="status"></div>
                <div>Waiting for instructor video...</div>
              </div>
            </div>
          {/if}
        </div>
      </div>
      
      <!-- StudentClassroom: Slides display (top right) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">Training Slides</h6>
        <div class="slide-container">
          {#if slideImageUrl}
            <img src={slideImageUrl} alt="Training Slide {currentSlide + 1}" />
            <div class="slide-info">
              {currentSlide + 1} / {totalSlides}
            </div>
          {:else}
            <div class="text-muted text-center">
              <i class="bi bi-file-slides" style="font-size: 2rem;"></i>
              <div class="mt-2">Waiting for slides...</div>
            </div>
          {/if}
        </div>
      </div>
    </div>

    <!-- StudentClassroom: Bottom row - Chat and Quiz -->
    <div class="row">
      <!-- StudentClassroom: Chat functionality (bottom left) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">Class Chat</h6>
        <div class="chat-container">
          <!-- StudentClassroom: Chat messages display -->
          <div class="chat-messages" bind:this={chatMessagesEl}>
            {#each chatMessages as message (message.id)}
              <div class="chat-message">
                <strong>{message.user}:</strong> {message.message}
                <small class="text-muted d-block">
                  {message.timestamp.toLocaleTimeString()}
                </small>
              </div>
            {/each}
            
            {#if chatMessages.length === 0}
              <div class="text-muted text-center mt-3">
                No messages yet. Start the conversation!
              </div>
            {/if}
          </div>
          
          <!-- StudentClassroom: Chat input area -->
          <div class="chat-input">
            <div class="input-group">
              <input 
                type="text" 
                class="form-control" 
                placeholder="Type a message..."
                bind:value={chatMessage}
                on:keypress={handleChatKeypress}
                maxlength="500"
              />
              <button 
                class="btn btn-outline-primary" 
                type="button"
                on:click={sendChatMessage}
                disabled={!chatMessage.trim()}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- StudentClassroom: Quiz section (bottom right) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">Quiz & Activities</h6>
        <div class="quiz-container">
          {#if currentQuiz && !showQuizResults}
            <!-- StudentClassroom: Active quiz display -->
            <div class="quiz-active">
              <h6 class="text-primary mb-3">{currentQuiz.title}</h6>
              
              {#each currentQuiz.questions as question, index}
                <div class="mb-3">
                  <p class="fw-semibold">{index + 1}. {question.text}</p>
                  
                  {#if question.type === 'multiple-choice'}
                    {#each question.options as option, optIndex}
                      <div class="form-check">
                        <input 
                          class="form-check-input" 
                          type="radio" 
                          name="question_{question.id}"
                          id="option_{question.id}_{optIndex}"
                          value={option}
                          on:change={() => submitQuizAnswer(question.id, option)}
                        />
                        <label class="form-check-label" for="option_{question.id}_{optIndex}">
                          {option}
                        </label>
                      </div>
                    {/each}
                  {/if}
                </div>
              {/each}
              
              <button 
                class="btn btn-success w-100 mt-3"
                on:click={submitQuiz}
                disabled={Object.keys(quizAnswers).length < currentQuiz.questions.length}
              >
                Submit Quiz
              </button>
            </div>
          {:else if showQuizResults}
            <!-- StudentClassroom: Quiz results display -->
            <div class="quiz-results text-center">
              <div class="alert alert-success">
                <i class="bi bi-check-circle" style="font-size: 2rem;"></i>
                <h6 class="mt-2">Quiz Submitted!</h6>
                <p class="mb-0">Your answers have been recorded.</p>
              </div>
            </div>
          {:else}
            <!-- StudentClassroom: No active quiz -->
            <div class="text-muted text-center">
              <i class="bi bi-clipboard-check" style="font-size: 2rem;"></i>
              <div class="mt-2">No quiz available</div>
              <small>Quizzes will appear here during the session</small>
            </div>
          {/if}
        </div>
      </div>
    </div>
  {/if}
</div>