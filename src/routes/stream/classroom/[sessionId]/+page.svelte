<!-- ClassroomPage: Student classroom streaming interface -->
<script module lang="ts">
  // ClassroomPage: Declare Hls.js type for TypeScript (loaded via CDN)
  declare const Hls: any;
</script>

<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import type { PageData } from './$types';
  import { PUBLIC_BACKEND_API } from '$env/static/public';
  
  // ClassroomPage: Props from server load
  let { data } = $props<{ data: PageData }>();
  
  // ClassroomPage: Helper function to get WebSocket URL
  function getBackendWsUrl(): string {
    const apiUrl = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';
    // Convert http/https to ws/wss
    return apiUrl.replace(/^http/, 'ws');
  }
  
  // ClassroomPage: Component state
  let sessionData = $state(data.sessionData);
  let isConnected = $state(false);
  let error = $state(data.error || '');
  let loading = $state(false);
  
  // ClassroomPage: Video and streaming state
  let videoEl = $state<HTMLVideoElement | null>(null);
  let currentSlide = $state(0);
  let totalSlides = $state(0);
  let slideImageUrl = $state('');
  let prefersMobileSlides = $state(false);
  let lastSlideMessage: any = $state(null);
  let hlsPlayer: any = null;
  
  // ClassroomPage: Chat state (Amazon IVS Chat room for this session)
  let chatMessage = $state('');
  let chatMessages = $state<Array<{id: string, user: string, message: string, timestamp: Date}>>([]);
  let chatStatus = $state<'unavailable' | 'connecting' | 'connected' | 'disconnected'>('unavailable');
  let chatRoom: any = null;
  
  // ClassroomPage: Quiz state
  let currentQuiz = $state<any>(null);
  let quizAnswers = $state<Record<string, string>>({});
  let showQuizResults = $state(false);
  
  // ClassroomPage: WebSocket connections (slide sync only - video uses HLS)
  let slideSocket: WebSocket | null = null;
  
  // ClassroomPage: Track if classroom has been initialized (prevent re-initialization loops)
  let initialized = $state(false);

  function resolveMediaUrl(url: string | null | undefined): string {
    if (!url) return '';
    if (/^(https?:)?\/\//i.test(url) || url.startsWith('data:') || url.startsWith('blob:')) return url;

    const apiUrl = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';
    return new URL(url, apiUrl.endsWith('/') ? apiUrl : `${apiUrl}/`).toString();
  }

  function getSessionPlaybackUrl(): string {
    const session = sessionData?.session || {};
    return resolveMediaUrl(
      session.playback_url ||
      session.playbackURL ||
      session.PlaybackURL ||
      session.stream_url ||
      session.streamUrl ||
      session.StreamURL
    );
  }

  function getMobileSlideUrl(slide: any): string {
    return resolveMediaUrl(
      slide?.mobile_image_url ||
      slide?.mobileImageUrl ||
      slide?.MobileImageURL ||
      slide?.mobile_slide_url ||
      slide?.mobileSlideUrl ||
      slide?.MobileSlideURL
    );
  }

  function getDefaultSlideUrl(slide: any): string {
    return resolveMediaUrl(
      slide?.image_url ||
      slide?.imageUrl ||
      slide?.ImageURL ||
      slide?.slide_url ||
      slide?.slideUrl ||
      slide?.SlideURL ||
      slide?.url ||
      slide?.URL
    );
  }

  function getSlideUrl(slide: any): string {
    if (!slide) return '';
    const mobileUrl = prefersMobileSlides ? getMobileSlideUrl(slide) : '';
    return mobileUrl || getDefaultSlideUrl(slide);
  }

  function normalizeSlideIndex(value: unknown): number {
    const numeric = Number(value);
    if (!Number.isFinite(numeric) || numeric < 0) return 0;

    const slideArray = sessionData?.slides?.slides || sessionData?.slideSession?.slides || [];
    const hasZeroBasedSlide = slideArray.some((slide: any) => Number(slide?.slide_number ?? slide?.slideNumber) === 0);

    if (!hasZeroBasedSlide && numeric > 0) {
      return numeric - 1;
    }

    return numeric;
  }
  
  // ClassroomPage: Initialize classroom when data loads (run once)
  $effect(() => {
    if (sessionData && !error && !initialized) {
      initialized = true;
      initializeClassroom();
    }
  });
  
  // ClassroomPage: Initialize classroom functionality
  function initializeClassroom() {
    if (!sessionData) return;
    
    loading = true;
    
    // ClassroomPage: Set up slide data from session response
    if (sessionData.slideSession) {
      currentSlide = normalizeSlideIndex(sessionData.slideSession.current_slide ?? sessionData.slideSession.currentSlide);
      totalSlides = sessionData.slideSession.total_slides || 0;
    }
    
    // Also check slides object from session data
    if (sessionData.slides) {
      if (sessionData.slides.current_slide !== undefined) {
        currentSlide = normalizeSlideIndex(sessionData.slides.current_slide);
      } else if (sessionData.slides.currentSlide !== undefined) {
        currentSlide = normalizeSlideIndex(sessionData.slides.currentSlide);
      }
      if (sessionData.slides.total_slides !== undefined) {
        totalSlides = sessionData.slides.total_slides;
      } else if (sessionData.slides.totalSlides !== undefined) {
        totalSlides = sessionData.slides.totalSlides;
      }
      // Set up slides array
      if (sessionData.slides.slides && sessionData.slides.slides.length > 0) {
        const slideArray = sessionData.slides.slides;
        if (slideArray[currentSlide]) {
          slideImageUrl = getSlideUrl(slideArray[currentSlide]);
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
  
  // ClassroomPage: Connect to video streaming
  // Video uses AWS IVS playback URL directly (HLS), no WebSocket needed
  function connectToVideo() {
    // Video is handled via HLS in the effect, no additional setup needed
  }
  
  // ClassroomPage: Connect to the session's Amazon IVS Chat room
  // Tokens come from the chat-token server route so the auth cookie never reaches client JS
  async function connectToChat() {
    // Chat is only enabled for sessions with their own IVS Chat room
    const chatEndpoint = sessionData?.chat?.endpoint;
    if (!sessionData?.chat?.enabled || !chatEndpoint || data.isDev) return;

    try {
      // Load the SDK in the browser only (it opens a WebSocket)
      const { ChatRoom } = await import('amazon-ivs-chat-messaging');

      // tokenProvider is called on every connect/reconnect so expired tokens are replaced
      chatRoom = new ChatRoom({
        regionOrUrl: chatEndpoint,
        tokenProvider: async () => {
          const res = await fetch(`/stream/classroom/${data.sessionId}/chat-token`);
          if (!res.ok) throw new Error(`chat token request failed: ${res.status}`);
          return res.json();
        }
      });

      // Track connection state for the chat UI
      chatRoom.addListener('connecting', () => (chatStatus = 'connecting'));
      chatRoom.addListener('connect', () => (chatStatus = 'connected'));
      chatRoom.addListener('disconnect', () => (chatStatus = 'disconnected'));

      // Show incoming messages; label the student's own messages as "You"
      chatRoom.addListener('message', (msg: any) => {
        const isMine = msg.sender?.userId === sessionData?.user?.id;
        const name = isMine ? 'You' : msg.sender?.attributes?.displayName || 'Participant';
        addChatMessage(name, msg.content, msg.id, new Date(msg.sendTime));
      });

      // Remove messages a moderator deletes
      chatRoom.addListener('messageDelete', (event: any) => {
        chatMessages = chatMessages.filter((m) => m.id !== event.messageId);
      });

      chatRoom.connect();
    } catch {
      chatStatus = 'disconnected';
    }
  }
  
  // ClassroomPage: Connect to slide synchronization WebSocket
  function connectToSlides() {
    const userId = sessionData?.user?.id || 'anonymous';
    const backendWsUrl = getBackendWsUrl();
    const slideWsUrl = `${backendWsUrl}/ws/slides?session=${data.sessionId}&user=${userId}&role=student`;
    
    slideSocket = new WebSocket(slideWsUrl);
    
    slideSocket.onopen = () => {
      // Connected to slide sync
    };
    
    slideSocket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        
        // Handle initial slide state
        if (message.type === 'slideState') {
          currentSlide = normalizeSlideIndex(message.slide_number ?? message.slideNumber);
          totalSlides = message.totalSlides || 0;
          lastSlideMessage = message;
          const messageSlideUrl = getSlideUrl(message);
          if (messageSlideUrl) {
            slideImageUrl = messageSlideUrl;
          } else {
            updateSlideImage();
          }
        }
        // Handle slide change from instructor
        else if (message.type === 'slideChange' || message.type === 'slide_change') {
          currentSlide = normalizeSlideIndex(message.slide_number ?? message.slideNumber);
          totalSlides = message.total_slides || message.totalSlides || 0;
          lastSlideMessage = message;
          const messageSlideUrl = getSlideUrl(message);
          if (messageSlideUrl) {
            slideImageUrl = messageSlideUrl;
          } else {
            updateSlideImage();
          }
        }
        // Handle quiz messages
        else if (message.type === 'quiz') {
          currentQuiz = message.quiz;
          showQuizResults = false;
          quizAnswers = {};
        }
      } catch {
        // Error parsing slide sync message
      }
    };

    slideSocket.onerror = () => {
      // Slide sync WebSocket error
    };
    
    slideSocket.onclose = () => {
      // Slide sync disconnected
    };
  }
  
  // ClassroomPage: Update video stream
  function updateVideoStream(message: any) {
    if (videoEl && message.stream_url) {
      videoEl.src = resolveMediaUrl(message.stream_url);
    }
  }
  
  // ClassroomPage: Update slide image
  function updateSlideImage() {
    // Check slides array from sessionData.slides.slides
    if (sessionData?.slides?.slides && sessionData.slides.slides[currentSlide]) {
      const slide = sessionData.slides.slides[currentSlide];
      slideImageUrl = getSlideUrl(slide);
    } else if (lastSlideMessage) {
      slideImageUrl = getSlideUrl(lastSlideMessage);
    }
  }

  onMount(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateMobileSlidePreference = () => {
      const nextPreference = mediaQuery.matches;
      if (prefersMobileSlides !== nextPreference) {
        prefersMobileSlides = nextPreference;
        updateSlideImage();
      }
    };

    prefersMobileSlides = mediaQuery.matches;
    updateSlideImage();
    mediaQuery.addEventListener('change', updateMobileSlidePreference);

    return () => {
      mediaQuery.removeEventListener('change', updateMobileSlidePreference);
    };
  });
  
  // ClassroomPage: Send chat message to the IVS Chat room (the room echoes it back via the message listener)
  async function sendChatMessage() {
    const text = chatMessage.trim();
    if (!text || !chatRoom || chatStatus !== 'connected') return;

    chatMessage = '';
    try {
      const { SendMessageRequest } = await import('amazon-ivs-chat-messaging');
      await chatRoom.sendMessage(new SendMessageRequest(text));
    } catch {
      addChatMessage('System', 'Message failed to send.');
    }
  }
  
  // ClassroomPage: Add message to chat display
  function addChatMessage(user: string, message: string, id = crypto.randomUUID(), timestamp = new Date()) {
    chatMessages = [...chatMessages, { id, user, message, timestamp }];
    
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
    } catch {
      // Failed to submit quiz
    }
  }
  
  // ClassroomPage: Handle Enter key in chat input
  function handleChatKeypress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      sendChatMessage();
    }
  }
  
  // ClassroomPage: Track if video has been initialized
  let videoInitialized = $state(false);

  // ClassroomPage: Initialize video player when videoEl and playback URL are ready
  $effect(() => {
    const playbackUrl = getSessionPlaybackUrl();
    
    if (videoEl && playbackUrl && !videoInitialized) {
      videoInitialized = true;
      if (hlsPlayer) {
        hlsPlayer.destroy();
        hlsPlayer = null;
      }
      
      // ClassroomPage: Set up HLS video player
      // Safari/iOS can play HLS natively
      if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
        videoEl.src = playbackUrl;
        videoEl.play().catch(() => {});
      } 
      // Other browsers need HLS.js
      else if (typeof Hls !== 'undefined' && Hls.isSupported()) {
        const hls = new Hls();
        hlsPlayer = hls;
        hls.loadSource(playbackUrl);
        hls.attachMedia(videoEl);
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          videoEl?.play().catch(() => {});
        });
        hls.on(Hls.Events.ERROR, () => {
          // HLS streaming error
        });
      } else {
        // Retry after HLS.js loads
        setTimeout(() => {
          videoInitialized = false;
        }, 1000);
      }
    }
  });
  
  // ClassroomPage: Cleanup on component destroy
  onDestroy(() => {
    if (slideSocket) slideSocket.close();
    if (hlsPlayer) hlsPlayer.destroy();
    if (chatRoom) chatRoom.disconnect();
  });
