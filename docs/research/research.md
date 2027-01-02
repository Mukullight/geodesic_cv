<section class="page-hero">
  <div class="wrap">
    <div class="crumbs"><a href="../../">Home</a><span>/</span><span>Work</span></div>
    <h1 class="reveal" style="--d:.06s">Projects &amp; research</h1>
    <p class="lead reveal" style="--d:.12s">A plan for running a fellowship, things I’ve built, then research and publications.</p>
    <span class="index-no" aria-hidden="true">05</span>
  </div>
</section>

<section class="section" id="projects">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <p class="eyebrow reveal"><span class="tri"></span>Projects</p>
        <h2 class="h2 reveal">Things I’ve built</h2>
      </div>
      <p class="side reveal">Projects for work and on my own.</p>
    </div>

    <article class="project" id="fellowship-plan">
      <a class="project-media reveal" href="https://github.com/Mukullight/apart-research-example-repository" target="_blank" rel="noopener"><img src="../../images/projects/fellowship-plan.jpg" alt="ClickUp board holding the plan’s 21 documents, in columns for initiation, planning, execution, monitoring and closing"><span class="badge">Planning exercise</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">Operations</span>
        <h2>Fellowship programme plan</h2>
        <p class="tagline">How I would run a 12-week AI safety fellowship for 15 fellows and 8 mentors, written out in full.</p>
        <ul class="bullets">
          <li>21 documents across initiation, planning, execution, monitoring and closing, tracked on a ClickUp board.</li>
          <li>Selection: an application form, a scoring rubric with at least two reviewers for each applicant, short interviews, then onboarding.</li>
          <li>Money and risk: mentor contracts, make-or-buy decisions, spending approvals, a risk register and a weekly KPI sheet.</li>
        </ul>
        <p>This was a written work task based on Apart Research’s fellowship model. The programme never ran, so any results in the closing documents are placeholders.</p>
        <div class="links">
          <a class="text-link" href="https://github.com/Mukullight/apart-research-example-repository" target="_blank" rel="noopener">Read the documents <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="llm-architecture-gallery">
      <a class="project-media reveal" href="https://mukullight.github.io/llm-architecture-gallery/" target="_blank" rel="noopener"><img src="../../images/projects/llm-architecture-gallery.jpg" alt="The release calendar, with a headline, four summary figures and a month grid for November 2019" loading="lazy"><span class="badge live">Live</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">01 — Model architectures</span>
        <h2>LLM Architecture Gallery</h2>
        <p class="tagline">Every architecture in Sebastian Raschka’s gallery, in the order it was released.</p>
        <ul class="bullets">
          <li>152 architectures from 57 organizations, from GPT‑2 XL in 2019 to December 2026, laid out as a release calendar.</li>
          <li>Each model has its own page with its diagram, key specs and the math of every layer.</li>
          <li>A table shows when each idea, such as grouped‑query attention or mixture of experts, first appears, and how many models use it.</li>
        </ul>
        <ul class="chips"><li class="chip">Python</li><li class="chip">GitHub Pages</li></ul>
        <div class="links">
          <a class="text-link" href="https://mukullight.github.io/llm-architecture-gallery/" target="_blank" rel="noopener">Browse the calendar <span>↗</span></a>
          <a class="text-link" href="https://github.com/Mukullight/llm-architecture-gallery" target="_blank" rel="noopener">Source on GitHub <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="can-machines-think">
      <a class="project-media reveal" href="https://mukullight.github.io/llm-architecture-gallery/imitation-game/" target="_blank" rel="noopener"><img src="../../images/projects/can-machines-think.jpg" alt="Title card reading Can machines think?, a short film about Alan Turing’s imitation game" loading="lazy"><span class="badge">Animation</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">02 — 3D animation</span>
        <h2>Can machines think?</h2>
        <p class="tagline">A short animated film about Alan Turing’s imitation game, just under four minutes, with sound.</p>
        <ul class="bullets">
          <li>Rendered live in the browser as a 3D scene, with its own camera moves, lighting and soundtrack.</li>
          <li>Captions carry the argument, and the quotations come from Turing’s 1950 paper.</li>
        </ul>
        <ul class="chips"><li class="chip">Three.js</li><li class="chip">WebGL</li><li class="chip">JavaScript</li><li class="chip">Web Audio</li></ul>
        <div class="links">
          <a class="text-link" href="https://mukullight.github.io/llm-architecture-gallery/imitation-game/" target="_blank" rel="noopener">Watch the film <span>↗</span></a>
          <a class="text-link" href="https://github.com/Mukullight/llm-architecture-gallery/tree/main/imitation-game" target="_blank" rel="noopener">Source on GitHub <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="gram-nuclear">
      <a class="project-media reveal" href="https://mukullight.github.io/random/gram_nuclear/playground/" target="_blank" rel="noopener"><img src="../../images/projects/gram-nuclear-chat.jpg" alt="The GRAM nuclear chat: pick chat-tuned or base models, with and without the nuclear module, and talk to them side by side" loading="lazy"><span class="badge live">Live chat</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">03 — Access control in pretraining</span>
        <h2>Robots that forget nuclear physics</h2>
        <p class="tagline">Chat with six models side by side, with and without their nuclear‑physics module, and see what deleting the module really removes.</p>
        <ul class="bullets">
          <li>Tested GRAM (gradient‑routed auxiliary modules) on a nuclear‑physics corpus, training 77M‑parameter models from scratch on 500M tokens each, on free Databricks compute.</li>
          <li>Deleting the nuclear module cut nuclear knowledge from 47% of the baseline’s to 12%, close to the 4% of a model that never saw the data, with little cost to general ability.</li>
          <li>A fine‑tuning attack brought more of it back than it did for the filtered model, and bolting modules onto an already trained model removed nothing.</li>
        </ul>
        <ul class="chips"><li class="chip">PyTorch</li><li class="chip">Databricks</li><li class="chip">Python</li><li class="chip">Scrollytelling</li></ul>
        <p>Each model was trained once, at a tenth of the paper’s scale, so small differences need a second seed.</p>
        <div class="links">
          <a class="text-link" href="https://mukullight.github.io/random/gram_nuclear/playground/" target="_blank" rel="noopener">Open the chat <span>↗</span></a>
          <a class="text-link" href="https://mukullight.github.io/random/gram_nuclear/blog/" target="_blank" rel="noopener">Read the blog post <span>↗</span></a>
          <a class="text-link" href="https://github.com/Mukullight/random/tree/main/gram_nuclear" target="_blank" rel="noopener">Source on GitHub <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="less-wrong-analysis">
      <a class="project-media reveal" href="https://mukullight.github.io/random/less_wrong_analysis/" target="_blank" rel="noopener"><img src="../../images/projects/less-wrong-analysis.jpg" alt="Plato and Aristotle, cut from a Renaissance painting, debating the orthogonality thesis under the title Less Wrong analysis" loading="lazy"><span class="badge">Animated essay</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">04 — AI alignment reading</span>
        <h2>Less Wrong analysis</h2>
        <p class="tagline">My notes on twelve Less Wrong posts about the orthogonality thesis, acted out by figures cut from Renaissance paintings.</p>
        <ul class="bullets">
          <li>One page for each post, each ending with its own numbered sources and the pictures on it.</li>
          <li>The figures move as you scroll; “Hold still” stops all motion and it starts that way for readers who ask for reduced motion.</li>
          <li>Built from plain text by a small Python script, and it works offline.</li>
        </ul>
        <ul class="chips"><li class="chip">Python</li><li class="chip">HTML</li><li class="chip">CSS</li><li class="chip">JavaScript</li></ul>
        <div class="links">
          <a class="text-link" href="https://mukullight.github.io/random/less_wrong_analysis/" target="_blank" rel="noopener">Read it <span>↗</span></a>
          <a class="text-link" href="https://github.com/Mukullight/random/tree/main/less_wrong_analysis" target="_blank" rel="noopener">Source on GitHub <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="rag-engine">
      <div class="project-media reveal"><img src="../../images/projects/RAG.png" alt="RAG engine screenshot" loading="lazy"><span class="badge">Local LLM</span></div>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">05 — Retrieval‑augmented generation</span>
        <h2>RAG Engine</h2>
        <p class="tagline">Built at Factity: answers from your own documents on a locally run LLM, with OCR to pull text out of scans.</p>
        <ul class="bullets">
          <li>Lets users query a knowledge base for topic‑specific responses.</li>
          <li>A local LLM reads and processes each document, weighs its importance and generates a more relevant answer.</li>
          <li>OCR extracts text from uploaded documents and puts it into the format you need.</li>
        </ul>
        <ul class="chips"><li class="chip">LangChain</li><li class="chip">Ollama</li><li class="chip">SageMaker</li><li class="chip">S3</li><li class="chip">Google Storage</li><li class="chip">Django</li><li class="chip">Hugging Face</li><li class="chip">Transformers</li></ul>
      </div>
    </article>

    <article class="project" id="flood-monitoring">
      <a class="project-media reveal" href="https://cmcl.onrender.com/" target="_blank" rel="noopener"><img src="../../images/flood.png" alt="Flood monitoring dashboard"><span class="badge live">Live</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">06 — Real‑time geospatial analytics</span>
        <h2>Flood Monitoring System</h2>
        <p class="tagline">Built at Factity for CMCL, in support of the Department for Environment, Food &amp; Rural Affairs.</p>
        <ul class="bullets">
          <li>A high‑precision dashboard processing real‑time metrics to alert flood stations with immediate warnings.</li>
          <li>Interactive GeoJSON maps and persistent storage monitor environmental variables for early intervention during critical weather.</li>
        </ul>
        <ul class="chips"><li class="chip">Python</li><li class="chip">Render Redis</li><li class="chip">Render PostgreSQL</li><li class="chip">Persistent disks</li><li class="chip">GeoJSON</li><li class="chip">Git CI/CD</li></ul>
        <div class="links">
          <a class="text-link" href="https://cmcl.onrender.com/" target="_blank" rel="noopener">Open live app <span>↗</span></a>
          <a class="text-link" href="https://www.linkedin.com/posts/mukul-namagiri-434427190_floodmonitoring-realtimeanalytics-defra-activity-7307723740283322369-v2I9" target="_blank" rel="noopener">Watch the demo <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="orange">
      <a class="project-media reveal" href="https://github.com/Mukullight/orange" target="_blank" rel="noopener"><img src="../../images/projects/orange.png" alt="Orange app screenshot" loading="lazy"><span class="badge">Social · LLM</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">07 — An AI‑based social network</span>
        <h2>Orange</h2>
        <p class="tagline">Converse, share interesting facts and fact‑check — powered by Mistral AI.</p>
        <ul class="bullets">
          <li>Users hold conversations, share facts and fact‑check each other, with Mistral AI improving interaction and accuracy.</li>
        </ul>
        <div class="links">
          <a class="text-link" href="https://github.com/Mukullight/orange" target="_blank" rel="noopener">Source on GitHub <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="tokviz">
      <div class="project-media reveal"><img src="../../images/projects/tokviz.png" alt="TokViz token visualiser" loading="lazy"><span class="badge">Interpretability</span></div>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">08 — Token visualiser</span>
        <h2>TokViz</h2>
        <p class="tagline">See how different language models tokenise the same text.</p>
        <ul class="bullets">
          <li>Compares tokenisation across models side by side.</li>
          <li>Colour‑codes tokens by their properties so patterns are easy to spot.</li>
        </ul>
      </div>
    </article>

    <article class="project" id="nullval">
      <a class="project-media reveal" href="https://github.com/Mukullight/nullvalue" target="_blank" rel="noopener"><img src="../../images/projects/nullval.png" alt="NullVal library" loading="lazy"><span class="badge">Python library</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">09 — Data cleaning library</span>
        <h2>NullVal</h2>
        <p class="tagline">Principled treatment of null values and outliers.</p>
        <ul class="bullets">
          <li>Several methods for handling null values and outliers.</li>
          <li>Numerical techniques that choose the right replacement values for your dataframe.</li>
        </ul>
        <div class="links">
          <a class="text-link" href="https://github.com/Mukullight/nullvalue" target="_blank" rel="noopener">Source on GitHub <span>↗</span></a>
        </div>
      </div>
    </article>

    <article class="project" id="recommender">
      <div class="project-media reveal"><img src="../../images/projects/recco.png" alt="Recommendation system" loading="lazy"><span class="badge">RecSys</span></div>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">10 — Hybrid recommender</span>
        <h2>Recommendation System</h2>
        <p class="tagline">Movie recommendations based on the content you pick.</p>
        <ul class="bullets">
          <li>Combines collaborative and content‑based filtering to adapt to both collective behaviour and individual taste.</li>
          <li>Learns from interactions in real time, on an architecture that scales to large datasets.</li>
        </ul>
      </div>
    </article>

    <article class="project" id="character-ai">
      <div class="project-media reveal"><img src="../../images/projects/dost.jpg" alt="Character AI" loading="lazy"><span class="badge">NLP · Style</span></div>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">11 — Persona modelling</span>
        <h2>Character AI</h2>
        <p class="tagline">Responses in the voice of Dostoevsky’s characters.</p>
        <ul class="bullets">
          <li>Trained on a corpus of Dostoevsky’s texts to reproduce his psychological depth, complex sentences and rich, sometimes dark vocabulary.</li>
          <li>Replies use rhetorical questions, introspection and a nuanced approach to morality.</li>
        </ul>
      </div>
    </article>

    <article class="project" id="book-explorer">
      <a class="project-media reveal" href="https://github.com/Mukullight/bookapp" target="_blank" rel="noopener"><img src="../../images/projects/bookapp.jpg" alt="Book Explorer app screens: popular books, search and book details. The book covers shown are placeholders." loading="lazy"><span class="badge">Mobile app</span></a>
      <div class="project-body reveal" style="--d:.08s">
        <span class="n">12 — Mobile app</span>
        <h2>Book Explorer</h2>
        <p class="tagline">A mobile app for browsing bestsellers and searching any book, built with React Native and Expo.</p>
        <ul class="bullets">
          <li>Browse popular books, or search any title or keyword through the Google Books API.</li>
          <li>A detail screen for each book: cover, author, categories, rating, page count, publisher, language and description.</li>
          <li>Runs on Android, iOS and the web, with no API key needed.</li>
        </ul>
        <ul class="chips"><li class="chip">React Native</li><li class="chip">Expo</li><li class="chip">TypeScript</li><li class="chip">Tailwind (NativeWind)</li><li class="chip">Google Books API</li></ul>
        <div class="links">
          <a class="text-link" href="https://github.com/Mukullight/bookapp" target="_blank" rel="noopener">Source on GitHub <span>↗</span></a>
        </div>
      </div>
    </article>

  </div>
