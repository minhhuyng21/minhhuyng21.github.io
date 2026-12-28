document.addEventListener("DOMContentLoaded", () => {
    // Tự động cập nhật năm hiện tại cho footer
    const yearSpan = document.getElementById('copyright-year');
    if (yearSpan) {
        yearSpan.textContent = `© ${new Date().getFullYear()}`;
    }

    // Console thông báo chào mừng thân thiện
    console.log("Welcome to Nguyen Minh Huy's Portfolio! 👋");
});


// 1. Kho dữ liệu chi tiết của các projects
const projectsData = {
    // ── Thay nguyên object "project-1" trong projectsData (main.js) bằng bản này ──
// Khối HTML trong `content` chính là khối được dùng lại y hệt trong project1.html
// (chỉ khác: project1.html có thêm nav/eyebrow/title/footer bao quanh nó).

    // ── Thay nguyên object "project-1" trong projectsData (main.js) bằng bản này ──
// Khối HTML trong `content` được dùng lại y hệt trong project1.html

"project-smarthome": {
    icon: '<img src="assets/icons/lvgl.svg" alt="">',
    title: "ESPScreen: Smart Home Touchscreen",
    tags: ["C / C++", "ESP32-S3", "ESP-NOW", "LVGL", "HomeKit", "ESPHome"],
    fullPageUrl: "project_smarthome.html",
    content: `
  <p class="pd-lede">
    A small touchscreen that controls the lights at home. It talks directly to a relay
    behind the wall switch and stays in sync with Apple Home.
  </p>
  <div class="pd-media">
    <img src="assets/smarthome/home.webp" width="480" height="320" alt="ESPScreen home screen with two lights">
  </div>
  <div class="pd-h3">Highlights</div>
  <ul class="pd-list">
    <li><b>Three ways to switch:</b> the touchscreen, Apple Home, or the button on the relay.</li>
    <li><b>Confirmed state:</b> if the relay does not answer within one second, the screen goes back to the previous state.</li>
    <li><b>No vendor cloud:</b> the screen and the relays communicate over ESP-NOW.</li>
  </ul>
  <div class="pd-cta">
    <a href="project_smarthome.html" class="btn-p">View full page →</a>
    <a href="https://github.com/minhhuyng21/smarthome-system" class="btn-s" target="_blank" rel="noopener noreferrer">GitHub</a>
  </div>`},

"project-esp32mqtt": {
    icon: '<img src="assets/icons/mqtt.svg" alt="">',
    title: "ESP32 MQTT Web Control",
    tags: ["ESP32", "ESP-IDF", "MQTT", "Python", "Flask"],
    fullPageUrl: "project_esp32mqtt.html",
    content: `
  <p class="pd-lede">
    A DIY smart plug prototype. A web page sends a command through an MQTT broker,
    and an ESP32 switches the relay for a lamp.
  </p>
  <div class="pd-media">
    <img src="assets/esp32-mqtt/ui.webp" width="1400" height="943" alt="Web dashboard with light controls">
  </div>
  <div class="pd-h3">Highlights</div>
  <ul class="pd-list">
    <li><b>Full chain:</b> firmware in C, a Flask web app, a cloud broker, and the circuit.</li>
    <li><b>Real device state:</b> the page shows what the ESP32 reports, not just what was sent.</li>
    <li><b>Protected:</b> MQTT runs over TLS, and only users who enter the password can send commands.</li>
  </ul>
  <div class="pd-cta">
    <a href="project_esp32mqtt.html" class="btn-p">View full page →</a>
    <a href="https://github.com/minhhuyng21/esp32-mqtt-web-control" class="btn-s" target="_blank" rel="noopener noreferrer">GitHub</a>
  </div>`},

"project-aic": {
    icon: '<img src="assets/aic/aic.png">',
    title: "Multimodal Video Retrieval System",
    tags: ["Python", "PyTorch", "CLIP", "PaddleOCR", "FAISS", "Gradio"],
    fullPageUrl: "project_aic.html",

    content:`
  <p class="pd-lede">
    A multimodal search engine for retrieving relevant frames from a
    <b>300GB corpus of news and event footage</b> using visual content,
    on-screen text, and spoken content.
  </p>

  <div class="pd-stats">
    <div class="pd-stat">
      <b>300GB</b>
      <span>video corpus</span>
    </div>
    <div class="pd-stat">
      <b>175K+</b>
      <span>indexed keyframes</span>
    </div>
    <div class="pd-stat">
      <b>&lt;1s</b>
      <span>query latency</span>
    </div>
    <div class="pd-stat">
      <b>4</b>
      <span>vision models explored</span>
    </div>
  </div>

  <div class="pd-h3">Problem</div>

  <p class="pd-lede">
    Large news and event video collections contain information across
    multiple modalities: what appears visually, what is written on screen,
    and what is being said.
  </p>

  <p class="pd-lede">
    Searching through hundreds of thousands of frames using only one signal
    can therefore miss relevant content. Our goal was to build a retrieval
    system that could search the corpus using visual, textual, and
    spoken-content queries.
  </p>

  <div class="pd-h3">Approach</div>

  <p class="pd-lede">
    Our team built a multimodal retrieval pipeline with separate processing
    stages for visual content, on-screen text, and spoken content, combined
    through a unified search interface.
  </p>

  <div class="pd-media">
    <!-- Architecture diagram -->
  </div>

  <div class="pd-h3">System Architecture</div>

  <ul class="pd-list">
    <li>
      <b>Keyframe extraction</b> — converted the source videos into
      representative frames for indexing and retrieval.
    </li>

    <li>
      <b>Visual retrieval</b> — generated image embeddings using
      <code>SigLIP2</code>, <code>CLIP</code>, <code>FG-CLIP</code>,
      and <code>LAION-CLIP</code>.
    </li>

    <li>
      <b>OCR retrieval</b> — extracted on-screen text from frames with
      <code>PaddleOCR</code> to support text-based search.
    </li>

    <li>
      <b>Spoken-content retrieval</b> — used available YouTube subtitles
      and <code>Whisper</code> to obtain searchable spoken content.
    </li>

    <li>
      <b>Vector search</b> — used <code>FAISS</code> for
      approximate nearest-neighbor retrieval over image embeddings.
    </li>

    <li>
      <b>Dataset analysis</b> — used <code>FiftyOne</code> to inspect
      the dataset and analyze retrieval results.
    </li>

    <li>
      <b>Interface</b> — exposed the retrieval pipeline through
      <code>Gradio</code>.
    </li>
  </ul>

  <div class="pd-h3">Technical Challenges</div>

  <ul class="pd-list">
    <li>
      <b>Large-scale indexing:</b>
      processing a 300GB corpus required separating keyframe extraction,
      embedding generation, OCR, and indexing into independent stages.
    </li>

    <li>
      <b>Limited compute resources:</b>
      embedding and other expensive preprocessing tasks had to be distributed
      across remote GPU resources and interruptible Kaggle sessions.
    </li>

    <li>
      <b>Device limitation:</b>
      our team laptops lacked sufficient compute for local processing,
      so heavy workloads were offloaded to a rented GPU server, accessed
      remotely via SSH and exposed through <code>Cloudflare</code>.
    </li>

    <li>
      <b>Multimodal retrieval:</b>
      visual similarity, OCR matching, and spoken content represent
      different forms of relevance, requiring separate retrieval paths.
    </li>

    <li>
      <b>Resumable processing:</b>
      remote GPU sessions could be interrupted, so intermediate outputs
      had to be checkpointed to avoid repeating expensive computations.
    </li>
  </ul>

  <div class="pd-h3">Engineering Decisions</div>

  <p class="pd-lede">
    <b>Why multiple vision models?</b>
  </p>

  <p class="pd-lede">
    As part of the competition, our team explored multiple vision-language
    models in parallel. Each team member worked with a different model,
    allowing us to compare their retrieval behavior on the same dataset:
    <code>SigLIP2</code>, <code>CLIP</code>, <code>FG-CLIP</code>,
    and <code>LAION-CLIP</code>.
  </p>

  <p class="pd-lede">
    <b>Why FAISS?</b>
  </p>

  <p class="pd-lede">
    The indexed embeddings required efficient nearest-neighbor search over
    a large vector collection. <code>FAISS</code> provided approximate
    vector retrieval without introducing a separate vector database,
    keeping the deployment lightweight.
  </p>

  <div class="pd-h3">Results</div>

  <p class="pd-lede">
    The resulting system supports retrieval across visual content,
    on-screen text, and spoken content over the indexed video corpus,
    with the current implementation achieving sub-second query latency.
  </p>

  <div class="pd-media">
    <!-- Retrieval result screenshot / GIF -->
  </div>

  <div class="pd-h3">UI Demo</div>

  <p class="pd-lede">
    The interactive demo is temporarily unavailable while we fix a
    technical issue. We're working on a fix and will have it back soon.
    Thanks for your patience.
  </p>

  <div class="pd-media">
    <!-- UI screenshot / demo video -->
  </div>

  <div class="pd-h3">What I Built</div>

  <ul class="pd-list">
    <li>
      End-to-end keyframe extraction and indexing pipeline.
    </li>

    <li>
      Visual embedding pipelines for multiple vision-language models.
    </li>

    <li>
      GPU-based OCR processing pipeline with <code>PaddleOCR</code>.
    </li>

    <li>
      FAISS-based approximate nearest-neighbor retrieval system.
    </li>

    <li>
      Spoken-content indexing using subtitles and <code>Whisper</code>.
    </li>

    <li>
      Interactive retrieval interface using <code>Gradio</code>.
    </li>

    <li>
      Dataset inspection and retrieval-result analysis using
      <code>FiftyOne</code>.
    </li>

    <li>
      Checkpointing and resumable processing for remote GPU environments.
    </li>
  </ul>

  <div class="pd-h3">Tech Stack</div>

  <table class="pd-table">
    <tr>
      <th>Layer</th>
      <th>Tools</th>
    </tr>

    <tr>
      <td>Vision models</td>
      <td>SigLIP2, CLIP, FG-CLIP, LAION-CLIP</td>
    </tr>

    <tr>
      <td>Retrieval</td>
      <td>FAISS</td>
    </tr>

    <tr>
      <td>OCR</td>
      <td>PaddleOCR</td>
    </tr>

    <tr>
      <td>Spoken content</td>
      <td>Whisper, YouTube subtitles</td>
    </tr>

    <tr>
      <td>Interface</td>
      <td>Gradio</td>
    </tr>

    <tr>
      <td>Dataset analysis</td>
      <td>FiftyOne</td>
    </tr>

    <tr>
      <td>ML tooling</td>
      <td>Hugging Face</td>
    </tr>

    <tr>
      <td>Compute</td>
      <td>Remote GPU via SSH, Kaggle GPU</td>
    </tr>

    <tr>
      <td>Deployment</td>
      <td>Cloudflare</td>
    </tr>
  </table>

  <div class="pd-note">
    <strong>Competition-driven engineering:</strong>
    the project was developed under limited compute resources and
    interruptible remote environments. This required distributing
    expensive preprocessing, checkpointing intermediate results,
    and deploying the application remotely so team members could use it
    without requiring high-end hardware locally.
  </div>

  <div class="pd-cta">
    <a href="project_aic.html" class="btn-p">
      View full case study →
    </a>
  </div>
`
},
  "project-emotion": {
    icon: '<img src="assets/icons/emotion.svg" alt="">',
    title: "Facial Emotion Analysis for Lesson Quality Evaluation",
    tags: ["Python", "HSEmotion", "OpenCV", "Matplotlib", "AutoGen"],
    fullPageUrl: "project_emotion.html",
    content: `
      <p class="pd-lede">
        A real-time computer vision system that analyzes students' facial expressions
        to estimate engagement and support evaluation of lesson quality.
      </p>

      <div class="pd-stats">
        <div class="pd-stat"><b>3–6</b><span>FPS observed</span></div>
        <div class="pd-stat"><b>4–5</b><span>FPS typical</span></div>
        <div class="pd-stat"><b>6</b><span>test expressions</span></div>
        <div class="pd-stat"><b>4</b><span>core components</span></div>
      </div>

      <div class="pd-h3">Problem</div>

      <p class="pd-lede">
        Traditional approaches to evaluating a lesson often rely on tests or subjective
        feedback, which may not fully capture students' reactions during the learning process.
        This project explores whether facial-expression analysis can provide an additional
        signal for understanding how students respond to a lesson.
      </p>

      <div class="pd-h3">Approach</div>

      <p class="pd-lede">
        I built a computer vision pipeline that captures facial expressions in real time,
        aggregates emotion data over time, visualizes the results, and uses an AI agent
        to generate an automated analysis report.
      </p>

      <div class="pd-media">
        <!-- Architecture diagram -->
      </div>

      <div class="pd-h3">System Architecture</div>

      <ul class="pd-list">
        <li>
          <b>Face detection:</b>
          detects students' faces from a live camera stream.
        </li>

        <li>
          <b>Emotion recognition:</b>
          classifies facial expressions using the
          <code>enet_b0_8_best_afew</code> model from <code>HSEmotion</code>.
        </li>

        <li>
          <b>Data collection:</b>
          records detected emotions and aggregates them over time for further analysis.
        </li>

        <li>
          <b>Visualization:</b>
          converts the collected data into bar, pie, and heatmap charts using
          <code>Matplotlib</code>.
        </li>

        <li>
          <b>Automated analysis:</b>
          uses <code>AutoGen</code> to analyze the collected statistics
          and generate a textual evaluation report.
        </li>

        <li>
          <b>Real-time interface:</b>
          uses <code>OpenCV</code> to capture the webcam stream and display
          detection results directly on the video feed.
        </li>
      </ul>

      <div class="pd-h3">Research &amp; Model Selection</div>

      <p class="pd-lede">
        I compared two approaches to facial-expression recognition: a simpler detection-based
        approach and a multi-stage approach involving face detection, facial landmarks,
        and emotion recognition. The more advanced approach provides richer facial information
        at the cost of additional computation.
      </p>

      <p class="pd-lede">
        For this project, models from <code>DeepFace</code>, <code>HSEmotion</code>,
        <code>FaceTorch</code>, and Hugging Face were investigated with a focus on the
        trade-off between recognition quality and real-time performance.
      </p>

      <p class="pd-lede">
        <b>Selected model:</b>
        <code>enet_b0_8_best_afew</code> from <code>HSEmotion</code>,
        chosen for its balance between recognition performance and inference speed
        in real-time use.
      </p>

      <div class="pd-h3">Technical Challenges</div>

      <ul class="pd-list">
        <li>
          <b>Real-time processing:</b>
          emotion recognition must keep up with the incoming webcam stream
          while maintaining usable frame rates.
        </li>

        <li>
          <b>Multiple processing stages:</b>
          face detection, emotion recognition, data aggregation, visualization,
          and reporting form a pipeline where upstream processing can affect
          overall responsiveness.
        </li>

        <li>
          <b>From raw predictions to useful analysis:</b>
          individual emotion predictions are noisy signals, so the system aggregates
          observations over time before producing higher-level visualizations and analysis.
        </li>
      </ul>

      <div class="pd-h3">Engineering Decisions</div>

      <p class="pd-lede">
        <b>Why HSEmotion?</b>
        The project prioritized a practical balance between recognition quality
        and real-time inference speed. HSEmotion was selected after comparing
        several available facial-expression recognition approaches.
      </p>

      <p class="pd-lede">
        <b>Why real-time processing?</b>
        Real-time feedback allows the system to observe changes in students'
        expressions throughout a lesson instead of relying only on a final
        questionnaire or assessment.
      </p>

      <p class="pd-lede">
        <b>Why aggregate the predictions?</b>
        Individual frame-level predictions provide limited information about
        the overall lesson. Aggregating emotion observations over time makes it
        possible to visualize changes in emotional state and identify periods
        that may require further analysis.
      </p>

      <div class="pd-h3">Data Visualization</div>

      <p class="pd-lede">
        The system summarizes detected emotions using three visualization formats:
        bar charts, pie charts, and heatmaps. These visualizations make it easier
        to inspect the distribution of emotions and observe how emotional states
        change over time.
      </p>

      <div class="pd-media pd-visual-grid">
        <figure>
          <img src="assets/emotion/bar.png" alt="Emotion distribution bar chart">
          <figcaption>Emotion distribution</figcaption>
        </figure>

        <figure>
          <img src="assets/emotion/pie.png" alt="Emotion distribution pie chart">
          <figcaption>Emotion proportions</figcaption>
        </figure>

        <figure>
          <img src="assets/emotion/heat.png" alt="Emotion heatmap over time">
          <figcaption>Emotion changes over time</figcaption>
        </figure>
      </div>

      <div class="pd-h3">Automated Analysis</div>

      <p class="pd-lede">
        After the emotion data is collected and visualized, an
        <code>AutoGen</code>-based AI agent analyzes the resulting statistics
        and generates a textual report for the user.
      </p>

      <div class="pd-media">
        <img
          src="assets/emotion/agent.png"
          alt="AI-generated emotion analysis report"
        >
      </div>

      <div class="pd-h3">What I Built</div>

      <ul class="pd-list">
        <li>
          Real-time webcam-based facial-expression detection pipeline.
        </li>

        <li>
          Emotion recognition using the HSEmotion
          <code>enet_b0_8_best_afew</code> model.
        </li>

        <li>
          Emotion data collection and temporal aggregation pipeline.
        </li>

        <li>
          Real-time visualization of predictions with OpenCV.
        </li>

        <li>
          Statistical visualization using Matplotlib.
        </li>

        <li>
          Automated analysis and report generation using AutoGen.
        </li>

        <li>
          PDF-based output containing the aggregated analysis results.
        </li>
      </ul>

      <div class="pd-h3">Constraints</div>

      <p class="pd-lede">
        The system currently performs emotion recognition directly from a real-time
        camera stream. Increasing the number of people in the scene increases
        the processing load and can reduce responsiveness.
      </p>

      <div class="pd-note">
        <strong>Current trade-off:</strong>
        real-time inference provides immediate feedback, but processing multiple
        faces simultaneously can reduce throughput.
      </div>

      <div class="pd-h3">Limitations</div>

      <ul class="pd-list">
        <li>
          Current evaluation is based on a limited controlled test set;
          broader validation is still needed.
        </li>

        <li>
          Real-time performance decreases as the number of simultaneously
          detected students increases.
        </li>

        <li>
          Facial-expression recognition alone cannot fully determine whether
          a student understands or is engaged with the lesson.
        </li>
      </ul>

      <div class="pd-h3">Future Work</div>

      <ul class="pd-list">
        <li>
          Use facial landmarks and FACS Action Units to capture more fine-grained
          facial behavior beyond basic emotion labels.
        </li>

        <li>
          Add gaze tracking and face-pose estimation to detect possible loss of attention.
        </li>

        <li>
          Introduce identity recognition to associate observations with individual
          students in a controlled environment.
        </li>

        <li>
          Use accumulated lesson data to identify periods of low engagement
          and automatically suggest improvements to teaching content.
        </li>

        <li>
          Parallelize face detection and emotion recognition to reduce
          end-to-end processing latency.
        </li>

        <li>
          Explore asynchronous post-lesson analysis as an alternative
          when real-time processing is not required.
        </li>
      </ul>

      <div class="pd-h3">Tech Stack</div>

      <table class="pd-table">
        <tr>
          <th>Layer</th>
          <th>Tools</th>
        </tr>

        <tr>
          <td>Face &amp; emotion recognition</td>
          <td>HSEmotion</td>
        </tr>

        <tr>
          <td>Video processing</td>
          <td>OpenCV</td>
        </tr>

        <tr>
          <td>Visualization</td>
          <td>Matplotlib</td>
        </tr>

        <tr>
          <td>AI analysis</td>
          <td>AutoGen</td>
        </tr>

        <tr>
          <td>Interface</td>
          <td>Streamlit</td>
        </tr>

        <tr>
          <td>Language</td>
          <td>Python</td>
        </tr>
      </table>

      <div class="pd-cta">
        <a
          href="https://github.com/minhhuyng21/Facial-emotion-recognition"
          class="btn-p"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>
    `
},
"project-chatbot": {
    icon: '🤖',
    title: "Virtual Information Assistant",
    tags: ["Python", "Streamlit", "Langchain", "SQL", "Faiss"],
    fullPageUrl: "project_chatbot.html",
    content: `
  <p class="pd-lede">
    A retrieval-augmented assistant for searching and managing school and
    organizational information across documents, websites, and structured databases.
  </p>

  <div class="pd-stats">
    <div class="pd-stat">
      <b>60</b>
      <span>survey participants</span>
    </div>

    <div class="pd-stat">
      <b>2</b>
      <span>retrieval paths</span>
    </div>

    <div class="pd-stat">
      <b>&lt;10s</b>
      <span>hard-query response</span>
    </div>

    <div class="pd-stat">
      <b>2</b>
      <span>team members</span>
    </div>
  </div>

  <div class="pd-h3">Problem</div>

  <p class="pd-lede">
    School and organizational information is often distributed across PDFs,
    spreadsheets, documents, websites, and relational tables. Finding the right
    information can require switching between systems and manually identifying
    where the answer is stored.
  </p>

  <p class="pd-lede">
    The research question was:
    <b>
      How can an automated chatbot help schools and organizations
      retrieve and manage information more efficiently than traditional methods?
    </b>
  </p>

  <div class="pd-h3">Research &amp; Motivation</div>

  <p class="pd-lede">
    We surveyed <b>60 participants</b>, primarily students, teachers, and
    school-related users in Ho Chi Minh City, alongside participants from
    companies and organizations. The survey indicated substantial demand for
    finding and managing information, while difficulties in information
    retrieval and management were also common.
  </p>

  <div class="pd-visual-grid">
    <figure>
      <img
        src="assets/assistant/survey-participants.png"
        alt="Survey participant distribution"
      >
      <figcaption>Survey participants</figcaption>
    </figure>

    <figure>
      <img
        src="assets/assistant/survey-companies.png"
        alt="Survey organization distribution"
      >
      <figcaption>Participating organizations</figcaption>
    </figure>

    <figure>
      <img
        src="assets/assistant/survey-needs.png"
        alt="Survey results about information needs"
      >
      <figcaption>Information needs reported by participants</figcaption>
    </figure>
  </div>

  <div class="pd-note">
    <strong>Research takeaway:</strong>
    the survey supported the need for a unified interface that can search across
    different information sources rather than relying on one storage format.
  </div>

  <div class="pd-h3">Approach</div>

  <p class="pd-lede">
    The system was designed around two complementary retrieval paths.
    Unstructured text and web content are processed through a RAG pipeline,
    while structured data such as timetables is queried through a SQL agent.
  </p>

  <div class="pd-media">
    <img
      src="assets/assistant/architecture.png"
      alt="Virtual information assistant system architecture"
    >
  </div>

  <div class="pd-h3">Data Pipeline</div>

  <ul class="pd-list">
    <li>
      <b>Documents:</b>
      PDF, CSV/Excel, and DOC content is loaded and normalized with
      LangChain document loaders.
    </li>

    <li>
      <b>Web data:</b>
      school websites are collected with <code>Requests</code>
      and parsed with <code>BeautifulSoup</code>.
    </li>

    <li>
      <b>Structured data:</b>
      tables such as timetables are converted and stored in a relational
      SQL database for direct querying.
    </li>
  </ul>

  <div class="pd-h3">RAG Pipeline</div>

  <p class="pd-lede">
    Text and web content are split into smaller chunks with
    <code>RecursiveCharacterTextSplitter</code>, converted into vector
    embeddings, and indexed with <code>FAISS</code> for semantic retrieval.
  </p>

  <div class="pd-media">
    <img
      src="assets/assistant/rag-flow.jpg"
      alt="Retrieval-augmented generation pipeline"
    >
  </div>

  <div class="pd-media">
    <img
      src="assets/assistant/embeddings.png"
      alt="Text to embedding representation"
    >
  </div>

  <div class="pd-h3">Structured Data &amp; SQL Agent</div>

  <p class="pd-lede">
    Structured information is stored in SQLite and queried through LangChain's
    SQL tooling. A SQL agent converts natural-language questions into SQL queries,
    executes them, and returns the relevant records.
  </p>

  <div class="pd-media">
    <img
      src="assets/assistant/sql-agent.png"
      alt="SQL agent workflow"
    >
  </div>

  <div class="pd-h3">Hybrid Query Routing</div>

  <p class="pd-lede">
    The prototype separates questions that require structured database access
    from those that can be answered through documents and web data. Timetable-related
    questions were routed to the SQL agent, while other questions were handled
    through the text and web retrieval path.
  </p>

  <div class="pd-h3">Model &amp; Framework Selection</div>

  <p class="pd-lede">
    We compared <code>Llama3-8B-8192</code> and <code>GPT-4o</code> during development.
    Both performed well on simpler tasks, while GPT-4o was selected for the project
    because it performed better on more complex search and question-answering tasks
    over mixed information.
  </p>

  <p class="pd-lede">
    <code>LangChain</code> was used as the orchestration layer for retrieval,
    embeddings, prompts, and SQL interaction, while <code>Streamlit</code>
    provided the interactive web interface.
  </p>

  <div class="pd-media">
    <img
      src="assets/assistant/langchain.png"
      alt="LangChain components used in the project"
    >
  </div>

  <div class="pd-h3">Engineering Decisions</div>

  <p class="pd-lede">
    <b>Why combine RAG and SQL?</b>
    Documents and web pages are naturally suited to semantic retrieval,
    while highly structured information such as schedules is better represented
    and queried as relational data. Separating the two paths keeps each retrieval
    method aligned with the structure of the underlying data.
  </p>

  <p class="pd-lede">
    <b>Why FAISS?</b>
    The project needed a lightweight vector index for semantic retrieval
    without introducing a larger distributed database into the prototype.
  </p>

  <p class="pd-lede">
    <b>Why Streamlit?</b>
    Streamlit allowed the prototype interface to be built directly in Python
    and connected quickly to the underlying retrieval pipeline.
  </p>

  <div class="pd-h3">System Workflow</div>

  <ol class="pd-list" style="list-style:decimal;padding-left:1.2rem;">
    <li>User submits a natural-language question.</li>
    <li>The system determines which information source is appropriate.</li>
    <li>Text and web queries are handled through semantic retrieval and RAG.</li>
    <li>Structured queries are handled through the SQL agent.</li>
    <li>The LLM generates a natural-language response from the retrieved information.</li>
  </ol>

  <div class="pd-h3">Results</div>

  <div class="pd-stats">
    <div class="pd-stat">
      <b>60</b>
      <span>survey participants</span>
    </div>

    <div class="pd-stat">
      <b>&lt;10s</b>
      <span>maximum reported response time</span>
    </div>

    <div class="pd-stat">
      <b>2</b>
      <span>data-query paths</span>
    </div>

    <div class="pd-stat">
      <b>1</b>
      <span>unified interface</span>
    </div>
  </div>

  <p class="pd-lede">
    The completed prototype provided a responsive interface and handled both
    simple and more complex information queries. The project documentation
    reports a maximum response time of around <b>10 seconds for difficult questions</b>.
  </p>

  <div class="pd-h3">UI Demo</div>

  <div class="pd-media pd-visual-grid">
    <figure>
      <img
        src="assets/assistant/ui-01.png"
        alt="Virtual assistant interface example 1"
      >
      <figcaption>General information retrieval</figcaption>
    </figure>

    <figure>
      <img
        src="assets/assistant/ui-02.png"
        alt="Virtual assistant interface example 2"
      >
      <figcaption>Question answering flow</figcaption>
    </figure>

    <figure>
      <img
        src="assets/assistant/ui-03.jpg"
        alt="Virtual assistant interface example 3"
      >
      <figcaption>School information assistant</figcaption>
    </figure>
  </div>

  <div class="pd-h3">Constraints &amp; Risks</div>

  <ul class="pd-list">
    <li>
      <b>Data privacy:</b>
      school and organizational information may contain sensitive personal
      data, so access controls and data-protection mechanisms are important
      for real-world deployment.
    </li>

    <li>
      <b>Model reliability:</b>
      the assistant needs a fallback path for questions it cannot answer
      reliably or when an external model or retrieval component fails.
    </li>

    <li>
      <b>Data quality:</b>
      retrieval quality depends on consistent preprocessing, chunking,
      embeddings, and database structure.
    </li>
  </ul>

  <div class="pd-note">
    <strong>Research scope:</strong>
    this project focused on demonstrating the architecture and feasibility
    of a unified information assistant. Production deployment would require
    stronger authentication, access control, evaluation, monitoring,
    and privacy safeguards.
  </div>

  <div class="pd-h3">Future Work</div>

  <ul class="pd-list">
    <li>Introduce multi-agent routing for specialized domains and tasks.</li>
    <li>Add account and role-based access control for sensitive information.</li>
    <li>Improve retrieval and answer quality through broader evaluation datasets.</li>
    <li>Expand from school information to enterprise, public-service, healthcare,
      and other structured information environments.</li>
    <li>Improve scalability and reliability for larger information collections.</li>
  </ul>

  <div class="pd-h3">Tech Stack</div>

  <table class="pd-table">
    <tr>
      <th>Layer</th>
      <th>Tools</th>
    </tr>

    <tr>
      <td>Language</td>
      <td>Python</td>
    </tr>

    <tr>
      <td>LLM</td>
      <td>GPT-4o</td>
    </tr>

    <tr>
      <td>RAG / orchestration</td>
      <td>LangChain</td>
    </tr>

    <tr>
      <td>Embeddings</td>
      <td>OpenAIEmbeddings · text-embedding-ada-002</td>
    </tr>

    <tr>
      <td>Vector search</td>
      <td>FAISS</td>
    </tr>

    <tr>
      <td>Web data</td>
      <td>Requests · BeautifulSoup</td>
    </tr>

    <tr>
      <td>Structured data</td>
      <td>SQLite · SQL · pandas · PdfPlumber</td>
    </tr>

    <tr>
      <td>Interface</td>
      <td>Streamlit</td>
    </tr>
  </table>

  <div class="pd-h3">Project Information</div>

  <table class="pd-table">
    <tr>
      <td>Project</td>
      <td>Virtual Assistant for Managing Information &amp; Data</td>
    </tr>

    <tr>
      <td>Authors</td>
      <td>Nguyen Minh Huy &amp; Ha Chi Dung</td>
    </tr>

    <tr>
      <td>Mentor</td>
      <td>Bui Manh Tan</td>
    </tr>

    <tr>
      <td>Institution</td>
      <td>THPT Bui Thi Xuan, District 1, Ho Chi Minh City</td>
    </tr>

    <tr>
      <td>Project Code</td>
      <td>21_1001_10</td>
    </tr>

    <tr>
      <td>Date</td>
      <td>August 2024</td>
    </tr>
  </table>

  <div class="pd-h3">References</div>

  <ul class="pd-list">
    <li>
      <a href="https://www.langchain.com/" target="_blank" rel="noopener noreferrer">
        LangChain
      </a>
    </li>

    <li>
      <a href="https://streamlit.io/" target="_blank" rel="noopener noreferrer">
        Streamlit
      </a>
    </li>

    <li>
      <a href="https://python.langchain.com/v0.1/docs/use_cases/sql/" target="_blank" rel="noopener noreferrer">
        LangChain Q&amp;A over SQL
      </a>
    </li>

    <li>
      <a href="https://github.com/RGGH/OpenAI_SQL" target="_blank" rel="noopener noreferrer">
        OpenAI_SQL
      </a>
    </li>

    <li>
      <a href="https://github.com/thangnch/MiAI_Langchain_RAG" target="_blank" rel="noopener noreferrer">
        MiAI_Langchain_RAG
      </a>
    </li>
  </ul>

  <div class="pd-cta">
    <a href="https://github.com/HaDungx/KHKT_2024-2025" class="btn-p">View on GitHub</a>
  </div>
`},
"project-yolo": {
    icon: '<img src="assets/yolo/yolo.svg" alt="">',
    title: "Bui Thi Xuan Uniform Detection",
    tags: ["Python", "YOLOv8", "OpenCV", "Jetson Nano"],
    fullPageUrl: "project_btx.html",
    content: `
  <p class="pd-lede">
    A real-time camera system that recognizes the Bui Thi Xuan High School uniform
    and greets students by voice.
  </p>
  <div class="pd-h3">Highlights</div>
  <ul class="pd-list">
    <li><b>Custom model:</b> a YOLOv8 detector trained on one class, with 94.8% mAP@50–95 on its validation set.</li>
    <li><b>Two-step check:</b> a face detector and a 5-second hold run before the uniform check.</li>
    <li><b>Physical output:</b> the result is spoken aloud and can be sent to a device over serial.</li>
  </ul>
  <div class="pd-cta">
    <a href="project_btx.html" class="btn-p">View full page →</a>
    <a href="https://github.com/minhhuyng21/btx_detect" class="btn-s" target="_blank" rel="noopener noreferrer">GitHub</a>
  </div>`},
"project-multiagent": {
    icon: '<img src="assets/icons/multi-agent.svg" alt="">',
    title: "Biology Multi-Agent System",
    tags: ["Python", "CrewAI", "AutoGen", "LangChain", "Groq"],
    fullPageUrl: "project_multiagent.html",
    content: `
  <p class="pd-lede">
    A learning project where several AI agents with different specialities answer
    the same biology question, built twice to compare two frameworks.
  </p>
  <div class="pd-h3">Two Versions</div>
  <ul class="pd-list">
    <li><b>CrewAI pipeline:</b> a molecular expert and an ecology and evolution expert
      each research the topic, then a synthesizer merges their reports.</li>
    <li><b>AutoGen group chat:</b> two experts, a curious student, and a moderator
      discuss the question and work towards a consensus.</li>
  </ul>
  <div class="pd-h3">What I Explored</div>
  <p class="pd-lede">
    How a fixed sequence of tasks differs from an open conversation between agents,
    using the same Llama 3 8B model for every role.
  </p>
  <div class="pd-cta">
    <a href="project_multiagent.html" class="btn-p">View full page →</a>
    <a href="https://github.com/minhhuyng21/Muilti-Agent" class="btn-s" target="_blank" rel="noopener noreferrer">GitHub</a>
  </div>`},
};



