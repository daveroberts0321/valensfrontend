<!-- ClassroomPage: Student classroom streaming interface -->
<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import type { PageData } from './$types';
  import { PUBLIC_BACKEND_API } from '$env/static/public';
  
  // ClassroomPage: Props from server load
  export let data: PageData;
  
  // ClassroomPage: Helper function to get WebSocket URL
  function getBackendWsUrl(): string {
    const apiUrl = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';
    // Convert http/https to ws/wss
    return apiUrl.replace(/^http/, 'ws');
  }
  
  // ClassroomPage: Component state
  let sessionData = data.sessionData;
  let isConnected = false;
  let error = data.error || '';
  let loading = false;
  
  // ClassroomPage: Video and streaming state
  let videoEl: HTMLVideoElement;
  let currentSlide = 0;
  let totalSlides = 0;
  let slideImageUrl = '';
  
  // ClassroomPage: Chat state
  let chatMessage = '';
  let chatMessages: Array<{id: string, user: string, message: string, timestamp: Date}> = [];
  let chatSocket: WebSocket | null = null;
  
  // ClassroomPage: Quiz state
  let currentQuiz: any = null;
  let quizAnswers: Record<string, string> = {};
  let showQuizResults = false;
  
  // ClassroomPage: WebSocket connections
  let slideSocket: WebSocket | null = null;
  let videoSocket: WebSocket | null = null;
  
  // ClassroomPage: Initialize classroom when data loads
  $: if (sessionData && !error && !loading) {
    initializeClassroom();
  }
  
  // ClassroomPage: Initialize classroom functionality
  function initializeClassroom() {
    if (!sessionData) return;
    
    loading = true;
    
    // ClassroomPage: Set up slide data from session response
    if (sessionData.slideSession) {
      currentSlide = sessionData.slideSession.current_slide || 0;
      totalSlides = sessionData.slideSession.total_slides || 0;
    }
    
    // Also check slides object from session data
    if (sessionData.slides) {
      if (sessionData.slides.current_slide !== undefined) {
        currentSlide = sessionData.slides.current_slide;
      }
      if (sessionData.slides.total_slides !== undefined) {
        totalSlides = sessionData.slides.total_slides;
      }
      // Set up slides array
      if (sessionData.slides.slides && sessionData.slides.slides.length > 0) {
        const slideArray = sessionData.slides.slides;
        if (slideArray[currentSlide]) {
          slideImageUrl = slideArray[currentSlide].image_url || slideArray[currentSlide].ImageURL || '';
        }
      }
    }
    
    // ClassroomPage: Connect to WebSockets
    connectToVideo();
    connectToChat();
    connectToSlides();
    
    loading = false;
    isConnected = true;
  }
  
  // ClassroomPage: Connect to video streaming WebSocket
  function connectToVideo() {
    if (!sessionData?.session?.playback_url) return;
    
    // Note: Video streaming WebSocket not yet implemented
    // For now, video uses AWS IVS playback URL directly
    // This WebSocket connection is a placeholder for future features
    const backendWsUrl = getBackendWsUrl();
    const userId = sessionData?.user?.id || 'anonymous';
    const videoWsUrl = `${backendWsUrl}/ws/streaming/${data.sessionId}?user=${userId}`;
    
    console.log('Connecting to video stream:', videoWsUrl);
    videoSocket = new WebSocket(videoWsUrl);
    
    videoSocket.onopen = () => {
      console.log('Connected to video stream');
    };
    
    videoSocket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'video_update') {
        // ClassroomPage: Handle video stream updates
        updateVideoStream(message);
      }
    };
    
    videoSocket.onclose = () => {
      console.log('Video stream disconnected');
    };
  }
  
  // ClassroomPage: Connect to chat WebSocket
  function connectToChat() {
    // Note: Chat WebSocket not yet implemented
    // This is a placeholder for future AWS IVS Chat integration
    const backendWsUrl = getBackendWsUrl();
    const userId = sessionData?.user?.id || 'anonymous';
    const chatWsUrl = `${backendWsUrl}/ws/chat/${data.sessionId}?user=${userId}`;
    
    console.log('Connecting to chat:', chatWsUrl);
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
  
  // ClassroomPage: Connect to slide synchronization WebSocket
  function connectToSlides() {
    // Get user ID from session data (required by backend)
    const userId = sessionData?.user?.id || 'anonymous';
    const backendWsUrl = getBackendWsUrl();
    const slideWsUrl = `${backendWsUrl}/ws/slides?session=${data.sessionId}&user=${userId}&role=student`;
    
    console.log('Connecting to slide sync:', slideWsUrl);
    slideSocket = new WebSocket(slideWsUrl);
    
    slideSocket.onopen = () => {
      console.log('Connected to slide sync');
    };
    
    slideSocket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        console.log('Slide sync message received:', message);
        
        // Handle initial slide state
        if (message.type === 'slideState') {
          currentSlide = message.slideNumber || 0;
          totalSlides = message.totalSlides || 0;
          updateSlideImage();
        }
        // Handle slide change from instructor
        else if (message.type === 'slideChange' || message.type === 'slide_change') {
          currentSlide = message.slide_number || message.slideNumber || 0;
          totalSlides = message.total_slides || message.totalSlides || 0;
          updateSlideImage();
        }
        // Handle quiz messages
        else if (message.type === 'quiz') {
          currentQuiz = message.quiz;
          showQuizResults = false;
          quizAnswers = {};
        }
      } catch (error) {
        console.error('Error parsing slide sync message:', error);
      }
    };
    
    slideSocket.onerror = (error) => {
      console.error('Slide sync WebSocket error:', error);
    };
    
    slideSocket.onclose = () => {
      console.log('Slide sync disconnected');
    };
  }
  
  // ClassroomPage: Update video stream
  function updateVideoStream(message: any) {
    if (videoEl && message.stream_url) {
      videoEl.src = message.stream_url;
    }
  }
  
  // ClassroomPage: Update slide image
  function updateSlideImage() {
    // Check slides array from sessionData.slides.slides
    if (sessionData?.slides?.slides && sessionData.slides.slides[currentSlide]) {
      const slide = sessionData.slides.slides[currentSlide];
      slideImageUrl = slide.image_url || slide.ImageURL || '';
      console.log(`Updated to slide ${currentSlide + 1}/${totalSlides}: ${slideImageUrl}`);
    }
  }
  
  // ClassroomPage: Send chat message
  async function sendChatMessage() {
    if (!chatMessage.trim() || !chatSocket) return;
    
    try {
      chatSocket.send(JSON.stringify({
        type: 'chat',
        user: 'Student',
        message: chatMessage.trim(),
        timestamp: new Date().toISOString()
      }));
      
      chatMessage = '';
    } catch (error) {
      console.error('Failed to send chat message:', error);
    }
  }
  
  // ClassroomPage: Add message to chat display
  function addChatMessage(user: string, message: string) {
    chatMessages = [...chatMessages, {
      id: Math.random().toString(36),
      user,
      message,
      timestamp: new Date()
    }];
    
    // ClassroomPage: Auto-scroll chat to bottom
    setTimeout(() => {
      const chatEl = document.getElementById('chat-messages');
      if (chatEl) {
        chatEl.scrollTop = chatEl.scrollHeight;
      }
    }, 100);
  }
  
  // ClassroomPage: Handle quiz answer submission
  function submitQuizAnswer(questionId: string, answer: string) {
    quizAnswers[questionId] = answer;
    quizAnswers = { ...quizAnswers }; // Trigger reactivity
  }
  
  // ClassroomPage: Submit complete quiz
  async function submitQuiz() {
    if (!slideSocket) return;
    
    try {
      slideSocket.send(JSON.stringify({
        type: 'quizSubmission',
        sessionId: data.sessionId,
        answers: quizAnswers,
        timestamp: new Date().toISOString()
      }));
      
      showQuizResults = true;
    } catch (error) {
      console.error('Failed to submit quiz:', error);
    }
  }
  
  // ClassroomPage: Handle Enter key in chat input
  function handleChatKeypress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      sendChatMessage();
    }
  }
  
  // ClassroomPage: Initialize video player
  onMount(() => {
    if (videoEl && sessionData?.session?.playback_url) {
      // ClassroomPage: Set up HLS video player if supported
      if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
        videoEl.src = sessionData.session.playback_url;
      } else if (window.Hls && Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(sessionData.session.playback_url);
        hls.attachMedia(videoEl);
      }
    }
  });
  
  // ClassroomPage: Cleanup on component destroy
  onDestroy(() => {
    if (chatSocket) chatSocket.close();
    if (slideSocket) slideSocket.close();
    if (videoSocket) videoSocket.close();
  });