</section>

<section class="section dark" id="rag">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow"><span class="tri"></span>Internal company project · Retrieval-augmented generation</p><h2 class="h2">How the RAG engine works</h2></div>
      <p class="side">Data is chunked and embedded into a vector database. A query engine retrieves the relevant chunks, a locally served LLM writes the response from them, and an action stage carries it out, with feedback going back to the model.</p>
    </div>
    <figure class="rag">
      <div class="rag-scroll"><div class="rag-art">
<svg viewBox="0 0 1000 440" data-route='[{"x":180,"y":74,"form":"doc","node":"dataset","show":"ds","ms":1300},{"x":213,"y":175,"form":"doc","e":"ds","node":"chunks","show":"ch","ms":1100},{"x":624,"y":56,"form":"q","jump":true,"ms":600},{"x":624,"y":90,"form":"q","e":"in","node":"query","ms":800},{"x":624,"y":300,"form":"q","e":"search","node":"retrieved","show":"rt","ms":1100},{"x":458,"y":368,"form":"qd","e":"back","ms":560},{"x":458,"y":262,"form":"qd","e":"back","node":"llm","ms":1000},{"x":539,"y":175,"form":"ans","e":"lq","node":"query","ms":800},{"x":721,"y":175,"form":"ans","e":"resp","node":"task","ms":800},{"x":900,"y":175,"form":"ans","e":"out","node":"output","show":"ok","ms":800},{"x":812,"y":262,"form":"ans","e":"fb","node":"feedback","show":"fb","ms":1100}]' role="img" aria-label="Architecture of the RAG engine, in two parts. RAG: a dataset held in Amazon S3 and Google Cloud Storage buckets, web, wiki and book text, and scans read with OCR, is split into chunks with LangChain, embedded with a Hugging Face model and stored in a vector database. A query engine, a LangChain chain behind a Django API, searches it, and the retrieved chunks go to the base LLM, served locally with Ollama, together with the query. ACTION: the response goes to task execution, which produces the output and sends feedback back to the model."><defs><symbol id="ic-googlecloudstorage" viewBox="0 0 24 24"><path fill="#4285F4" d="M24 2.4v8.4h-2.4V2.4H24zM0 10.8h2.4V2.4H0v8.4zm3-8.4h18v8.4H3V2.4zm12.6 4.2a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 0 0-3.6 0zm-10.8.6H12V6H4.8v1.2zm16.8 14.4H24v-8.4h-2.4v8.4zM0 21.6h2.4v-8.4H0v8.4zm3-8.4h18v8.4H3v-8.4zm12.6 4.2a1.8 1.8 0 1 0 3.6 0 1.8 1.8 0 0 0-3.6 0zM4.8 18H12v-1.2H4.8V18z"/></symbol><symbol id="ic-django" viewBox="0 0 24 24"><path fill="#092E20" d="M11.146 0h3.924v18.166c-2.013.382-3.491.535-5.096.535-4.791 0-7.288-2.166-7.288-6.32 0-4.002 2.65-6.6 6.753-6.6.637 0 1.121.05 1.707.203zm0 9.143a3.894 3.894 0 00-1.325-.204c-1.988 0-3.134 1.223-3.134 3.365 0 2.09 1.096 3.236 3.109 3.236.433 0 .79-.025 1.35-.102V9.142zM21.314 6.06v9.098c0 3.134-.229 4.638-.917 5.937-.637 1.249-1.478 2.039-3.211 2.905l-3.644-1.733c1.733-.815 2.574-1.53 3.109-2.625.561-1.121.739-2.421.739-5.835V6.059h3.924zM17.39.021h3.924v4.026H17.39z"/></symbol><symbol id="ic-langchain" viewBox="0 0 24 24"><path fill="#1C3C3C" d="M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z"/></symbol><symbol id="ic-huggingface" viewBox="0 0 24 24"><path fill="#FF9D00" d="M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.044.026-.01.008-.03.024q-.018.017-.035.036l-.032.04a1 1 0 0 0-.058.09l-.014.025q-.049.088-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022q-.094.03-.216.087-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624"/></symbol><symbol id="ic-ollama" viewBox="0 0 24 24"><path fill="#000000" d="M16.361 10.26a.894.894 0 0 0-.558.47l-.072.148.001.207c0 .193.004.217.059.353.076.193.152.312.291.448.24.238.51.3.872.205a.86.86 0 0 0 .517-.436.752.752 0 0 0 .08-.498c-.064-.453-.33-.782-.724-.897a1.06 1.06 0 0 0-.466 0zm-9.203.005c-.305.096-.533.32-.65.639a1.187 1.187 0 0 0-.06.52c.057.309.31.59.598.667.362.095.632.033.872-.205.14-.136.215-.255.291-.448.055-.136.059-.16.059-.353l.001-.207-.072-.148a.894.894 0 0 0-.565-.472 1.02 1.02 0 0 0-.474.007Zm4.184 2c-.131.071-.223.25-.195.383.031.143.157.288.353.407.105.063.112.072.117.136.004.038-.01.146-.029.243-.02.094-.036.194-.036.222.002.074.07.195.143.253.064.052.076.054.255.059.164.005.198.001.264-.03.169-.082.212-.234.15-.525-.052-.243-.042-.28.087-.355.137-.08.281-.219.324-.314a.365.365 0 0 0-.175-.48.394.394 0 0 0-.181-.033c-.126 0-.207.03-.355.124l-.085.053-.053-.032c-.219-.13-.259-.145-.391-.143a.396.396 0 0 0-.193.032zm.39-2.195c-.373.036-.475.05-.654.086-.291.06-.68.195-.951.328-.94.46-1.589 1.226-1.787 2.114-.04.176-.045.234-.045.53 0 .294.005.357.043.524.264 1.16 1.332 2.017 2.714 2.173.3.033 1.596.033 1.896 0 1.11-.125 2.064-.727 2.493-1.571.114-.226.169-.372.22-.602.039-.167.044-.23.044-.523 0-.297-.005-.355-.045-.531-.288-1.29-1.539-2.304-3.072-2.497a6.873 6.873 0 0 0-.855-.031zm.645.937a3.283 3.283 0 0 1 1.44.514c.223.148.537.458.671.662.166.251.26.508.303.82.02.143.01.251-.043.482-.08.345-.332.705-.672.957a3.115 3.115 0 0 1-.689.348c-.382.122-.632.144-1.525.138-.582-.006-.686-.01-.853-.042-.57-.107-1.022-.334-1.35-.68-.264-.28-.385-.535-.45-.946-.03-.192.025-.509.137-.776.136-.326.488-.73.836-.963.403-.269.934-.46 1.422-.512.187-.02.586-.02.773-.002zm-5.503-11a1.653 1.653 0 0 0-.683.298C5.617.74 5.173 1.666 4.985 2.819c-.07.436-.119 1.04-.119 1.503 0 .544.064 1.24.155 1.721.02.107.031.202.023.208a8.12 8.12 0 0 1-.187.152 5.324 5.324 0 0 0-.949 1.02 5.49 5.49 0 0 0-.94 2.339 6.625 6.625 0 0 0-.023 1.357c.091.78.325 1.438.727 2.04l.13.195-.037.064c-.269.452-.498 1.105-.605 1.732-.084.496-.095.629-.095 1.294 0 .67.009.803.088 1.266.095.555.288 1.143.503 1.534.071.128.243.393.264.407.007.003-.014.067-.046.141a7.405 7.405 0 0 0-.548 1.873c-.062.417-.071.552-.071.991 0 .56.031.832.148 1.279L3.42 24h1.478l-.05-.091c-.297-.552-.325-1.575-.068-2.597.117-.472.25-.819.498-1.296l.148-.29v-.177c0-.165-.003-.184-.057-.293a.915.915 0 0 0-.194-.25 1.74 1.74 0 0 1-.385-.543c-.424-.92-.506-2.286-.208-3.451.124-.486.329-.918.544-1.154a.787.787 0 0 0 .223-.531c0-.195-.07-.355-.224-.522a3.136 3.136 0 0 1-.817-1.729c-.14-.96.114-2.005.69-2.834.563-.814 1.353-1.336 2.237-1.475.199-.033.57-.028.776.01.226.04.367.028.512-.041.179-.085.268-.19.374-.431.093-.215.165-.333.36-.576.234-.29.46-.489.822-.729.413-.27.884-.467 1.352-.561.17-.035.25-.04.569-.04.319 0 .398.005.569.04a4.07 4.07 0 0 1 1.914.997c.117.109.398.457.488.602.034.057.095.177.132.267.105.241.195.346.374.43.14.068.286.082.503.045.343-.058.607-.053.943.016 1.144.23 2.14 1.173 2.581 2.437.385 1.108.276 2.267-.296 3.153-.097.15-.193.27-.333.419-.301.322-.301.722-.001 1.053.493.539.801 1.866.708 3.036-.062.772-.26 1.463-.533 1.854a2.096 2.096 0 0 1-.224.258.916.916 0 0 0-.194.25c-.054.109-.057.128-.057.293v.178l.148.29c.248.476.38.823.498 1.295.253 1.008.231 2.01-.059 2.581a.845.845 0 0 0-.044.098c0 .006.329.009.732.009h.73l.02-.074.036-.134c.019-.076.057-.3.088-.516.029-.217.029-1.016 0-1.258-.11-.875-.295-1.57-.597-2.226-.032-.074-.053-.138-.046-.141.008-.005.057-.074.108-.152.376-.569.607-1.284.724-2.228.031-.26.031-1.378 0-1.628-.083-.645-.182-1.082-.348-1.525a6.083 6.083 0 0 0-.329-.7l-.038-.064.131-.194c.402-.604.636-1.262.727-2.04a6.625 6.625 0 0 0-.024-1.358 5.512 5.512 0 0 0-.939-2.339 5.325 5.325 0 0 0-.95-1.02 8.097 8.097 0 0 1-.186-.152.692.692 0 0 1 .023-.208c.208-1.087.201-2.443-.017-3.503-.19-.924-.535-1.658-.98-2.082-.354-.338-.716-.482-1.15-.455-.996.059-1.8 1.205-2.116 3.01a6.805 6.805 0 0 0-.097.726c0 .036-.007.066-.015.066a.96.96 0 0 1-.149-.078A4.857 4.857 0 0 0 12 3.03c-.832 0-1.687.243-2.456.698a.958.958 0 0 1-.148.078c-.008 0-.015-.03-.015-.066a6.71 6.71 0 0 0-.097-.725C8.997 1.392 8.337.319 7.46.048a2.096 2.096 0 0 0-.585-.041Zm.293 1.402c.248.197.523.759.682 1.388.03.113.06.244.069.292.007.047.026.152.041.233.067.365.098.76.102 1.24l.002.475-.12.175-.118.178h-.278c-.324 0-.646.041-.954.124l-.238.06c-.033.007-.038-.003-.057-.144a8.438 8.438 0 0 1 .016-2.323c.124-.788.413-1.501.696-1.711.067-.05.079-.049.157.013zm9.825-.012c.17.126.358.46.498.888.28.854.36 2.028.212 3.145-.019.14-.024.151-.057.144l-.238-.06a3.693 3.693 0 0 0-.954-.124h-.278l-.119-.178-.119-.175.002-.474c.004-.669.066-1.19.214-1.772.157-.623.434-1.185.68-1.382.078-.062.09-.063.159-.012z"/></symbol><symbol id="ic-s3" viewBox="0 0 24 24"><rect width="24" height="24" rx="3" fill="#7AA116"/><ellipse cx="12" cy="7.2" rx="6.6" ry="2.3" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M5.4 7.2l1.5 9.6c.3 1.5 2.5 2.4 5.1 2.4s4.8-.9 5.1-2.4l1.5-9.6" fill="none" stroke="#fff" stroke-width="1.5"/></symbol><symbol id="ic-web" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#0F0F0F" stroke-width="1.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" fill="none" stroke="#0F0F0F" stroke-width="1.3"/></symbol><symbol id="ic-scan" viewBox="0 0 24 24"><path d="M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4" fill="none" stroke="#0F0F0F" stroke-width="1.6"/><path d="M7 8h10M7 12h10M7 16h6" stroke="#154D39" stroke-width="1.6"/></symbol><symbol id="ic-db" viewBox="0 0 24 24"><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" fill="#154D39"/><ellipse cx="12" cy="5" rx="8" ry="3" fill="#2A6B53"/><path d="M4 10c0 1.7 3.6 3 8 3s8-1.3 8-3M4 15c0 1.7 3.6 3 8 3s8-1.3 8-3" fill="none" stroke="#BFD3C9" stroke-width="1.2"/></symbol><symbol id="ic-cube" viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7z" fill="#154D39"/><path d="M12 12l9-5M12 12L3 7M12 12v10" stroke="#BFD3C9" stroke-width="1.2"/></symbol><g id="pk-doc"><rect x="-8" y="-10" width="16" height="20" style="fill:#fff;stroke:#0F0F0F;stroke-width:1.5"/><path d="M-4 -5h8M-4 -1h8M-4 3h5" style="fill:none;stroke:#0F0F0F;stroke-width:1.2"/></g><g id="pk-q"><circle r="9" style="fill:#154D39"/><text y="4" style="fill:#fff;font:600 12px var(--font-mono);text-anchor:middle">?</text></g><g id="pk-qd"><rect x="-3" y="-12" width="15" height="19" style="fill:#fff;stroke:#0F0F0F;stroke-width:1.5"/><path d="M1 -7h7M1 -3h7" style="fill:none;stroke:#0F0F0F;stroke-width:1.2"/><circle cx="-4" cy="3" r="8" style="fill:#154D39"/><text x="-4" y="7" style="fill:#fff;font:600 12px var(--font-mono);text-anchor:middle">?</text></g><g id="pk-ans"><rect x="-11" y="-8" width="22" height="16" style="fill:#E8C5A2;stroke:#0F0F0F;stroke-width:1.5"/><path d="M-7 -3h14M-7 1h14M-7 5h8" style="fill:none;stroke:#0F0F0F;stroke-width:1.2"/></g><marker id="rag-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8z" class="arr-head"/></marker></defs><rect class="region" x="16" y="34" width="696" height="400"/><text class="region-t" x="16" y="24">RAG</text><rect class="region" x="730" y="34" width="256" height="400"/><text class="region-t" x="730" y="24">Action</text><path class="flow" data-e="ds" d="M202 175H223"/><path class="flow" data-e="ch" d="M362 175H387"/><path class="flow" data-e="lq" d="M526 175H551"/><path class="flow" data-e="in" d="M624 46V101"/><text class="elabel" x="634" y="62">Query</text><path class="flow" data-e="search" d="M624 246V313"/><text class="elabel" x="634" y="286">Search</text><path class="flow" data-e="back" d="M554 368H458V249"/><text class="elabel" x="466" y="294">Query +</text><text class="elabel" x="466" y="309">relevant docs</text><path class="flow" data-e="resp" d="M690 175H745"/><text class="elabel sm mid" x="719" y="162">Response</text><path class="flow" data-e="out" d="M876 175H921"/><path class="flow" data-e="fb" d="M812 220V297"/><g class="st" data-node="dataset" data-note="1"><rect class="node" x="30" y="58" width="172" height="326"/><rect class="hot" x="30" y="58" width="172" height="326"/><rect class="band" x="30" y="58" width="172" height="32"/><text class="inv" x="42" y="79">01  Dataset</text><rect class="done" x="188" y="71" width="6" height="6"/><g transform="translate(0 104)"><rect class="flash" data-at="ds" style="--i:0" x="34" y="-6" width="164" height="46"/><g class="logo"><title>Amazon S3</title><rect class="tile" x="42" y="0" width="34" height="34"/><use href="#ic-s3" x="46" y="4" width="26" height="26"/></g><text class="src" x="86" y="15">Amazon S3</text><text class="tool" x="86" y="31">buckets</text></g><g transform="translate(0 158)"><rect class="flash" data-at="ds" style="--i:1" x="34" y="-6" width="164" height="46"/><g class="logo"><title>Cloud Storage</title><rect class="tile" x="42" y="0" width="34" height="34"/><use href="#ic-googlecloudstorage" x="46" y="4" width="26" height="26"/></g><text class="src" x="86" y="15">Cloud Storage</text><text class="tool" x="86" y="31">buckets</text></g><g transform="translate(0 212)"><rect class="flash" data-at="ds" style="--i:2" x="34" y="-6" width="164" height="46"/><g class="logo"><title>Web, wiki</title><rect class="tile" x="42" y="0" width="34" height="34"/><use href="#ic-web" x="46" y="4" width="26" height="26"/></g><text class="src" x="86" y="15">Web, wiki,</text><text class="tool" x="86" y="31">books</text></g><g transform="translate(0 266)"><rect class="flash" data-at="ds" style="--i:3" x="34" y="-6" width="164" height="46"/><g class="logo"><title>Scans</title><rect class="tile" x="42" y="0" width="34" height="34"/><use href="#ic-scan" x="46" y="4" width="26" height="26"/></g><text class="src" x="86" y="15">Scans</text><text class="tool" x="86" y="31">text via OCR</text></g><path class="rule" d="M42 324H190"/><use href="#ic-db" x="44" y="334" width="32" height="36"/><text class="src" x="86" y="352">Vector DB</text><text class="tool" x="86" y="368">embeddings</text></g><g class="st" data-node="chunks" data-note="2"><rect class="node" x="226" y="104" width="136" height="142"/><rect class="hot" x="226" y="104" width="136" height="142"/><rect class="done" x="348" y="112" width="6" height="6"/><text class="num" x="238" y="126">02</text><text class="name" x="238" y="148">Vectorized</text><text class="name" x="238" y="166">chunks</text><rect class="chunk" data-at="ch" style="--i:0" x="238" y="190" width="10" height="10"/><rect class="chunk" data-at="ch" style="--i:1" x="252" y="190" width="10" height="10"/><rect class="chunk" data-at="ch" style="--i:2" x="266" y="190" width="10" height="10"/><rect class="chunk" data-at="ch" style="--i:3" x="280" y="190" width="10" height="10"/><rect class="chunk" data-at="ch" style="--i:4" x="238" y="204" width="10" height="10"/><rect class="chunk" data-at="ch" style="--i:5" x="252" y="204" width="10" height="10"/><rect class="chunk" data-at="ch" style="--i:6" x="266" y="204" width="10" height="10"/><rect class="chunk" data-at="ch" style="--i:7" x="280" y="204" width="10" height="10"/><g class="logo"><title>LangChain text splitter</title><rect class="tile" x="298" y="186" width="26" height="26"/><use href="#ic-langchain" x="302" y="190" width="18" height="18"/></g><g class="logo"><title>Hugging Face Transformers embeddings</title><rect class="tile" x="328" y="186" width="26" height="26"/><use href="#ic-huggingface" x="332" y="190" width="18" height="18"/></g><text class="tiny" x="238" y="234">split → embed</text></g><g class="st" data-node="llm" data-note="3"><rect class="node" x="390" y="104" width="136" height="142"/><rect class="hot" x="390" y="104" width="136" height="142"/><rect class="done" x="512" y="112" width="6" height="6"/><text class="num" x="402" y="126">03</text><text class="name" x="402" y="148">Base LLM</text><use href="#ic-cube" x="402" y="178" width="38" height="38"/><g class="logo"><title>Ollama</title><rect class="tile" x="450" y="180" width="34" height="34"/><use href="#ic-ollama" x="454" y="184" width="26" height="26"/></g><text class="tiny" x="402" y="234">Ollama, local</text></g><g class="st" data-node="query" data-note="4"><rect class="node" x="554" y="104" width="136" height="142"/><rect class="hot" x="554" y="104" width="136" height="142"/><rect class="done" x="676" y="112" width="6" height="6"/><text class="num" x="566" y="126">04</text><text class="name" x="566" y="148">Query engine</text><g class="logo"><title>LangChain retrieval chain</title><rect class="tile" x="566" y="180" width="34" height="34"/><use href="#ic-langchain" x="570" y="184" width="26" height="26"/></g><g class="logo"><title>Django API</title><rect class="tile" x="604" y="180" width="34" height="34"/><use href="#ic-django" x="608" y="184" width="26" height="26"/></g><text class="tiny" x="566" y="234">LangChain · Django</text></g><g class="st" data-node="retrieved" data-note="5"><rect class="node" x="554" y="316" width="140" height="104"/><rect class="hot" x="554" y="316" width="140" height="104"/><rect class="done" x="680" y="324" width="6" height="6"/><text class="num" x="566" y="338">05</text><text class="name" x="566" y="360">Retrieved</text><text class="name" x="566" y="378">dataset</text><g class="sheets" data-at="rt" style="--i:0"><rect class="sheet" x="652" y="356" width="24" height="30"/><path class="ln" d="M657 365h14M657 371h14M657 377h9"/></g><g class="sheets" data-at="rt" style="--i:1"><rect class="sheet" x="658" y="363" width="24" height="30"/><path class="ln" d="M663 372h14M663 378h14M663 384h9"/></g><g class="sheets" data-at="rt" style="--i:2"><rect class="sheet" x="664" y="370" width="24" height="30"/><path class="ln" d="M669 379h14M669 385h14M669 391h9"/></g><text class="tiny" x="566" y="408">top-k chunks</text></g><g class="st" data-node="task" data-note="6"><rect class="node" x="748" y="130" width="128" height="90"/><rect class="hot" x="748" y="130" width="128" height="90"/><rect class="done" x="862" y="138" width="6" height="6"/><text class="num" x="760" y="152">06</text><text class="name" x="760" y="174">Task</text><text class="name" x="760" y="192">execution</text></g><g class="st" data-node="feedback" data-note="6"><rect class="node" x="748" y="300" width="128" height="120"/><rect class="hot" x="748" y="300" width="128" height="120"/><rect class="done" x="862" y="308" width="6" height="6"/><text class="num" x="760" y="322">06</text><text class="name" x="760" y="344">Feedback</text><use href="#ic-cube" x="760" y="356" width="32" height="32"/><path class="loop" data-at="fb" pathLength="1" d="M814 364a12 12 0 1 1 -2 14"/><text class="tiny" x="760" y="408">back to the model</text></g><g class="st" data-node="output" data-note="6"><circle class="node" cx="948" cy="175" r="24"/><circle class="hot" cx="948" cy="175" r="24"/><path class="check" data-at="ok" pathLength="1" d="M938 176l7 7 13-14"/><text class="name mid" x="948" y="223">Output</text></g><g class="legend" transform="translate(226 418)"><text class="tiny" x="0" y="4">Packet</text><g transform="translate(66 0) scale(.8)"><use href="#pk-doc"/></g><text class="tiny" x="78" y="4">document</text><g transform="translate(160 0) scale(.8)"><use href="#pk-q"/></g><text class="tiny" x="172" y="4">query</text><g transform="translate(228 0) scale(.8)"><use href="#pk-ans"/></g><text class="tiny" x="242" y="4">answer</text></g><g class="pkt" data-form="doc"><use class="f-doc" href="#pk-doc"/><use class="f-q" href="#pk-q"/><use class="f-qd" href="#pk-qd"/><use class="f-ans" href="#pk-ans"/></g></svg>
      </div></div>
      <figcaption><span class="hint-hover">Hover a stage or a note below to trace it</span><span class="hint-swipe">Swipe the diagram to see it all</span><button type="button" class="rag-replay">Replay <span aria-hidden="true">↻</span></button></figcaption>
    </figure>
    <ol class="rag-notes"><li data-note="1"><span class="n">01</span><h3 class="h4">Dataset</h3><p>Source files sit in Amazon S3 and Google Cloud Storage buckets, alongside text from the web, wikis and books. Scanned pages go through OCR first, so every source enters the pipeline as plain text.</p></li><li data-note="2"><span class="n">02</span><h3 class="h4">Vectorized chunks</h3><p>LangChain document loaders read each file and a text splitter cuts it into chunks. A Hugging Face Transformers model embeds every chunk, and the vectors go into the vector database with their source document as metadata.</p></li><li data-note="3"><span class="n">03</span><h3 class="h4">Base LLM</h3><p>An open-weights model served locally through Ollama, so prompts and documents stay on the company’s own infrastructure instead of going to a third-party LLM API.</p></li><li data-note="4"><span class="n">04</span><h3 class="h4">Query engine</h3><p>A LangChain retrieval chain behind a Django API. It embeds the query with the same model, runs a similarity search over the vector database and weights each hit by the importance of its source document.</p></li><li data-note="5"><span class="n">05</span><h3 class="h4">Query + relevant docs</h3><p>The top-ranked chunks are packed into the prompt with the original query and sent to the base LLM, which generates a response grounded in that retrieved context.</p></li><li data-note="6"><span class="n">06</span><h3 class="h4">Action and feedback</h3><p>The response goes to task execution, which acts on it and returns the output. Feedback from each run goes back to the model, closing the loop on the right of the diagram.</p></li></ol>
    <div class="rag-foot"><ul class="chips" aria-label="Stack"><li class="chip">LangChain</li><li class="chip">Ollama</li><li class="chip">Hugging Face Transformers</li><li class="chip">Django</li><li class="chip">OCR</li><li class="chip">Amazon S3</li><li class="chip">Google Cloud Storage</li><li class="chip">SageMaker</li></ul></div>
  </div>