/* ══════════════════════════════
   MODAL PROJECT
══════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById('projectModal');
    if (!overlay) return; // Trang chi tiết không có modal

    const box       = overlay.querySelector('.modal-content');
    const closeBtn  = document.getElementById('closeModal');
    const expandBtn = document.getElementById('modalExpandBtn');
    const icon      = document.getElementById('modalIcon');
    const title     = document.getElementById('modalTitle');
    const tags      = document.getElementById('modalTags');
    const desc      = document.getElementById('modalDesc');
    let lastFocus   = null;

    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'modalTitle');
    box.tabIndex = -1;
    closeBtn.setAttribute('aria-label', 'Close');
    expandBtn.setAttribute('aria-label', 'Open full page');

    // Biến tiêu đề card thành nút để mở được bằng bàn phím
    document.querySelectorAll('.modal-trigger h3').forEach(h3 => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'card-open';
        btn.setAttribute('aria-haspopup', 'dialog');
        btn.append(...h3.childNodes);
        h3.append(btn);
    });

    const isOpen = () => overlay.classList.contains('active');

    const openModal = (id) => {
        const data = projectsData[id];
        if (!data) { console.warn(`Thiếu dữ liệu cho "${id}" trong projectsData`); return; }

        icon.innerHTML    = data.icon || '📁';
        title.textContent = data.title || '';
        desc.innerHTML    = data.content || '';
        tags.replaceChildren(...(data.tags || []).map(tag =>
            Object.assign(document.createElement('span'), { className: 'proj-tag', textContent: tag })
        ));
        expandBtn.style.display = data.fullPageUrl ? 'flex' : 'none';
        if (data.fullPageUrl) expandBtn.href = data.fullPageUrl;

        lastFocus = document.activeElement;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        box.scrollTop = 0; // luôn bắt đầu từ đầu project mới
        box.focus({ preventScroll: true });
    };

    const closeModal = () => {
        overlay.classList.remove('active');
        document.body.style.overflow = ''; // trả lại overflow gốc trong CSS
        if (lastFocus) lastFocus.focus({ preventScroll: true });
    };

    document.addEventListener('click', (e) => {
        if (e.target.closest('a')) return; // link GitHub hoạt động bình thường
        const card = e.target.closest('.modal-trigger');
        if (card) openModal(card.dataset.id);
    });
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

    document.addEventListener('keydown', (e) => {
        if (!isOpen()) return;
        if (e.key === 'Escape') { closeModal(); return; }
        if (e.key !== 'Tab') return;
        // Giữ focus bên trong modal
        const items = [...box.querySelectorAll('a[href], button')].filter(el => el.offsetParent !== null);
        const first = items[0], last = items[items.length - 1], cur = document.activeElement;
        if (e.shiftKey && (cur === first || cur === box)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById('themeToggle');
    const iconColorful = document.getElementById('icon-colorful');
    const iconLight = document.getElementById('icon-light');
    const iconDark = document.getElementById('icon-dark');
    
    // Mảng chứa thứ tự xoay vòng của Theme
    const themes = ['colorful', 'light', 'dark'];

    // Hàm cập nhật Icon hiển thị
    const updateIcon = (theme) => {
        iconColorful.style.display = theme === 'colorful' ? 'block' : 'none';
        iconLight.style.display = theme === 'light' ? 'block' : 'none';
        iconDark.style.display = theme === 'dark' ? 'block' : 'none';
    };

    // 1. Khởi tạo theme khi vừa vào web
    let currentTheme = localStorage.getItem('user-theme') || 'colorful';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateIcon(currentTheme);

    // 2. Xử lý click đổi theme với Animation lan tỏa
    if (themeBtn) {
        themeBtn.addEventListener('click', (event) => {
            // Xác định theme tiếp theo
            const currentIndex = themes.indexOf(currentTheme);
            const nextTheme = themes[(currentIndex + 1) % themes.length];

            // Lấy tọa độ chuột lúc click
            // (bấm bằng bàn phím thì không có tọa độ → lấy tâm của nút)
            const rect = themeBtn.getBoundingClientRect();
            const x = event.detail ? event.clientX : rect.left + rect.width / 2;
            const y = event.detail ? event.clientY : rect.top + rect.height / 2;

            // Tính toán bán kính lớn nhất từ điểm click để phủ kín màn hình
            const endRadius = Math.hypot(
                Math.max(x, innerWidth - x),
                Math.max(y, innerHeight - y)
            );

            // Cập nhật hàm thay đổi UI
            const switchTheme = () => {
                document.documentElement.setAttribute('data-theme', nextTheme);
                currentTheme = nextTheme;
                localStorage.setItem('user-theme', nextTheme);
                updateIcon(nextTheme);
            };

            // Nếu trình duyệt hỗ trợ View Transitions API (Chrome/Edge đời mới)
            if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                const transition = document.startViewTransition(() => {
                    switchTheme();
                });

                // Chạy hiệu ứng vòng tròn lan tỏa
                transition.ready.then(() => {
                    document.documentElement.animate(
                        {
                            clipPath: [
                                `circle(0px at ${x}px ${y}px)`,
                                `circle(${endRadius}px at ${x}px ${y}px)`
                            ],
                        },
                        {
                            duration: 500,           // Thời gian lan tỏa (ms)
                            easing: 'ease-in-out',
                            pseudoElement: '::view-transition-new(root)',
                        }
                    );
                });
            } else {
                // Fallback nếu duyệt web bằng Safari cũ (đổi theme ngay lập tức không animation)
                switchTheme();
            }
        });
    }
});




// ─── GOOGLE TRANSLATE (EN ⇄ VI) ───
// Google đọc cookie "googtrans" để biết có dịch hay không. Cookie này là nguồn duy nhất
// cho trạng thái hiện tại; localStorage chỉ để nhớ lựa chọn cho lần ghé sau.
const siteLang = {
    get current() { return /(?:^|;\s*)googtrans=\/en\/vi/.test(document.cookie) ? 'vi' : 'en'; },
    set(lang) {
        const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT;';
        // Google có thể ghi cookie ở cả host lẫn .domain → xóa đủ các biến thể
        const parts = location.hostname.split('.');
        document.cookie = `googtrans=; ${expired} path=/`;
        for (let i = 0; i < parts.length - 1; i++) {
            document.cookie = `googtrans=; ${expired} path=/; domain=.${parts.slice(i).join('.')}`;
        }
        if (lang === 'vi') document.cookie = 'googtrans=/en/vi; path=/; SameSite=Lax';
        try { localStorage.setItem('user-lang', lang); } catch (e) {}
    },
};

// Khôi phục lựa chọn cũ TRƯỚC khi script của Google chạy
try {
    if (localStorage.getItem('user-lang') === 'vi' && siteLang.current === 'en') siteLang.set('vi');
} catch (e) {}

window.googleTranslateElementInit = function() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,vi',
        autoDisplay: false
    }, 'google_translate_element');
};

(function loadGoogleTranslate() {
    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.head.appendChild(script);
})();

document.addEventListener("DOMContentLoaded", () => {
    const langBtn = document.getElementById('langToggle');
    if (!langBtn) return;
    langBtn.addEventListener('click', () => {
        siteLang.set(siteLang.current === 'vi' ? 'en' : 'vi');
        location.reload();
    });
});


/* ══════════════════════════════
   CERT CAROUSEL — JS
   Dán vào script.js, bên trong DOMContentLoaded
   (hoặc để cuối file, sau các hàm khác)
══════════════════════════════ */