</script>

<svelte:head>
  <title>{data.title}</title>
  <script src="https://cdn.jsdelivr.net/npm/hls.js@latest"></script>
</svelte:head>

<!-- ClassroomPage: Error state -->
{#if error}
  <section class="site-wrap py-8 md:py-10">
    <div class="mx-auto max-w-xl section-card p-6 text-center md:p-10">
      <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-red-50 text-2xl text-brand-red">
        <i class="fas fa-triangle-exclamation"></i>
      </div>
      <h1 class="mt-5 text-4xl leading-none font-extrabold">Unable To Load Classroom</h1>
      <p class="mt-3 text-sm leading-6 text-slate-600">{error}</p>
      <a href="/stream" class="btn-primary mt-6 w-full sm:w-auto">Return To Stream</a>
    </div>
  </section>
{:else if !sessionData}
  <!-- ClassroomPage: Loading state -->
  <section class="site-wrap py-8 md:py-10">
    <div class="mx-auto max-w-xl section-card p-6 text-center md:p-10">
      <div class="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-brand-red" role="status"></div>
      <h1 class="mt-5 text-4xl leading-none font-extrabold">Loading Classroom</h1>
      <p class="mt-3 text-sm leading-6 text-slate-600">Please wait while we prepare your session.</p>
    </div>
  </section>
{:else}
  <!-- ClassroomPage: Main classroom interface -->
  <div class="site-wrap py-4 md:py-6">
    <!-- ClassroomPage: Connection status indicator -->
    <div class="connection-status" class:status-connected={isConnected} class:status-disconnected={!isConnected}>
      {isConnected ? 'Connected' : 'Disconnected'}
    </div>

    <!-- ClassroomPage: Session header -->
    <div class="mb-4 rounded-lg border border-black bg-brand-black p-4 text-white shadow-[0_18px_40px_rgba(17,18,20,0.16)] md:p-5">
      <p class="font-display text-xs font-bold tracking-[0.16em] text-brand-red-bright uppercase">
        Live Classroom
      </p>
      <h1 class="mt-2 text-3xl leading-none font-extrabold text-white md:text-5xl">{sessionData.session?.title || 'Classroom'}</h1>
      <p class="mt-2 text-sm leading-6 text-stone-300">
        {sessionData.session?.class_name} <span class="text-stone-500">/</span> Instructor: {sessionData.session?.instructor}
        {#if data.isDev}
          <span class="ml-2 rounded-sm bg-brand-red px-2 py-1 text-xs font-bold tracking-[0.1em] text-white uppercase">Development Mode</span>
        {/if}
      </p>
    </div>


    <!-- ClassroomPage: Top row - Video and Slides -->
    <div class="grid gap-4 lg:grid-cols-2">
      <!-- ClassroomPage: Video stream (top left) -->
      <section class="section-card">
        <div class="border-b border-slate-200 bg-white px-4 py-3">
          <h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-video mr-2 text-brand-red"></i>Instructor Video</h2>
        </div>
        <div class="video-container">
          <!-- svelte-ignore a11y_media_has_caption -->
          <video 
            bind:this={videoEl} 
            autoplay 
            playsinline 
            controls
            class="w-100 h-100"
          ></video>
          {#if !getSessionPlaybackUrl()}
            <div class="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white">
              <div class="mb-3 h-9 w-9 animate-spin rounded-full border-4 border-white/20 border-t-brand-red-bright" role="status"></div>
              <div class="text-sm font-semibold">Waiting for instructor video...</div>
            </div>
          {/if}
        </div>
      </section>
      
      <!-- ClassroomPage: Slides display (top right) -->
      <section class="section-card">
        <div class="border-b border-slate-200 bg-white px-4 py-3">
          <h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-file-powerpoint mr-2 text-brand-red"></i>Training Slides</h2>
        </div>
        <div class="slide-container">
          {#if slideImageUrl}
            <img src={slideImageUrl} alt="Training Slide {currentSlide + 1}" />
            <div class="slide-info">
              {currentSlide + 1} / {totalSlides}
            </div>
          {:else}
            <div class="text-center text-slate-500">
              <i class="fas fa-file-powerpoint text-3xl"></i>
              <div class="mt-2 text-sm font-semibold">Waiting for slides...</div>
            </div>
          {/if}
        </div>
      </section>
    </div>

    <!-- ClassroomPage: Bottom row - Chat and Quiz -->
    <div class="mt-4 grid gap-4 lg:grid-cols-2">
      <!-- ClassroomPage: Chat functionality (bottom left) -->
      <section class="section-card">
        <div class="border-b border-slate-200 bg-white px-4 py-3">
          <h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-comments mr-2 text-brand-red"></i>Class Chat</h2>
        </div>
        <div class="chat-container">
          <!-- ClassroomPage: Chat messages display -->
          <div class="chat-messages" id="chat-messages">
            {#each chatMessages as message (message.id)}
              <div class="chat-message">
                <strong>{message.user}:</strong> {message.message}
                <small class="mt-1 block text-xs text-slate-500">
                  {message.timestamp.toLocaleTimeString()}
                </small>
              </div>
            {/each}
            
            <!-- ClassroomPage (connectToChat): chat connection state -->
            {#if chatStatus === 'unavailable'}
              <div class="mt-3 text-center text-sm text-slate-500">Chat is not available for this session.</div>
            {:else if chatStatus === 'connecting'}
              <div class="mt-3 text-center text-sm text-slate-500">Connecting to class chat...</div>
            {:else if chatStatus === 'disconnected'}
              <div class="mt-3 text-center text-sm text-brand-red">Chat disconnected.</div>
            {:else if chatMessages.length === 0}
              <div class="mt-3 text-center text-sm text-slate-500">
                No messages yet. Start the conversation!
              </div>
            {/if}
          </div>
          
          <!-- ClassroomPage (sendChatMessage): Chat input area -->
          <div class="chat-input">
            <div class="flex gap-2">
              <input 
                type="text" 
                class="field-input min-h-11 flex-1 py-2" 
                placeholder="Type a message..."
                bind:value={chatMessage}
                onkeypress={handleChatKeypress}
                maxlength="500"
                disabled={chatStatus !== 'connected'}
              />
              <button 
                class="btn-primary min-h-11 px-4" 
                type="button"
                onclick={sendChatMessage}
                disabled={!chatMessage.trim() || chatStatus !== 'connected'}
                aria-label="Send message"
              >
                <i class="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
      
      <!-- ClassroomPage: Quiz section (bottom right) -->
      <section class="section-card">
        <div class="border-b border-slate-200 bg-white px-4 py-3">
          <h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-clipboard-check mr-2 text-brand-red"></i>Quiz & Activities</h2>
        </div>
        <div class="quiz-container">
          {#if currentQuiz && !showQuizResults}
            <!-- ClassroomPage: Active quiz display -->
            <div class="quiz-active">
              <h3 class="mb-3 text-2xl leading-none font-extrabold">{currentQuiz.title}</h3>
              
              {#each currentQuiz.questions as question, index}
                <div class="mb-3">
                  <p class="text-sm font-semibold text-slate-800">{index + 1}. {question.text}</p>
                  
                  {#if question.type === 'multiple-choice'}
                    {#each question.options as option, optIndex}
                      <div class="mt-2 flex items-center gap-2">
                        <input 
                          class="text-brand-red focus:ring-brand-red/20 h-4 w-4 border-slate-300" 
                          type="radio" 
                          name="question_{question.id}"
                          id="option_{question.id}_{optIndex}"
                          value={option}
                          onchange={() => submitQuizAnswer(question.id, option)}
                        />
                        <label class="text-sm text-slate-700" for="option_{question.id}_{optIndex}">
                          {option}
                        </label>
                      </div>
                    {/each}
                  {/if}
                </div>
              {/each}
              
              <button 
                class="btn-primary mt-3 w-full"
                onclick={submitQuiz}
                disabled={Object.keys(quizAnswers).length < currentQuiz.questions.length}
              >
                Submit Quiz
              </button>
            </div>
          {:else if showQuizResults}
            <!-- ClassroomPage: Quiz results display -->
            <div class="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-center text-emerald-800">
              <i class="fas fa-circle-check text-3xl"></i>
              <h3 class="mt-3 text-2xl leading-none font-extrabold">Quiz Submitted</h3>
              <p class="mt-2 text-sm">Your answers have been recorded.</p>
            </div>
          {:else}
            <!-- ClassroomPage: No active quiz -->
            <div class="text-center text-slate-500">
              <i class="fas fa-clipboard-check text-3xl"></i>
              <div class="mt-2 text-sm font-semibold">No quiz available</div>
              <small class="mt-1 block">Quizzes will appear here during the session</small>
            </div>
          {/if}
        </div>
      </section>
    </div>
  </div>
{/if}

<style>
  .video-container {
    background: #000;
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
    background: #f3f4f6;
    min-height: 220px;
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
    background: #fff;
    height: 320px;
    display: flex;
    flex-direction: column;
  }
  
  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 1rem;
    background: #f3f4f6;
  }
  
  .chat-message {
    margin-bottom: 0.75rem;
    padding: 0.75rem;
    background: #fff;
    border: 1px solid #d7dbe0;
    border-radius: 6px;
    font-size: 0.875rem;
  }
  
  .chat-message strong {
    color: #111214;
  }
  
  .chat-input {
    border-top: 1px solid #d7dbe0;
    padding: 0.75rem;
  }
  
  .quiz-container {
    background: #fff;
    padding: 1rem;
    height: 320px;
    overflow-y: auto;
  }
  
  .connection-status {
    position: fixed;
    top: 10px;
    right: 10px;
    z-index: 50;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  
  .status-connected {
    background: #ecfdf5;
    color: #065f46;
    border: 1px solid #a7f3d0;
  }
  
  .status-disconnected {
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fecaca;
  }
  
  @media (max-width: 768px) {
    .chat-container,
    .quiz-container {
      height: 280px;
    }
  }
</style>