</section>


<section class="section soft">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <p class="eyebrow reveal"><span class="tri"></span>Open source</p>
        <h2 class="h2 reveal">Factity</h2>
      </div>
      <p class="side reveal">Factity is a non‑profit AI‑safety platform. I developed its landing page and backend system.</p>
    </div>
    <div class="actions" style="margin-top:0"><a class="btn btn-primary" href="https://factapp-ea1z.onrender.com/" target="_blank" rel="noopener">Open Factity <span class="arr">↗</span></a></div>
  </div>
</section>

<section class="section" id="research">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <p class="eyebrow reveal"><span class="tri"></span>Journal article · June 2026</p>
        <h2 class="h2 reveal">Role of ecosystem services by bats in crop pest management: modeling, analysis and simulation</h2>
      </div>
      <div class="reveal" style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-primary" href="https://lhscientificpublishing.com/index.php/DNC/article/view/1441" target="_blank" rel="noopener">Read the article <span class="arr">↗</span></a>
      </div>
    </div>
    <div class="split">
      <div class="reveal">
        <p class="label" style="margin-bottom:16px">What it’s about</p>
        <div class="body-copy">
          <p>We built a nonlinear system of differential equations for how bats, crops and insect pests interact, studied when the system is stable, and checked the results with numerical simulations.</p>
          <p>The model shows that when bats are present alongside crops and pests, the system settles into a stable state, which supports the idea of bats as natural pest control that protects crop yield.</p>
        </div>
      </div>
      <div class="reveal" style="--d:.06s">
        <p class="label" style="margin-bottom:16px">Publication</p>
        <ul class="bullets">
          <li>Medha Kumari, Abhinav Tandon, Vaishnudebi Dutta, <strong>Mukul Namagiri</strong></li>
          <li><em>Discontinuity, Nonlinearity, and Complexity</em>, Vol. 15, No. 2 (2026), pp. 223–240</li>
          <li>DOI: <a href="https://doi.org/10.5890/DNC.2026.06.007" target="_blank" rel="noopener" style="color:var(--accent)">10.5890/DNC.2026.06.007</a></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="smote" class="section dark">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <p class="eyebrow on-dark reveal"><span class="tri"></span>Paper · December 2023</p>
        <h2 class="h2 reveal">Synthetic minority oversampling using a multivariate Gaussian distribution</h2>
      </div>
      <div class="reveal" style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-primary" href="../fil.pdf" target="_blank" rel="noopener">Download PDF <span class="arr">↓</span></a>
      </div>
    </div>
    <div class="split" style="margin-bottom:clamp(40px,5vw,72px)">
      <div class="reveal">
        <p class="label" style="margin-bottom:16px">Abstract</p>
        <p class="lead" style="font-size:clamp(19px,1.7vw,24px);color:#fff">Highly imbalanced data — from fraudulent transactions to medical datasets — pushes learning algorithms towards a model biased to the majority class.</p>
      </div>
      <div class="reveal" style="--d:.06s">
        <p class="label" style="margin-bottom:16px">Method</p>
        <p class="muted" style="margin:0">A new SMOTE strategy: <em>k</em> nearest neighbours are picked from the minority class and fitted to a multivariate Gaussian distribution, generating synthetic points that populate high‑probability regions — partially guided oversampling via Gaussian kernel interpolation.</p>
      </div>
    </div>
    <figure class="chart-fig dark-fig reveal" style="margin-bottom:clamp(40px,5vw,72px)">
      <figcaption><span class="label">Figure 2 · illustrative</span><h3 class="h4">How the method works</h3><p class="muted">Instead of interpolating on straight lines between neighbours, the k nearest minority neighbours are fitted with a multivariate Gaussian, and new samples are drawn from its high‑probability region.</p></figcaption>
      <svg class="chart" viewBox="0 0 720 420" role="img" aria-label="Illustration: synthetic minority samples drawn from a multivariate Gaussian fitted to minority-class neighbours">
  <ellipse cx="564.1" cy="135.2" rx="128.4" ry="20.0" transform="rotate(34.8 564.1 135.2)" fill="rgba(131,255,137,.10)" stroke="#E8C5A2" stroke-opacity="0.9" stroke-dasharray="6 5"/><ellipse cx="564.1" cy="135.2" rx="64.2" ry="10.0" transform="rotate(34.8 564.1 135.2)" fill="rgba(131,255,137,.10)" stroke="#E8C5A2" stroke-opacity="0.5" stroke-dasharray="6 5"/><line x1="610.4" y1="188.0" x2="624.7" y2="174.4" stroke="rgba(255,255,255,.35)" stroke-width="1"/><line x1="610.4" y1="188.0" x2="629.2" y2="171.9" stroke="rgba(255,255,255,.35)" stroke-width="1"/><line x1="610.4" y1="188.0" x2="640.6" y2="180.9" stroke="rgba(255,255,255,.35)" stroke-width="1"/><line x1="610.4" y1="188.0" x2="571.1" y2="137.9" stroke="rgba(255,255,255,.35)" stroke-width="1"/><circle cx="271.9" cy="257.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="275.1" cy="203.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="197.7" cy="193.2" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="422.3" cy="285.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="414.1" cy="271.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="343.4" cy="251.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="116.7" cy="245.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="355.7" cy="275.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="113.9" cy="74.2" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="202.1" cy="177.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="333.6" cy="234.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="357.3" cy="200.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="334.0" cy="263.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="227.3" cy="326.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="361.2" cy="322.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="231.8" cy="166.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="262.2" cy="214.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="369.5" cy="261.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="250.8" cy="156.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="242.7" cy="297.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="211.1" cy="226.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="346.9" cy="142.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="305.3" cy="316.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="78.4" cy="159.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="288.3" cy="173.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="354.7" cy="238.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="138.9" cy="248.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="373.6" cy="308.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="458.5" cy="289.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="313.1" cy="147.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="367.7" cy="205.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="250.2" cy="136.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="193.6" cy="171.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="441.8" cy="128.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="139.7" cy="210.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="458.8" cy="303.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="91.0" cy="18.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="339.3" cy="190.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="176.8" cy="266.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="421.2" cy="267.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="327.0" cy="264.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="475.3" cy="309.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="357.1" cy="278.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="127.5" cy="275.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="405.1" cy="288.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="82.9" cy="140.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="392.7" cy="131.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="279.8" cy="292.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="155.8" cy="303.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="360.7" cy="233.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="335.7" cy="280.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="313.2" cy="308.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="227.2" cy="186.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="414.6" cy="257.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="203.1" cy="270.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="461.2" cy="236.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="148.2" cy="187.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="283.6" cy="206.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="454.5" cy="197.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="438.7" cy="177.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="213.4" cy="252.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="424.2" cy="314.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="338.0" cy="247.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="316.8" cy="271.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="280.6" cy="243.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="363.0" cy="244.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="384.0" cy="285.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="521.2" cy="300.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="253.0" cy="195.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="298.6" cy="290.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="263.0" cy="247.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="502.1" cy="106.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="176.4" cy="218.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="343.8" cy="255.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="252.6" cy="262.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="331.0" cy="202.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="567.3" cy="312.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="239.0" cy="209.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="275.2" cy="220.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="410.9" cy="178.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="292.7" cy="290.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="394.2" cy="348.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="112.8" cy="165.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="262.5" cy="262.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="420.1" cy="80.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="419.8" cy="161.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="375.1" cy="148.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="319.3" cy="312.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="283.6" cy="238.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="387.7" cy="258.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="290.3" cy="328.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="415.3" cy="236.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="602.0" cy="222.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="400.6" cy="235.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="314.6" cy="279.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="324.4" cy="277.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="132.0" cy="93.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="367.6" cy="181.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="187.1" cy="108.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="439.3" cy="310.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="462.0" cy="204.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="300.1" cy="155.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="384.3" cy="353.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="202.1" cy="310.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="408.7" cy="242.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="83.1" cy="273.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="289.4" cy="188.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="344.0" cy="266.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="464.8" cy="199.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="425.0" cy="355.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="459.7" cy="253.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="218.2" cy="278.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="312.7" cy="241.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="456.7" cy="247.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="47.4" cy="148.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="96.1" cy="238.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="334.9" cy="197.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="298.9" cy="284.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="308.7" cy="318.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="293.3" cy="296.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="464.1" cy="372.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="226.1" cy="271.2" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="93.6" cy="113.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="84.1" cy="252.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="164.5" cy="199.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="278.9" cy="223.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="234.9" cy="230.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="497.0" cy="276.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="358.4" cy="308.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="278.2" cy="142.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="238.9" cy="286.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="118.9" cy="150.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="410.8" cy="306.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="300.8" cy="283.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="318.3" cy="156.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="128.0" cy="149.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="401.5" cy="215.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="200.7" cy="157.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="131.5" cy="184.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="170.2" cy="225.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="40.4" cy="193.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="229.4" cy="86.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="379.7" cy="229.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="54.7" cy="118.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="332.0" cy="207.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="385.8" cy="298.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="373.3" cy="267.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="446.7" cy="305.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="349.6" cy="104.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="398.6" cy="337.8" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="267.3" cy="191.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="513.4" cy="162.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="351.6" cy="400.4" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="198.0" cy="252.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="507.5" cy="268.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="361.7" cy="302.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="200.4" cy="202.0" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="332.2" cy="291.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="296.2" cy="216.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="188.2" cy="181.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="398.1" cy="258.5" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="206.2" cy="153.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="593.3" cy="370.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="370.1" cy="75.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="368.4" cy="276.7" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="485.3" cy="299.3" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="292.6" cy="262.6" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="86.1" cy="250.1" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="335.7" cy="191.9" r="3.2" fill="rgba(255,255,255,.32)"/><circle cx="525.5" cy="107.8" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="588.4" cy="156.1" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="597.9" cy="160.5" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="546.9" cy="133.3" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="566.7" cy="127.0" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="530.9" cy="113.0" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="558.2" cy="133.2" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="564.0" cy="137.4" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="556.9" cy="115.2" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="586.4" cy="163.0" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="587.1" cy="148.4" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="587.7" cy="139.4" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="463.5" cy="68.5" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="514.7" cy="111.1" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="506.6" cy="64.8" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="508.9" cy="117.4" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="543.8" cy="105.0" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="523.6" cy="114.4" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="590.4" cy="155.1" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="642.7" cy="196.6" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="562.9" cy="141.7" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="651.8" cy="205.9" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="618.3" cy="158.5" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="556.2" cy="138.8" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="548.3" cy="137.6" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="595.7" cy="167.5" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><circle cx="610.4" cy="188.0" r="5.5" fill="#E8C5A2"/><circle cx="506.7" cy="96.8" r="5.5" fill="#E8C5A2"/><circle cx="571.1" cy="137.9" r="5.5" fill="#E8C5A2"/><circle cx="544.9" cy="102.9" r="5.5" fill="#E8C5A2"/><circle cx="640.6" cy="180.9" r="5.5" fill="#E8C5A2"/><circle cx="514.6" cy="84.2" r="5.5" fill="#E8C5A2"/><circle cx="624.7" cy="174.4" r="5.5" fill="#E8C5A2"/><circle cx="629.2" cy="171.9" r="5.5" fill="#E8C5A2"/><circle cx="526.9" cy="124.5" r="5.5" fill="#E8C5A2"/><circle cx="477.9" cy="85.1" r="5.5" fill="#E8C5A2"/><circle cx="557.8" cy="141.0" r="5.5" fill="#E8C5A2"/>
  <g font-size="13" fill="rgba(255,255,255,.75)"><g transform="translate(24,324)"><circle cx="8" cy="0" r="4" fill="rgba(255,255,255,.45)"/><text x="26" y="4">Majority class</text></g><g transform="translate(24,346)"><circle cx="8" cy="0" r="5.5" fill="#E8C5A2"/><text x="26" y="4">Minority class</text></g><g transform="translate(24,368)"><circle cx="8" cy="0" r="5" fill="none" stroke="#E8C5A2" stroke-width="1.8"/><text x="26" y="4">Synthetic samples</text></g><g transform="translate(24,390)"><ellipse cx="8" cy="0" rx="10" ry="6" fill="rgba(131,255,137,.15)" stroke="#E8C5A2" stroke-dasharray="4 3"/><text x="26" y="4">Fitted multivariate Gaussian (1σ, 2σ)</text></g></g>