/* ════════════════════════════════════════
   1. DATA — THÊM CERT CỦA BẠN VÀO ĐÂY

   Mỗi object gồm:
   - title   : Tên cert hiển thị
   - issuer  : Tổ chức · Năm
   - img     : Đường dẫn ảnh từ assets/certs/
   - size    : [rộng, cao] của ảnh gốc (px) → card tự đúng tỉ lệ, không bị cắt
════════════════════════════════════════ */
const CERTS_DATA = [
  {
    title:  'Google AI Essentials',
    issuer: 'Google / Coursera · 2024',
    img:    'assets/certi/google.png',
    size:   [1130, 870],
  },
  {
    title:  'Certificate of Participation — Vietnam Open Robotics Challenge 2024',
    issuer: 'FPT Education · 2024',
    img:    'assets/certi/FIF.png',
    size:   [2000, 1414],
  },
  {
    title:  'IELTS Academic',
    issuer: 'British Council',
    img:    'assets/certi/ielts.png',
    size:   [717, 1017],
  },
  {
    title:  'MODULE 1: FOUNDATION IN DEEP LEARNING, MACHINE LEARNING, COMPUTER VISION',
    issuer: 'New Turing Institute & PTNK Science Community',
    img:    'assets/certi/prise.png',
    size:   [1255, 890],
  },
  {
    title:  'Third-Prize: City-level Excellent Student Competition in Mathematics (Academic Year 2025-2026)',
    issuer: 'Ho Chi Minh City Level',
    img:    'assets/certi/math.png',
    size:   [506, 692],
  },  
  {
    title:  'Third Prize – Systems Software, Ho Chi Minh City High School Science and Engineering Fair (2024–2025)',
    issuer: 'Ho Chi Minh City Level',
    img:    'assets/certi/khkt.png',
    size:   [630, 882],
  },
  {
    title:  'Potential Award — AI Challenge (High School Category B) ',
    issuer: 'Youth Science and Technology Development Center, Ho Chi Minh City',
    img:    'assets/certi/aic_2025.png',
    size:   [677, 486],
  },
  {
    title:  'Encouragement Prize — AI Challenge (High School Category B) ',
    issuer: 'Department of Information and Communications, Ho Chi Minh City · 2024',
    img:    'assets/certi/aic_2024.png',
    size:   [976, 750],
  },
  // ── Thêm cert mới bên dưới ──
  // {
  //   title:  'Tên chứng chỉ',
  //   issuer: 'Tổ chức · Năm',
  //   img:    'assets/certi/ten-file.png',
  //   size:   [1200, 850],
  // },
];


