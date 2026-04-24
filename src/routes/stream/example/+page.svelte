<!-- Example Student Classroom - streams/example/+page.svelte -->
<script lang="ts">
  // ExampleClassroom: Simulated state for demonstration purposes
  import { onMount } from 'svelte';
  
  // ExampleClassroom: Mock data for demo purposes
  let isConnected = true;
  let sessionCode = 'DEMO123';
  let userId = 'student_demo_001';
  let currentSlide = 2;
  let totalSlides = 15;
  
  // ExampleClassroom: DOM element references
  let chatMessagesEl: HTMLDivElement;
  let videoEl: HTMLVideoElement;
  
  // ExampleClassroom: Chat demo data
  let chatMessage = '';
  let chatMessages = [
    { id: '1', user: 'Instructor', message: 'Welcome to today\'s Security Guard training session!', timestamp: new Date(Date.now() - 300000) },
    { id: '2', user: 'J.Example', message: 'Good morning everyone', timestamp: new Date(Date.now() - 240000) },
    { id: '3', user: 'S.Jones', message: 'Ready to learn!', timestamp: new Date(Date.now() - 180000) },
    { id: '4', user: 'Instructor', message: 'Today we\'ll cover emergency procedures and incident reporting', timestamp: new Date(Date.now() - 120000) }
  ];
  
  // ExampleClassroom: Demo slide data
  let slideImageUrl = 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Slide+3%3A+Emergency+Response+Procedures';
  
  // ExampleClassroom: Demo quiz data
  let currentQuiz = {
    title: 'Emergency Response Quiz',
    questions: [
      {
        id: 'q1',
        text: 'What is the first step in an emergency situation?',
        type: 'multiple-choice',
        options: [
          'Call 911 immediately',
          'Assess the situation for safety',
          'Start evacuating people',
          'Document the incident'
        ]
      },
      {
        id: 'q2', 
        text: 'When should you approach an unknown person on property?',
        type: 'multiple-choice',
        options: [
          'Always approach directly',
          'Never approach alone',
          'Only during daylight hours',
          'After calling backup first'
        ]
      }
    ]
  };
  
  let quizAnswers: Record<string, string> = {};
  let showQuizResults = false;
  
  // ExampleClassroom: Demo functions
  function sendChatMessage() {
    if (!chatMessage.trim()) return;
    
    // ExampleClassroom: Add message to demo chat
    const newMessage = {
      id: Math.random().toString(36),
      user: 'You',
      message: chatMessage.trim(),
      timestamp: new Date()
    };
    
    chatMessages = [...chatMessages, newMessage];
    chatMessage = '';
    
    // ExampleClassroom: Auto-scroll chat to bottom
    setTimeout(() => {
      if (chatMessagesEl) {
        chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
      }
    }, 100);
  }
  
  // ExampleClassroom: Handle quiz answer submission
  function submitQuizAnswer(questionId: string, answer: string) {
    quizAnswers[questionId] = answer;
    quizAnswers = { ...quizAnswers }; // Trigger reactivity
  }
  
  // ExampleClassroom: Submit complete quiz
  function submitQuiz() {
    showQuizResults = true;
  }
  
  // ExampleClassroom: Handle Enter key in chat input
  function handleChatKeypress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      sendChatMessage();
    }
  }
  
  // ExampleClassroom: Simulate slide changes for demo
  function nextSlide() {
    if (currentSlide < totalSlides - 1) {
      currentSlide++;
      updateSlideImage();
    }
  }
  
  function prevSlide() {
    if (currentSlide > 0) {
      currentSlide--;
      updateSlideImage();
    }
  }
  
  function updateSlideImage() {
    const slideTopics = [
      'Introduction+to+Security',
      'Legal+Responsibilities', 
      'Emergency+Response+Procedures',
      'Incident+Documentation',
      'Communication+Protocols',
      'Physical+Security+Measures',
      'Access+Control+Systems',
      'Surveillance+Techniques',
      'Report+Writing',
      'Customer+Service',
      'De-escalation+Techniques',
      'Safety+Procedures',
      'Equipment+Usage',
      'Patrol+Methods',
      'Final+Assessment'
    ];
    
    const topic = slideTopics[currentSlide] || `Slide+${currentSlide + 1}`;
    slideImageUrl = `https://via.placeholder.com/800x600/495057/ffffff?text=Slide+${currentSlide + 1}%3A+${topic}`;
  }
  
  // ExampleClassroom: Initialize demo video placeholder
  onMount(() => {
    // ExampleClassroom: Create a simple colored canvas as video placeholder
    if (videoEl) {
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 480;
      const ctx = canvas.getContext('2d');
      
      function drawVideoFrame() {
        if (ctx) {
          // ExampleClassroom: Create gradient background
          const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
          gradient.addColorStop(0, '#495057');
          gradient.addColorStop(1, '#dc3545');
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          // ExampleClassroom: Add instructor simulation text
          ctx.fillStyle = 'white';
          ctx.font = '24px Arial';
          ctx.textAlign = 'center';
          ctx.fillText('Instructor Video Feed', canvas.width / 2, canvas.height / 2 - 20);
          ctx.font = '16px Arial';
          ctx.fillText('(Demo - Live video would appear here)', canvas.width / 2, canvas.height / 2 + 20);
          
          // ExampleClassroom: Add timestamp
          ctx.font = '12px Arial';
          ctx.textAlign = 'right';
          ctx.fillText(new Date().toLocaleTimeString(), canvas.width - 10, 20);
        }
        
        requestAnimationFrame(drawVideoFrame);
      }
      
      // ExampleClassroom: Convert canvas to video stream
      const stream = canvas.captureStream(30);
      videoEl.srcObject = stream;
      drawVideoFrame();
    }
  });