</svg>
    </figure>
    <div class="browser pdf-frame reveal">
      <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url">Synthetic minority oversampling using multivariate Gaussian distribution — PDF</span><a href="https://drive.google.com/file/d/1JUMei_aPGQNs6MrWaGbaX5WbpbkdKM3s/view" target="_blank" rel="noopener">Open ↗</a></div>
      <iframe src="https://drive.google.com/file/d/1JUMei_aPGQNs6MrWaGbaX5WbpbkdKM3s/preview" title="Synthetic minority oversampling paper" loading="lazy"></iframe>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap paper-feature">
    <div>
      <p class="eyebrow reveal"><span class="tri"></span>Research project</p>
      <h2 class="h2 reveal" style="margin-bottom:20px">Logistic regression with the Richards curve</h2>
      
      <div class="body-copy reveal">
        <p>I replaced the standard sigmoid link in logistic regression with a member of the Richards family of curves, giving the model the flexibility to adapt to a wider range of data distributions.</p>
        <p>The added shape parameter <em>m</em> controls the curve’s steepness, symmetry and inflection point — so the model can learn transitions that are early, late, sharp or gradual instead of forcing them to be symmetric.</p>
      </div>
    </div>
    <div class="formula reveal" style="--d:.08s">
      <span class="label" style="color:rgba(255,255,255,.6)">Richards curve formula</span>
      <div class="eq">P(<span class="v">y</span>=1 | <span class="v">x</span>) = [ 1 + exp( −( <span class="v">a</span> + Σ <span class="v">b</span><sub>i</sub><span class="v">x</span><sub>i</sub> ) ) ]<sup>−1/<span class="v">m</span></sup></div>
      <p>The flexibility parameter <em>m</em> controls steepness, symmetry and the inflection point. At <em>m</em> = 1 it reduces to the ordinary logistic function.</p>
    </div>
  </div>