/* ════════════════════════════════════════
   2. KHỞI TẠO — không cần chỉnh bên dưới
════════════════════════════════════════ */
(function initCertCarousel() {
  const track = document.getElementById('certsTrack');
  const outer = document.getElementById('certsOuter');
  if (!track || !outer) return; // trang không có carousel

  const count = CERTS_DATA.length;

  /* ── Build card. Bản clone chỉ để loop: ẩn với bàn phím và screen reader ── */
  function makeCard(cert, index, isClone) {
    const [w, h] = cert.size || [4, 3];
    const card = document.createElement('div');
    card.className = 'cert-card-new';
    card.style.aspectRatio = `${w} / ${h}`;
    card.dataset.index = index;
    if (isClone) {
      card.setAttribute('aria-hidden', 'true');
    } else {
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${cert.title} — enlarge`);
    }

    const img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    img.draggable = false;
    img.onerror = () => img.replaceWith(
      Object.assign(document.createElement('div'), { className: 'cert-placeholder', textContent: cert.title })
    );
    img.src = cert.img;

    const shine = Object.assign(document.createElement('div'), { className: 'cert-shine-layer' });
    const info  = Object.assign(document.createElement('div'), { className: 'cert-info-bar' });
    info.append(
      Object.assign(document.createElement('strong'), { textContent: cert.title }),
      Object.assign(document.createElement('span'),   { textContent: cert.issuer })
    );
    card.append(img, shine, info);
    return card;
  }
  CERTS_DATA.forEach((c, i) => track.append(makeCard(c, i, false)));
  CERTS_DATA.forEach((c, i) => track.append(makeCard(c, i, true)));

  /* ── Tilt 3D + Shine theo chuột ── */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  track.querySelectorAll('.cert-card-new').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || isDragging || reduceMotion.matches) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top)  / r.height;
      card.style.transform = `perspective(700px) rotateX(${(.5 - y) * 10}deg) rotateY(${(x - .5) * 10}deg) scale(1.03)`;
      card.style.setProperty('--mx', x * 100 + '%');
      card.style.setProperty('--my', y * 100 + '%');
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  /* ── Khung xem ảnh lớn: click / chạm / Enter, ← → để chuyển, Esc để đóng ── */
  const viewer = document.createElement('dialog');
  viewer.className = 'cert-viewer';
  viewer.setAttribute('aria-label', 'Certificate viewer');
  viewer.innerHTML = `
    <figure>
      <img alt="">
      <figcaption><strong></strong><span></span></figcaption>
    </figure>
    <button type="button" class="modal-btn cv-prev" aria-label="Previous certificate">‹</button>
    <button type="button" class="modal-btn cv-next" aria-label="Next certificate">›</button>
    <button type="button" class="modal-btn cv-close" aria-label="Close">&times;</button>`;
  document.body.append(viewer);
  const vImg = viewer.querySelector('img');
  let current = 0;

  function show(i) {
    current = (i + count) % count;
    const cert = CERTS_DATA[current];
    vImg.src = cert.img;
    vImg.alt = cert.title;
    if (cert.size) [vImg.width, vImg.height] = cert.size; // giữ chỗ, không giật khi ảnh tải
    viewer.querySelector('strong').textContent = cert.title;
    viewer.querySelector('figcaption span').textContent = `${cert.issuer}  ·  ${current + 1}/${count}`;
  }
  function openViewer(i) {
    show(i);
    viewer.showModal();
    document.body.style.overflow = 'hidden';
    stop();
  }
  viewer.querySelector('.cv-prev').addEventListener('click', () => show(current - 1));
  viewer.querySelector('.cv-next').addEventListener('click', () => show(current + 1));
  viewer.querySelector('.cv-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('close', () => { document.body.style.overflow = ''; play(); });

  /* ── Auto-scroll + kéo có quán tính ── */
  const SPEED = 33;          // px/giây — chỉnh tốc độ cuộn ở đây
  const DRAG_THRESHOLD = 6;  // px — dưới mức này tính là click, không phải kéo

  let loopW = 0, offset = 0, velocity = 0; // velocity: px/giây còn lại sau khi thả tay
  let isHovering = false, isDragging = false, hasFocus = false, isVisible = true;
  let pointer = null, justDragged = false;
  let raf = 0, lastTime = 0;

  const wrap    = v => ((v % loopW) + loopW) % loopW;
  const render  = () => { track.style.transform = `translate3d(${-offset}px,0,0)`; };
  const measure = () => {
    const old = loopW;
    loopW = track.children[count].offsetLeft - track.children[0].offsetLeft; // 1 vòng, gồm cả gap
    if (old && loopW) offset = offset / old * loopW;
    if (loopW) { offset = wrap(offset); render(); }
  };
  const canAuto = () => !isHovering && !hasFocus && !reduceMotion.matches;
  const canRun  = () => loopW > 0 && isVisible && !isDragging && !viewer.open && (canAuto() || velocity !== 0);

  function tick(now) {
    raf = 0;
    if (!canRun()) return;
    const dt = Math.min(Math.max(now - lastTime, 0), 100) / 1000;
    lastTime = now;
    velocity *= Math.exp(-4 * dt);
    if (Math.abs(velocity) < 8) velocity = 0;
    offset = wrap(offset + (velocity || (canAuto() ? SPEED : 0)) * dt);
    render();
    raf = requestAnimationFrame(tick);
  }
  function play() {
    if (raf || !canRun()) return;
    lastTime = performance.now();
    raf = requestAnimationFrame(tick);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; velocity = 0; }

  measure();
  play();
  window.addEventListener('resize', () => { measure(); play(); });
  reduceMotion.addEventListener('change', play);

  if ('IntersectionObserver' in window) { // dừng khi nằm ngoài màn hình
    new IntersectionObserver(es => { isVisible = es[es.length - 1].isIntersecting; play(); }).observe(outer);
  }

  outer.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') isHovering = true; });
  outer.addEventListener('pointerleave', () => { isHovering = false; play(); });

  outer.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    stop();
    justDragged = false;
    pointer = { id: e.pointerId, startX: e.clientX, base: offset, x: e.clientX, t: e.timeStamp };
  });
  window.addEventListener('pointermove', e => {
    if (!pointer || e.pointerId !== pointer.id) return;
    const dx = e.clientX - pointer.startX;
    if (!isDragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      isDragging = true;
      outer.classList.add('dragging');
      outer.setPointerCapture(e.pointerId);
      track.querySelectorAll('.cert-card-new').forEach(c => { c.style.transform = ''; });
    }
    const dt = Math.max(e.timeStamp - pointer.t, 1) / 1000;
    velocity = velocity * .6 + (pointer.x - e.clientX) / dt * .4;
    pointer.x = e.clientX;
    pointer.t = e.timeStamp;
    offset = wrap(pointer.base - dx);
    render();
  });
  function endDrag(e) {
    if (!pointer || e.pointerId !== pointer.id) return;
    // Giữ yên rồi mới thả → không trượt tiếp
    if (!isDragging || e.type === 'pointercancel' || e.timeStamp - pointer.t > 80 || reduceMotion.matches) velocity = 0;
    velocity = Math.max(-1800, Math.min(1800, velocity));
    justDragged = isDragging;
    isDragging = false;
    pointer = null;
    outer.classList.remove('dragging');
    play();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  outer.addEventListener('click', e => {
    const card = e.target.closest('.cert-card-new');
    if (!card || justDragged) { justDragged = false; return; }
    openViewer(+card.dataset.index);
  });

  /* ── Bàn phím: Tab tới card nào thì đưa card đó vào giữa ── */
  outer.addEventListener('focusin', e => {
    const card = e.target.closest('.cert-card-new');
    if (!card || !card.matches(':focus-visible')) return;
    hasFocus = true;
    outer.scrollLeft = 0; // trình duyệt tự cuộn khung khi focus → trả về 0
    offset = Math.max(0, card.offsetLeft - (outer.clientWidth - card.offsetWidth) / 2);
    render();
  });
  outer.addEventListener('focusout', () => { hasFocus = false; play(); });
  outer.addEventListener('scroll', () => { outer.scrollLeft = 0; });
  outer.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    openViewer(+e.target.closest('.cert-card-new').dataset.index);
  });
})();


/* ══════════════════════════════
   MENU MOBILE — nút hamburger dùng chung cho mọi trang
══════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
    const nav   = document.querySelector('nav');
    const links = nav && nav.querySelector('.nav-links');
    const right = nav && nav.querySelector('.nav-right');
    if (!links || !right) return;

    links.id = 'navLinks';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-icon-btn nav-menu-btn';
    btn.setAttribute('aria-controls', 'navLinks');
    btn.innerHTML = `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path class="menu-open" d="M4 7h16M4 12h16M4 17h16"/>
        <path class="menu-close" d="M6 6l12 12M18 6L6 18"/>
      </svg>`;
    right.appendChild(btn);

    const setOpen = (open) => {
        nav.classList.toggle('menu-active', open);
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    setOpen(false);

    btn.addEventListener('click', () => setOpen(!nav.classList.contains('menu-active')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('menu-active')) {
            setOpen(false);
            btn.focus();
        }
    });
});


/* ══════════════════════════════
   HIỆN DẦN KHI CUỘN + ĐÁNH DẤU MỤC ĐANG XEM TRÊN NAV
══════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
    if (!('IntersectionObserver' in window)) return;

    // 1. Hiện dần — chỉ áp dụng cho phần còn nằm dưới màn hình lúc tải trang
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const items = [...document.querySelectorAll(
            '.about-grid > *, .proj-card, .certs-carousel-outer, .tl-item, .contact-links'
        )].filter(el => el.getBoundingClientRect().top > window.innerHeight);

        const io = new IntersectionObserver(entries => {
            entries.filter(e => e.isIntersecting).forEach((e, i) => {
                io.unobserve(e.target);
                e.target.style.transitionDelay = `${i * 90}ms`; // các card cùng hàng hiện lần lượt
                e.target.classList.add('is-in');
                setTimeout(() => { // dọn sạch để không ảnh hưởng hiệu ứng hover
                    e.target.classList.remove('reveal', 'is-in');
                    e.target.style.transitionDelay = '';
                }, 700 + i * 90);
            });
        }, { rootMargin: '0px 0px -8% 0px' });

        items.forEach(el => { el.classList.add('reveal'); io.observe(el); });
    }

    // 2. Đánh dấu mục đang xem (chỉ trang chủ, nơi link dạng "#about")
    const links = new Map();
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(a => {
        const section = document.querySelector(a.getAttribute('href'));
        if (section) links.set(section, a);
    });
    if (!links.size) return;
    const spy = new IntersectionObserver(entries => {
        entries.forEach(e => {
            const a = links.get(e.target);
            if (e.isIntersecting) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
        });
    }, { rootMargin: '-45% 0px -54% 0px' });
    links.forEach((_, section) => spy.observe(section));
});