</script>

<svelte:head>
  <title>{data.title}</title>
  <script src="https://cdn.jsdelivr.net/npm/hls.js@latest"></script>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- ClassroomPage: Error state -->
{#if error}
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-6">
        <div class="alert alert-danger text-center">
          <i class="bi bi-exclamation-triangle" style="font-size: 2rem;"></i>
          <h4 class="mt-3">Unable to Load Classroom</h4>
          <p class="mb-3">{error}</p>
          <a href="/stream" class="btn btn-primary">Return to Stream</a>
        </div>
      </div>
    </div>
  </div>
{:else if !sessionData}
  <!-- ClassroomPage: Loading state -->
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-6 text-center">
        <div class="spinner-border text-primary mb-3" role="status"></div>
        <h4>Loading Classroom...</h4>
        <p class="text-muted">Please wait while we prepare your session</p>
      </div>
    </div>
  </div>
{:else}
  <!-- ClassroomPage: Main classroom interface -->
  <div class="classroom-container">
    <!-- ClassroomPage: Connection status indicator -->
    <div class="connection-status" class:status-connected={isConnected} class:status-disconnected={!isConnected}>
      {isConnected ? 'Connected' : 'Disconnected'}
    </div>

    <!-- ClassroomPage: Session header -->
    <div class="session-header mb-4">
      <h2 class="mb-1">{sessionData.session?.title || 'Classroom'}</h2>
      <p class="text-muted mb-0">
        {sessionData.session?.class_name} • Instructor: {sessionData.session?.instructor}
        {#if data.isDev}
          <span class="badge bg-warning ms-2">Development Mode</span>
        {/if}
      </p>
    </div>

    <!-- ClassroomPage: Top row - Video and Slides -->
    <div class="row mb-3">
      <!-- ClassroomPage: Video stream (top left) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">
          <i class="bi bi-camera-video me-2"></i>Instructor Video
        </h6>
        <div class="video-container">
          <video 
            bind:this={videoEl} 
            autoplay 
            playsinline 
            controls
            class="w-100 h-100"
          ></video>
          {#if !sessionData.session?.playback_url}
            <div class="position-absolute top-50 start-50 translate-middle text-white">
              <div class="text-center">
                <div class="spinner-border mb-2" role="status"></div>
                <div>Waiting for instructor video...</div>
              </div>
            </div>
          {/if}
        </div>
      </div>
      
      <!-- ClassroomPage: Slides display (top right) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">
          <i class="bi bi-file-slides me-2"></i>Training Slides
        </h6>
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

    <!-- ClassroomPage: Bottom row - Chat and Quiz -->
    <div class="row">
      <!-- ClassroomPage: Chat functionality (bottom left) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">
          <i class="bi bi-chat-dots me-2"></i>Class Chat
        </h6>
        <div class="chat-container">
          <!-- ClassroomPage: Chat messages display -->
          <div class="chat-messages" id="chat-messages">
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
          
          <!-- ClassroomPage: Chat input area -->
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
                <i class="bi bi-send"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <!-- ClassroomPage: Quiz section (bottom right) -->
      <div class="col-12 col-lg-6 mb-3">
        <h6 class="mb-2">
          <i class="bi bi-clipboard-check me-2"></i>Quiz & Activities
        </h6>
        <div class="quiz-container">
          {#if currentQuiz && !showQuizResults}
            <!-- ClassroomPage: Active quiz display -->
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
            <!-- ClassroomPage: Quiz results display -->
            <div class="quiz-results text-center">
              <div class="alert alert-success">
                <i class="bi bi-check-circle" style="font-size: 2rem;"></i>
                <h6 class="mt-2">Quiz Submitted!</h6>
                <p class="mb-0">Your answers have been recorded.</p>
              </div>
            </div>
          {:else}
            <!-- ClassroomPage: No active quiz -->
            <div class="text-muted text-center">
              <i class="bi bi-clipboard-check" style="font-size: 2rem;"></i>
              <div class="mt-2">No quiz available</div>
              <small>Quizzes will appear here during the session</small>
            </div>
          {/if}
        </div>
      </div>
    </div>
  </div>
{/if}

<style>
  /* ClassroomPage: Custom CSS for mobile-first design */
  .classroom-container {
    padding: 1rem;
    max-width: 100vw;
    overflow-x: hidden;
  }
  
  .session-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 1rem;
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
  
  /* ClassroomPage: Mobile-specific optimizations */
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