</section>

<section class="section tight">
  <div class="wrap">
    <figure class="chart-fig reveal">
      <figcaption><span class="label">Figure 1</span><h3 class="h4">How <em>m</em> reshapes the response curve</h3><p class="muted">Same linear predictor, three values of the shape parameter. At m = 1 the Richards curve is the ordinary logistic sigmoid; other values move the inflection point and make the transition asymmetric.</p></figcaption>
      <svg class="chart" viewBox="0 0 720 400" role="img" aria-label="Richards curves for m = 0.25, 1 and 4 plotted against the linear predictor">
  <g font-size="13" fill="rgba(15,15,15,.58)"><line x1="56" x2="696" y1="352.0" y2="352.0" stroke="rgba(15,15,15,.12)"/><text x="44" y="356.0" text-anchor="end">0</text><line x1="56" x2="696" y1="270.0" y2="270.0" stroke="rgba(15,15,15,.12)"/><text x="44" y="274.0" text-anchor="end">0.25</text><line x1="56" x2="696" y1="188.0" y2="188.0" stroke="rgba(15,15,15,.12)"/><text x="44" y="192.0" text-anchor="end">0.5</text><line x1="56" x2="696" y1="106.0" y2="106.0" stroke="rgba(15,15,15,.12)"/><text x="44" y="110.0" text-anchor="end">0.75</text><line x1="56" x2="696" y1="24.0" y2="24.0" stroke="rgba(15,15,15,.12)"/><text x="44" y="28.0" text-anchor="end">1</text><line x1="56.0" x2="56.0" y1="24" y2="352" stroke="rgba(15,15,15,.08)"/><text x="56.0" y="374" text-anchor="middle">-8</text><line x1="216.0" x2="216.0" y1="24" y2="352" stroke="rgba(15,15,15,.08)"/><text x="216.0" y="374" text-anchor="middle">-4</text><line x1="376.0" x2="376.0" y1="24" y2="352" stroke="rgba(15,15,15,.08)"/><text x="376.0" y="374" text-anchor="middle">0</text><line x1="536.0" x2="536.0" y1="24" y2="352" stroke="rgba(15,15,15,.08)"/><text x="536.0" y="374" text-anchor="middle">4</text><line x1="696.0" x2="696.0" y1="24" y2="352" stroke="rgba(15,15,15,.08)"/><text x="696.0" y="374" text-anchor="middle">8</text></g>
  <path d="M56.0,352.0 L59.2,352.0 L62.4,352.0 L65.6,352.0 L68.8,352.0 L72.0,352.0 L75.2,352.0 L78.4,352.0 L81.6,352.0 L84.8,352.0 L88.0,352.0 L91.2,352.0 L94.4,352.0 L97.6,352.0 L100.8,352.0 L104.0,352.0 L107.2,352.0 L110.4,352.0 L113.6,352.0 L116.8,352.0 L120.0,352.0 L123.2,352.0 L126.4,352.0 L129.6,352.0 L132.8,352.0 L136.0,352.0 L139.2,352.0 L142.4,352.0 L145.6,352.0 L148.8,352.0 L152.0,352.0 L155.2,352.0 L158.4,352.0 L161.6,352.0 L164.8,352.0 L168.0,352.0 L171.2,352.0 L174.4,352.0 L177.6,352.0 L180.8,352.0 L184.0,352.0 L187.2,352.0 L190.4,352.0 L193.6,352.0 L196.8,352.0 L200.0,352.0 L203.2,352.0 L206.4,352.0 L209.6,352.0 L212.8,352.0 L216.0,352.0 L219.2,352.0 L222.4,352.0 L225.6,352.0 L228.8,352.0 L232.0,352.0 L235.2,352.0 L238.4,352.0 L241.6,352.0 L244.8,352.0 L248.0,352.0 L251.2,352.0 L254.4,352.0 L257.6,352.0 L260.8,352.0 L264.0,352.0 L267.2,352.0 L270.4,352.0 L273.6,352.0 L276.8,352.0 L280.0,352.0 L283.2,352.0 L286.4,352.0 L289.6,352.0 L292.8,352.0 L296.0,351.9 L299.2,351.9 L302.4,351.9 L305.6,351.8 L308.8,351.8 L312.0,351.7 L315.2,351.7 L318.4,351.6 L321.6,351.4 L324.8,351.3 L328.0,351.1 L331.2,350.8 L334.4,350.5 L337.6,350.1 L340.8,349.6 L344.0,349.0 L347.2,348.2 L350.4,347.3 L353.6,346.3 L356.8,345.0 L360.0,343.5 L363.2,341.7 L366.4,339.7 L369.6,337.3 L372.8,334.6 L376.0,331.5 L379.2,328.0 L382.4,324.1 L385.6,319.8 L388.8,315.1 L392.0,309.9 L395.2,304.2 L398.4,298.2 L401.6,291.7 L404.8,284.9 L408.0,277.7 L411.2,270.1 L414.4,262.3 L417.6,254.3 L420.8,246.0 L424.0,237.6 L427.2,229.1 L430.4,220.5 L433.6,211.9 L436.8,203.3 L440.0,194.8 L443.2,186.4 L446.4,178.2 L449.6,170.1 L452.8,162.2 L456.0,154.6 L459.2,147.2 L462.4,140.0 L465.6,133.2 L468.8,126.6 L472.0,120.2 L475.2,114.2 L478.4,108.5 L481.6,103.0 L484.8,97.9 L488.0,93.0 L491.2,88.4 L494.4,84.0 L497.6,79.9 L500.8,76.1 L504.0,72.4 L507.2,69.1 L510.4,65.9 L513.6,62.9 L516.8,60.1 L520.0,57.5 L523.2,55.1 L526.4,52.8 L529.6,50.7 L532.8,48.8 L536.0,47.0 L539.2,45.3 L542.4,43.7 L545.6,42.2 L548.8,40.9 L552.0,39.6 L555.2,38.5 L558.4,37.4 L561.6,36.4 L564.8,35.4 L568.0,34.6 L571.2,33.8 L574.4,33.0 L577.6,32.4 L580.8,31.7 L584.0,31.1 L587.2,30.6 L590.4,30.1 L593.6,29.6 L596.8,29.2 L600.0,28.8 L603.2,28.4 L606.4,28.1 L609.6,27.8 L612.8,27.5 L616.0,27.2 L619.2,27.0 L622.4,26.8 L625.6,26.5 L628.8,26.4 L632.0,26.2 L635.2,26.0 L638.4,25.9 L641.6,25.7 L644.8,25.6 L648.0,25.5 L651.2,25.3 L654.4,25.2 L657.6,25.1 L660.8,25.1 L664.0,25.0 L667.2,24.9 L670.4,24.8 L673.6,24.8 L676.8,24.7 L680.0,24.7 L683.2,24.6 L686.4,24.6 L689.6,24.5 L692.8,24.5 L696.0,24.4" fill="none" stroke="#154D39" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M56.0,351.9 L59.2,351.9 L62.4,351.9 L65.6,351.9 L68.8,351.8 L72.0,351.8 L75.2,351.8 L78.4,351.8 L81.6,351.8 L84.8,351.8 L88.0,351.8 L91.2,351.7 L94.4,351.7 L97.6,351.7 L100.8,351.7 L104.0,351.6 L107.2,351.6 L110.4,351.6 L113.6,351.5 L116.8,351.5 L120.0,351.5 L123.2,351.4 L126.4,351.4 L129.6,351.3 L132.8,351.3 L136.0,351.2 L139.2,351.1 L142.4,351.0 L145.6,351.0 L148.8,350.9 L152.0,350.8 L155.2,350.7 L158.4,350.6 L161.6,350.5 L164.8,350.3 L168.0,350.2 L171.2,350.1 L174.4,349.9 L177.6,349.7 L180.8,349.5 L184.0,349.3 L187.2,349.1 L190.4,348.9 L193.6,348.6 L196.8,348.3 L200.0,348.0 L203.2,347.7 L206.4,347.3 L209.6,347.0 L212.8,346.5 L216.0,346.1 L219.2,345.6 L222.4,345.1 L225.6,344.5 L228.8,343.9 L232.0,343.3 L235.2,342.6 L238.4,341.8 L241.6,341.0 L244.8,340.1 L248.0,339.2 L251.2,338.1 L254.4,337.0 L257.6,335.8 L260.8,334.6 L264.0,333.2 L267.2,331.7 L270.4,330.2 L273.6,328.5 L276.8,326.7 L280.0,324.7 L283.2,322.7 L286.4,320.4 L289.6,318.1 L292.8,315.6 L296.0,312.9 L299.2,310.1 L302.4,307.0 L305.6,303.9 L308.8,300.5 L312.0,296.9 L315.2,293.1 L318.4,289.2 L321.6,285.0 L324.8,280.6 L328.0,276.1 L331.2,271.3 L334.4,266.3 L337.6,261.2 L340.8,255.8 L344.0,250.3 L347.2,244.6 L350.4,238.8 L353.6,232.8 L356.8,226.6 L360.0,220.4 L363.2,214.0 L366.4,207.6 L369.6,201.1 L372.8,194.6 L376.0,188.0 L379.2,181.4 L382.4,174.9 L385.6,168.4 L388.8,162.0 L392.0,155.6 L395.2,149.4 L398.4,143.2 L401.6,137.2 L404.8,131.4 L408.0,125.7 L411.2,120.2 L414.4,114.8 L417.6,109.7 L420.8,104.7 L424.0,99.9 L427.2,95.4 L430.4,91.0 L433.6,86.8 L436.8,82.9 L440.0,79.1 L443.2,75.5 L446.4,72.1 L449.6,69.0 L452.8,65.9 L456.0,63.1 L459.2,60.4 L462.4,57.9 L465.6,55.6 L468.8,53.3 L472.0,51.3 L475.2,49.3 L478.4,47.5 L481.6,45.8 L484.8,44.3 L488.0,42.8 L491.2,41.4 L494.4,40.2 L497.6,39.0 L500.8,37.9 L504.0,36.8 L507.2,35.9 L510.4,35.0 L513.6,34.2 L516.8,33.4 L520.0,32.7 L523.2,32.1 L526.4,31.5 L529.6,30.9 L532.8,30.4 L536.0,29.9 L539.2,29.5 L542.4,29.0 L545.6,28.7 L548.8,28.3 L552.0,28.0 L555.2,27.7 L558.4,27.4 L561.6,27.1 L564.8,26.9 L568.0,26.7 L571.2,26.5 L574.4,26.3 L577.6,26.1 L580.8,25.9 L584.0,25.8 L587.2,25.7 L590.4,25.5 L593.6,25.4 L596.8,25.3 L600.0,25.2 L603.2,25.1 L606.4,25.0 L609.6,25.0 L612.8,24.9 L616.0,24.8 L619.2,24.7 L622.4,24.7 L625.6,24.6 L628.8,24.6 L632.0,24.5 L635.2,24.5 L638.4,24.5 L641.6,24.4 L644.8,24.4 L648.0,24.4 L651.2,24.3 L654.4,24.3 L657.6,24.3 L660.8,24.3 L664.0,24.2 L667.2,24.2 L670.4,24.2 L673.6,24.2 L676.8,24.2 L680.0,24.2 L683.2,24.2 L686.4,24.1 L689.6,24.1 L692.8,24.1 L696.0,24.1" fill="none" stroke="#0F0F0F" stroke-width="2" stroke-dasharray="" stroke-linecap="round"/><path d="M56.0,307.6 L59.2,306.7 L62.4,305.8 L65.6,304.9 L68.8,303.9 L72.0,302.9 L75.2,302.0 L78.4,300.9 L81.6,299.9 L84.8,298.9 L88.0,297.8 L91.2,296.7 L94.4,295.6 L97.6,294.4 L100.8,293.3 L104.0,292.1 L107.2,290.9 L110.4,289.7 L113.6,288.4 L116.8,287.1 L120.0,285.8 L123.2,284.5 L126.4,283.1 L129.6,281.7 L132.8,280.3 L136.0,278.9 L139.2,277.4 L142.4,275.9 L145.6,274.3 L148.8,272.8 L152.0,271.2 L155.2,269.6 L158.4,267.9 L161.6,266.2 L164.8,264.5 L168.0,262.7 L171.2,260.9 L174.4,259.1 L177.6,257.2 L180.8,255.3 L184.0,253.4 L187.2,251.4 L190.4,249.4 L193.6,247.4 L196.8,245.3 L200.0,243.2 L203.2,241.0 L206.4,238.8 L209.6,236.5 L212.8,234.2 L216.0,231.9 L219.2,229.5 L222.4,227.1 L225.6,224.6 L228.8,222.1 L232.0,219.5 L235.2,216.9 L238.4,214.3 L241.6,211.6 L244.8,208.9 L248.0,206.1 L251.2,203.3 L254.4,200.4 L257.6,197.5 L260.8,194.5 L264.0,191.5 L267.2,188.5 L270.4,185.4 L273.6,182.2 L276.8,179.1 L280.0,175.9 L283.2,172.6 L286.4,169.3 L289.6,166.0 L292.8,162.7 L296.0,159.3 L299.2,155.9 L302.4,152.4 L305.6,149.0 L308.8,145.5 L312.0,142.0 L315.2,138.5 L318.4,135.0 L321.6,131.5 L324.8,128.0 L328.0,124.5 L331.2,121.0 L334.4,117.5 L337.6,114.1 L340.8,110.6 L344.0,107.2 L347.2,103.9 L350.4,100.6 L353.6,97.3 L356.8,94.1 L360.0,90.9 L363.2,87.8 L366.4,84.8 L369.6,81.9 L372.8,79.0 L376.0,76.2 L379.2,73.5 L382.4,70.8 L385.6,68.3 L388.8,65.8 L392.0,63.5 L395.2,61.2 L398.4,59.0 L401.6,57.0 L404.8,55.0 L408.0,53.1 L411.2,51.3 L414.4,49.5 L417.6,47.9 L420.8,46.4 L424.0,44.9 L427.2,43.5 L430.4,42.2 L433.6,41.0 L436.8,39.8 L440.0,38.7 L443.2,37.7 L446.4,36.8 L449.6,35.9 L452.8,35.0 L456.0,34.2 L459.2,33.5 L462.4,32.8 L465.6,32.2 L468.8,31.6 L472.0,31.0 L475.2,30.5 L478.4,30.0 L481.6,29.6 L484.8,29.2 L488.0,28.8 L491.2,28.4 L494.4,28.1 L497.6,27.8 L500.8,27.5 L504.0,27.3 L507.2,27.0 L510.4,26.8 L513.6,26.6 L516.8,26.4 L520.0,26.2 L523.2,26.0 L526.4,25.9 L529.6,25.7 L532.8,25.6 L536.0,25.5 L539.2,25.4 L542.4,25.3 L545.6,25.2 L548.8,25.1 L552.0,25.0 L555.2,24.9 L558.4,24.9 L561.6,24.8 L564.8,24.7 L568.0,24.7 L571.2,24.6 L574.4,24.6 L577.6,24.5 L580.8,24.5 L584.0,24.5 L587.2,24.4 L590.4,24.4 L593.6,24.4 L596.8,24.3 L600.0,24.3 L603.2,24.3 L606.4,24.3 L609.6,24.2 L612.8,24.2 L616.0,24.2 L619.2,24.2 L622.4,24.2 L625.6,24.2 L628.8,24.1 L632.0,24.1 L635.2,24.1 L638.4,24.1 L641.6,24.1 L644.8,24.1 L648.0,24.1 L651.2,24.1 L654.4,24.1 L657.6,24.1 L660.8,24.1 L664.0,24.1 L667.2,24.1 L670.4,24.1 L673.6,24.0 L676.8,24.0 L680.0,24.0 L683.2,24.0 L686.4,24.0 L689.6,24.0 L692.8,24.0 L696.0,24.0" fill="none" stroke="#154D39" stroke-width="3" stroke-dasharray="" stroke-linecap="round"/>
  <g font-size="14" font-weight="500"><g transform="translate(74,42)"><line x1="0" x2="26" y1="0" y2="0" stroke="#154D39" stroke-width="3" stroke-dasharray="5 4"/><text x="36" y="4" fill="#0F0F0F">m = 0.25</text></g><g transform="translate(74,66)"><line x1="0" x2="26" y1="0" y2="0" stroke="#0F0F0F" stroke-width="3" stroke-dasharray=""/><text x="36" y="4" fill="#0F0F0F">m = 1 · logistic</text></g><g transform="translate(74,90)"><line x1="0" x2="26" y1="0" y2="0" stroke="#154D39" stroke-width="3" stroke-dasharray=""/><text x="36" y="4" fill="#0F0F0F">m = 4</text></g></g>
  <text x="376.0" y="394" text-anchor="middle" font-size="13" fill="rgba(15,15,15,.58)">linear predictor  z = a + Σ bᵢxᵢ</text>
  <text transform="translate(14 188.0) rotate(-90)" text-anchor="middle" font-size="13" fill="rgba(15,15,15,.58)">P(y = 1 | x)</text>