</script>

<style>
  /* ExampleClassroom: Custom CSS for mobile-first design */
  .classroom-container {
    padding: 1rem;
    max-width: 100vw;
    overflow-x: hidden;
  }
  
  .demo-header {
    background: linear-gradient(135deg, #dc3545 0%, #495057 100%);
    color: white;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
    text-align: center;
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
    border: 2px solid #6c757d;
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
    border-radius: 4px;
  }
  
  .slide-controls {
    position: absolute;
    bottom: 10px;
    left: 10px;
    right: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .chat-container {
    border: 1px solid #6c757d;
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
  
  .chat-message.instructor {
    background: #f8d7da;
    border-left: 3px solid #dc3545;
  }
  
  .chat-message.you {
    background: #d1ecf1;
    border-left: 3px solid #495057;
    margin-left: 1rem;
  }
  
  .chat-message strong {
    color: #212529;
  }
  
  .chat-input {
    border-top: 1px solid #6c757d;
    padding: 0.5rem;
  }
  
  .quiz-container {
    border: 1px solid #6c757d;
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
    background: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
  }
  
  .slide-info {
    position: absolute;
    bottom: 50px;
    right: 10px;
    background: rgba(0,0,0,0.7);
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.75rem;
  }
  
  /* ExampleClassroom: Mobile-specific optimizations */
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
    
    .slide-controls {
      bottom: 5px;
      left: 5px;
      right: 5px;
    }
  }
</style>

<!-- ExampleClassroom: Page header with demo info -->
<svelte:head>
  <title>SAPS Student Classroom - Demo</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- ExampleClassroom: Main container with Bootstrap grid -->
<div class="classroom-container">
  <!-- ExampleClassroom: Demo header -->
  <div class="demo-header">
    <h4 class="mb-2">🎓 SAPS Student Classroom Demo</h4>
    <p class="mb-0">Session: <strong>Security Guard Basic Training</strong> | Code: <strong>{sessionCode}</strong></p>
  </div>

  <!-- ExampleClassroom: Connection status indicator -->
  <div class="connection-status status-connected">
    <i class="bi bi-wifi"></i> Connected
  </div>

  <!-- ExampleClassroom: Top row - Video and Slides -->
  <div class="row mb-3">
    <!-- ExampleClassroom: Video stream (top left) -->
    <div class="col-12 col-lg-6 mb-3">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h6 class="mb-0">
          <i class="bi bi-camera-video me-2"></i>Instructor Video
        </h6>
        <span class="badge bg-danger">Live</span>
      </div>
      <div class="video-container">
        <video 
          bind:this={videoEl} 
          autoplay 
          playsinline 
          muted
          controls={false}
          class="w-100 h-100"
        ></video>
      </div>
    </div>
    
    <!-- ExampleClassroom: Slides display (top right) -->
    <div class="col-12 col-lg-6 mb-3">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h6 class="mb-0">
          <i class="bi bi-file-slides me-2"></i>Training Slides
        </h6>
        <span class="badge bg-secondary">Synced</span>
      </div>
      <div class="slide-container">
        <img src={slideImageUrl} alt="Training Slide {currentSlide + 1}" />
        <div class="slide-info">
          {currentSlide + 1} / {totalSlides}
        </div>
        <div class="slide-controls">
          <button class="btn btn-sm btn-outline-light" on:click={prevSlide} disabled={currentSlide === 0} aria-label="Previous slide">
            <i class="bi bi-chevron-left"></i>
          </button>
          <span class="text-white small">Demo Controls</span>
          <button class="btn btn-sm btn-outline-light" on:click={nextSlide} disabled={currentSlide === totalSlides - 1} aria-label="Next slide">
            <i class="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- ExampleClassroom: Bottom row - Chat and Quiz -->
  <div class="row">
    <!-- ExampleClassroom: Chat functionality (bottom left) -->
    <div class="col-12 col-lg-6 mb-3">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h6 class="mb-0">
          <i class="bi bi-chat-dots me-2"></i>Class Chat
        </h6>
        <span class="badge bg-secondary">{chatMessages.length} messages</span>
      </div>
      <div class="chat-container">
        <!-- ExampleClassroom: Chat messages display -->
        <div class="chat-messages" bind:this={chatMessagesEl}>
          {#each chatMessages as message (message.id)}
            <div class="chat-message" class:instructor={message.user === 'Instructor'} class:you={message.user === 'You'}>
              <strong>{message.user}:</strong> {message.message}
              <small class="text-muted d-block">
                {message.timestamp.toLocaleTimeString()}
              </small>
            </div>
          {/each}
        </div>
        
        <!-- ExampleClassroom: Chat input area -->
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
              class="btn btn-outline-secondary" 
              type="button"
              on:click={sendChatMessage}
              disabled={!chatMessage.trim()}
              aria-label="Send chat message"
            >
              <i class="bi bi-send"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- ExampleClassroom: Quiz section (bottom right) -->
    <div class="col-12 col-lg-6 mb-3">
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h6 class="mb-0">
          <i class="bi bi-clipboard-check me-2"></i>Quiz & Activities
        </h6>
        <span class="badge bg-danger">Active</span>
      </div>
      <div class="quiz-container">
        {#if currentQuiz && !showQuizResults}
          <!-- ExampleClassroom: Active quiz display -->
          <div class="quiz-active">
            <div class="d-flex align-items-center mb-3">
              <i class="bi bi-question-circle text-danger me-2"></i>
              <h6 class="text-danger mb-0">{currentQuiz.title}</h6>
            </div>
            
            {#each currentQuiz.questions as question, index}
              <div class="mb-3">
                <p class="fw-semibold mb-2">{index + 1}. {question.text}</p>
                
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
              class="btn btn-danger w-100 mt-3"
              on:click={submitQuiz}
              disabled={Object.keys(quizAnswers).length < currentQuiz.questions.length}
            >
              <i class="bi bi-check-circle me-2"></i>Submit Quiz
            </button>
          </div>
        {:else if showQuizResults}
          <!-- ExampleClassroom: Quiz results display -->
          <div class="quiz-results text-center">
            <div class="alert alert-danger">
              <i class="bi bi-check-circle-fill" style="font-size: 2rem;"></i>
              <h6 class="mt-2">Quiz Submitted Successfully!</h6>
              <p class="mb-2">Your answers have been recorded and sent to the instructor.</p>
              <small class="text-muted">
                Answers: {Object.keys(quizAnswers).length}/{currentQuiz.questions.length}
              </small>
            </div>
            <button class="btn btn-outline-secondary btn-sm" on:click={() => {showQuizResults = false; quizAnswers = {};}}>
              Reset Demo Quiz
            </button>
          </div>
        {/if}
      </div>
    </div>
  </div>

  <!-- ExampleClassroom: Demo features notice -->
  <div class="row mt-4">
    <div class="col-12">
      <div class="alert alert-secondary">
        <h6><i class="bi bi-info-circle"></i> Demo Features</h6>
        <ul class="mb-0 small">
          <li><strong>Video:</strong> Simulated instructor video feed with live timestamp</li>
          <li><strong>Slides:</strong> Click the slide navigation buttons to see different demo slides</li>
          <li><strong>Chat:</strong> Type messages to test the chat functionality</li>
          <li><strong>Quiz:</strong> Answer questions and submit to see the results</li>
          <li><strong>Mobile:</strong> Resize your browser or view on mobile to test responsiveness</li>
        </ul>
      </div>
    </div>
  </div>
</div>