</svg>
    </figure>
  </div>
</section>

<section class="section soft">
  <div class="wrap">
    <div class="pillars" style="--cols:3">
      <div class="pillar reveal">
        <span class="n">01 — Key advantages</span>
        <h3 class="h4" style="margin-bottom:12px">Enhanced model fit</h3>
        <p>Models asymmetric or differently shaped transitions.</p>
        <h3 class="h4" style="margin:24px 0 12px">Reduced overfitting</h3>
        <p>Captures nuanced distributions, improving performance in complex scenarios.</p>
      </div>
      <div class="pillar reveal" style="--d:.06s">
        <span class="n">02 — Implementation</span>
        <h3 class="h4" style="margin-bottom:12px">Parameter tuning</h3>
        <p>Grid search and gradient descent optimise <em>m</em> alongside the traditional coefficients.</p>
        <h3 class="h4" style="margin:24px 0 12px">Interpretability</h3>
        <p>Explains model decisions by analysing the impact of <em>m</em> on final predictions.</p>
      </div>
      <div class="pillar reveal" style="--d:.12s">
        <span class="n">03 — Applications</span>
        <h3 class="h4" style="margin-bottom:12px">Biological &amp; economic models</h3>
        <p>Population dynamics and asymmetric growth or decline trends.</p>
        <h3 class="h4" style="margin:24px 0 12px">Impact</h3>
        <p>Better prediction accuracy on datasets with unique growth patterns, leading to more informed decisions.</p>
      </div>
    </div>
  </div>
</section>
