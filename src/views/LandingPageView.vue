<template>
  <div class="landing-page">
    <!-- Language Toggle -->
    <div class="language-toggle-container">
      <LanguageToggle />
    </div>

    <!-- ==================== HERO ==================== -->
    <section class="hero-section">
      <div class="hero-bg-glow"></div>
      <div class="hero-content">
        <div class="hero-badge">
          <i class="fas fa-rocket"></i> {{ t('landing.hero.badge') }}
        </div>
        <h1 class="hero-title">
          {{ t('landing.hero.title') }}
        </h1>
        <p class="hero-subtitle">
          {{ t('landing.hero.subtitle') }}
        </p>
        <div class="hero-actions">
          <a href="#how-it-works" class="btn-primary">
            <i class="fas fa-play-circle mr-2"></i>{{ t('landing.hero.see_how') }}
          </a>
          <a href="#get-started" class="btn-secondary">
            <i class="fas fa-paper-plane mr-2"></i>{{ t('landing.hero.apply_now') }}
          </a>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <div class="stat-number">12+</div>
            <div class="stat-label">{{ t('landing.stats.skills') }}</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-number">$$$</div>
            <div class="stat-label">{{ t('landing.stats.payouts') }}</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-number">100%</div>
            <div class="stat-label">{{ t('landing.stats.remote') }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== WHY HUMANS ==================== -->
    <section class="content-section">
      <div class="section-inner">
        <div class="section-label"><i class="fas fa-users mr-2"></i>The Human Advantage</div>
        <h2 class="section-title">AI Is Powerful. But It Still Needs <span class="gradient-text">You.</span></h2>
        <p class="section-description">
          AI can generate images, write scripts, and produce videos at incredible speed.
          But it can't do any of this <em>well</em> without a human who knows what "good" looks like.
        </p>

        <div class="cards-grid two-col">
          <div class="info-card">
            <div class="card-icon blue"><i class="fas fa-brain"></i></div>
            <h3>Directing the AI</h3>
            <p>
              Someone needs to craft the right prompt, choose the right tool, and iterate until the output
              is actually usable. That creative judgment is a skill — and it's yours.
            </p>
          </div>
          <div class="info-card">
            <div class="card-icon purple"><i class="fas fa-check-double"></i></div>
            <h3>Quality Control</h3>
            <p>
              AI doesn't know when something looks "off." Humans catch the awkward hand in a generated image,
              the factual error in a script, or the pacing issue in a video. You're the quality gate.
            </p>
          </div>
          <div class="info-card">
            <div class="card-icon green"><i class="fas fa-puzzle-piece"></i></div>
            <h3>Creative Assembly</h3>
            <p>
              Great content isn't just one asset — it's how pieces fit together. Choosing the right image
              for a scene, the right voice for a character, the right cut for a transition. That's human craft.
            </p>
          </div>
          <div class="info-card">
            <div class="card-icon orange"><i class="fas fa-heart"></i></div>
            <h3>Taste & Judgment</h3>
            <p>
              AI generates options. You make decisions. Knowing what resonates with an audience,
              what feels authentic, and what tells a compelling story — that's irreplaceable.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== WHY THIS IS EASIER ==================== -->
    <section class="content-section alt-bg">
      <div class="section-inner">
        <div class="section-label"><i class="fas fa-bolt mr-2"></i>The Easier Path</div>
        <h2 class="section-title">Monetizing AI Skills Shouldn't Be <span class="gradient-text">This Hard</span></h2>
        <p class="section-description">
          Right now, people with AI skills have two options — and both are brutal.
          We built a third way.
        </p>

        <div class="comparison-grid">
          <div class="comparison-card bad">
            <div class="comparison-header">
              <i class="fas fa-times-circle"></i>
              <h3>Build an App</h3>
            </div>
            <ul>
              <li>Months of development before earning anything</li>
              <li>Need coding, marketing, and business skills</li>
              <li>Getting users is the hardest part</li>
              <li>Most apps fail — high risk, uncertain reward</li>
            </ul>
          </div>

          <div class="comparison-card bad">
            <div class="comparison-header">
              <i class="fas fa-times-circle"></i>
              <h3>Build an AI Social Account</h3>
            </div>
            <ul>
              <li>Months of posting with zero income</li>
              <li>Algorithm changes can kill your reach overnight</li>
              <li>Need to be entertaining AND consistent</li>
              <li>Monetization requires massive following first</li>
            </ul>
          </div>

          <div class="comparison-card good">
            <div class="comparison-header">
              <i class="fas fa-check-circle"></i>
              <h3>Creator Hub</h3>
            </div>
            <ul>
              <li>Clear tasks with set pay — you know what you'll earn</li>
              <li>Use skills you already have, no audience needed</li>
              <li>Start earning from your very first approved task</li>
              <li>Work when you want, on what you want</li>
            </ul>
          </div>
        </div>

        <div class="bottom-callout">
          <i class="fas fa-lightbulb"></i>
          <div>
            <strong>The difference?</strong> We removed the hardest part.
            You don't need to find customers, build a product, or grow an audience.
            Just do great creative work — and get paid for it.
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== HOW IT WORKS ==================== -->
    <section id="how-it-works" class="content-section">
      <div class="section-inner">
        <div class="section-label"><i class="fas fa-route mr-2"></i>Step by Step</div>
        <h2 class="section-title">How It <span class="gradient-text">Works</span></h2>
        <p class="section-description">
          From application to your first payout — here's exactly what happens.
        </p>

        <div class="steps-timeline">
          <div class="step-item">
            <div class="step-number">1</div>
            <div class="step-content">
              <h3>Apply with a Quick Form</h3>
              <p>
                Fill out a short Google Doc form. Tell us who you are, what you're good at, and what kind of
                creative work excites you. No resume needed — just be honest.
              </p>
            </div>
          </div>

          <div class="step-item">
            <div class="step-number">2</div>
            <div class="step-content">
              <h3>Pick Your Skill Channels</h3>
              <p>
                Choose the areas that match your strengths — AI image generation, video editing,
                voiceover, social content, and more. You can always add new skills later.
              </p>
            </div>
          </div>

          <div class="step-item">
            <div class="step-number">3</div>
            <div class="step-content">
              <h3>Complete a Short Training & Test</h3>
              <p>
                Each channel has a brief training module and a skill test. This isn't about gatekeeping — 
                it's about making sure you understand our quality standards so your work gets approved quickly.
              </p>
            </div>
          </div>

          <div class="step-item">
            <div class="step-number">4</div>
            <div class="step-content">
              <h3>Get Access & Start Taking Tasks</h3>
              <p>
                Once you pass, you're in. Browse available tasks in your channels, pick what interests you,
                and submit your work. Each task has a clear brief, requirements, and a set bounty.
              </p>
            </div>
          </div>

          <div class="step-item">
            <div class="step-number">5</div>
            <div class="step-content">
              <h3>Get Paid Monthly</h3>
              <p>
                Approved tasks add to your wallet balance. Payouts happen monthly — 
                reliable, transparent, and no chasing invoices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== SKILLS WE NEED ==================== -->
    <section class="content-section alt-bg">
      <div class="section-inner">
        <div class="section-label"><i class="fas fa-palette mr-2"></i>What We're Looking For</div>
        <h2 class="section-title">Skills That <span class="gradient-text">Pay</span></h2>
        <p class="section-description">
          If you can do any of these — even as a hobbyist — you're exactly who we're looking for.
        </p>

        <div class="skills-grid">
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-image"></i></div>
            <h3>AI Image Creation</h3>
            <p>Midjourney, DALL·E, Stable Diffusion — generate images that look intentional, not accidental.</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-video"></i></div>
            <h3>AI Video Generation</h3>
            <p>Sora, Runway, Pika — create AI video clips that are smooth, coherent, and on-brief.</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-film"></i></div>
            <h3>Video Editing</h3>
            <p>Cut, pace, and polish raw footage or AI-generated clips into watchable, engaging content.</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-microphone"></i></div>
            <h3>Voice & Acting</h3>
            <p>Voice narration, character acting, or directing AI voice tools to produce natural-sounding audio.</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-pen-fancy"></i></div>
            <h3>Script & Content Writing</h3>
            <p>Write or refine scripts, dialogue, educational content, and social media copy.</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-share-alt"></i></div>
            <h3>Social Media Content</h3>
            <p>Create scroll-stopping posts, reels, and shorts that are optimized for engagement.</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-music"></i></div>
            <h3>Audio & Sound Design</h3>
            <p>Compose background music, sound effects, or audio landscapes using AI or traditional tools.</p>
          </div>
          <div class="skill-card">
            <div class="skill-icon"><i class="fas fa-language"></i></div>
            <h3>Translation & Localization</h3>
            <p>Adapt content for different languages and cultures — beyond what machine translation can do.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== WHAT WE BUILD ==================== -->
    <section class="content-section">
      <div class="section-inner">
        <div class="section-label"><i class="fas fa-cubes mr-2"></i>The Bigger Picture</div>
        <h2 class="section-title">What We're <span class="gradient-text">Building</span></h2>
        <p class="section-description">
          Your individual tasks combine into something much greater than their parts.
        </p>

        <div class="vision-block">
          <div class="vision-visual">
            <div class="puzzle-container">
              <div class="puzzle-piece p1"><i class="fas fa-image"></i><span>Images</span></div>
              <div class="puzzle-piece p2"><i class="fas fa-video"></i><span>Videos</span></div>
              <div class="puzzle-piece p3"><i class="fas fa-microphone"></i><span>Voice</span></div>
              <div class="puzzle-piece p4"><i class="fas fa-pen-fancy"></i><span>Scripts</span></div>
              <div class="puzzle-piece p5"><i class="fas fa-music"></i><span>Audio</span></div>
              <div class="puzzle-center">
                <i class="fas fa-graduation-cap"></i>
                <span>Interactive Learning</span>
              </div>
            </div>
          </div>
          <div class="vision-text">
            <h3>Interactive Learning Experiences</h3>
            <p>
              We take the images, videos, voiceovers, scripts, and audio that our creators produce — 
              and weave them into rich, <strong>interactive learning products</strong>.
            </p>
            <p>
              Think of it like this: a single AI-generated image is nice. A voiceover clip is useful.
              A script is helpful. But when you combine them into an interactive lesson where students
              can explore, listen, watch, and engage — that's a <strong>product worth paying for</strong>.
            </p>
            <div class="vision-principle">
              <div class="principle-icon"><i class="fas fa-infinity"></i></div>
              <div>
                <strong>The whole is worth more than the sum of its parts.</strong>
                Each piece you create is a building block. Together, they become immersive
                educational experiences that couldn't exist without every contributor.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== CTA ==================== -->
    <section id="get-started" class="cta-section">
      <div class="cta-inner">
        <div class="cta-glow"></div>
        <h2 class="cta-title">Ready to Start Earning?</h2>
        <p class="cta-subtitle">
          Apply now, pick your skills, pass a quick test, and start getting paid for work you already know how to do.
        </p>
        <div class="cta-actions">
          <a href="https://forms.gle/" target="_blank" class="btn-primary large">
            <i class="fas fa-paper-plane mr-2"></i>Apply via Google Form
          </a>
        </div>
        <div class="cta-note">
          <i class="fas fa-lock mr-1"></i>
          Invite-only for now. We review every application personally.
        </div>
      </div>
    </section>

    <!-- ==================== FOOTER ==================== -->
    <footer class="landing-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <i class="fas fa-cube mr-2"></i>Creator Hub
        </div>
        <div class="footer-copy">Building the future of interactive learning, one creator at a time.</div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import LanguageToggle from '../components/LanguageToggle.vue'
import { useLocalization } from '../composables/useLocalization'

const { t, initLanguage } = useLocalization()

// Initialize language on component mount
onMounted(() => {
  initLanguage()
})
</script>

<style scoped>
/* ===== LANGUAGE TOGGLE ===== */
.language-toggle-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  background: rgba(30, 31, 34, 0.9);
  backdrop-filter: blur(10px);
  padding: 8px;
  border-radius: 12px;
  border: 1px solid rgba(57, 57, 60, 0.5);
}

/* ===== Base ===== */
.landing-page {
  color: #dbdee1;
  font-family: inherit;
  line-height: 1.6;
}

.gradient-text {
  background: linear-gradient(135deg, #5865f2, #7c3aed, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ===== HERO ===== */
.hero-section {
  position: relative;
  padding: 80px 40px 60px;
  text-align: center;
  overflow: hidden;
}
.hero-bg-glow {
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(88,101,242,0.15) 0%, transparent 70%);
  pointer-events: none;
}
.hero-content {
  position: relative;
  max-width: 720px;
  margin: 0 auto;
}
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(88,101,242,0.12);
  border: 1px solid rgba(88,101,242,0.3);
  color: #818cf8;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 16px;
  border-radius: 100px;
  margin-bottom: 24px;
}
.hero-title {
  font-size: 48px;
  font-weight: 800;
  color: #f2f3f5;
  line-height: 1.15;
  margin-bottom: 20px;
  letter-spacing: -0.02em;
}
.hero-subtitle {
  font-size: 18px;
  color: #949ba4;
  max-width: 560px;
  margin: 0 auto 32px;
  line-height: 1.7;
}
.hero-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 48px;
  flex-wrap: wrap;
}
.hero-stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 32px;
  flex-wrap: wrap;
}
.stat-item {
  text-align: center;
}
.stat-number {
  font-size: 28px;
  font-weight: 800;
  color: #f2f3f5;
}
.stat-label {
  font-size: 12px;
  color: #72767d;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-top: 2px;
}
.stat-divider {
  width: 1px;
  height: 36px;
  background: #3f4147;
}

/* ===== BUTTONS ===== */
.btn-primary {
  display: inline-flex;
  align-items: center;
  padding: 12px 28px;
  background: linear-gradient(135deg, #5865f2, #7c3aed);
  color: white;
  font-weight: 600;
  font-size: 15px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.2s;
  border: none;
  cursor: pointer;
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(88,101,242,0.3);
}
.btn-primary.large {
  padding: 16px 36px;
  font-size: 17px;
  border-radius: 10px;
}
.btn-secondary {
  display: inline-flex;
  align-items: center;
  padding: 12px 28px;
  background: #35373c;
  color: #b5bac1;
  font-weight: 600;
  font-size: 15px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.2s;
  border: 1px solid #3f4147;
  cursor: pointer;
}
.btn-secondary:hover {
  background: #3f4147;
  color: #f2f3f5;
  transform: translateY(-2px);
}

/* ===== CONTENT SECTIONS ===== */
.content-section {
  padding: 72px 40px;
}
.content-section.alt-bg {
  background: #2b2d31;
}
.section-inner {
  max-width: 960px;
  margin: 0 auto;
}
.section-label {
  display: inline-flex;
  align-items: center;
  font-size: 12px;
  font-weight: 700;
  color: #818cf8;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 12px;
}
.section-title {
  font-size: 36px;
  font-weight: 800;
  color: #f2f3f5;
  line-height: 1.2;
  margin-bottom: 16px;
  letter-spacing: -0.01em;
}
.section-description {
  font-size: 16px;
  color: #949ba4;
  max-width: 640px;
  line-height: 1.7;
  margin-bottom: 40px;
}

/* ===== CARDS GRID ===== */
.cards-grid {
  display: grid;
  gap: 16px;
}
.cards-grid.two-col {
  grid-template-columns: 1fr 1fr;
}
.info-card {
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.2s;
}
.content-section.alt-bg .info-card {
  background: #313338;
}
.info-card:hover {
  border-color: #5865f2;
  transform: translateY(-2px);
}
.info-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: #f2f3f5;
  margin-bottom: 8px;
}
.info-card p {
  font-size: 14px;
  color: #949ba4;
  line-height: 1.6;
}
.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  margin-bottom: 14px;
}
.card-icon.blue { background: rgba(88,101,242,0.15); color: #818cf8; }
.card-icon.purple { background: rgba(124,58,237,0.15); color: #a78bfa; }
.card-icon.green { background: rgba(87,242,135,0.15); color: #57f287; }
.card-icon.orange { background: rgba(250,166,26,0.15); color: #faa61a; }

/* ===== COMPARISON ===== */
.comparison-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}
.comparison-card {
  border-radius: 12px;
  padding: 24px;
  border: 1px solid #3f4147;
}
.comparison-card.bad {
  background: rgba(237,66,69,0.04);
  border-color: rgba(237,66,69,0.2);
}
.comparison-card.good {
  background: rgba(87,242,135,0.04);
  border-color: rgba(87,242,135,0.25);
}
.comparison-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.comparison-header h3 {
  font-size: 16px;
  font-weight: 700;
  color: #f2f3f5;
}
.comparison-card.bad .comparison-header i {
  color: #ed4245;
  font-size: 18px;
}
.comparison-card.good .comparison-header i {
  color: #57f287;
  font-size: 18px;
}
.comparison-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.comparison-card ul li {
  font-size: 13px;
  color: #b5bac1;
  padding-left: 20px;
  position: relative;
  line-height: 1.5;
}
.comparison-card.bad ul li::before {
  content: '×';
  position: absolute;
  left: 0;
  color: #ed4245;
  font-weight: 700;
  font-size: 14px;
}
.comparison-card.good ul li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #57f287;
  font-weight: 700;
  font-size: 13px;
}

.bottom-callout {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  background: rgba(88,101,242,0.08);
  border: 1px solid rgba(88,101,242,0.2);
  border-radius: 10px;
  padding: 18px 22px;
  font-size: 14px;
  color: #b5bac1;
  line-height: 1.6;
}
.bottom-callout i {
  color: #818cf8;
  font-size: 20px;
  margin-top: 2px;
  flex-shrink: 0;
}
.bottom-callout strong {
  color: #f2f3f5;
}

/* ===== STEPS TIMELINE ===== */
.steps-timeline {
  display: flex;
  flex-direction: column;
  gap: 0;
  position: relative;
}
.steps-timeline::before {
  content: '';
  position: absolute;
  left: 23px;
  top: 24px;
  bottom: 24px;
  width: 2px;
  background: linear-gradient(to bottom, #5865f2, #7c3aed, #a855f7);
  border-radius: 1px;
}
.step-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 16px 0;
  position: relative;
}
.step-number {
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: 14px;
  background: linear-gradient(135deg, #5865f2, #7c3aed);
  color: white;
  font-size: 18px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
}
.step-content {
  flex: 1;
  padding-top: 4px;
}
.step-content h3 {
  font-size: 17px;
  font-weight: 700;
  color: #f2f3f5;
  margin-bottom: 6px;
}
.step-content p {
  font-size: 14px;
  color: #949ba4;
  line-height: 1.65;
}

/* ===== SKILLS GRID ===== */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}
.skill-card {
  background: #313338;
  border: 1px solid #3f4147;
  border-radius: 12px;
  padding: 22px 18px;
  text-align: center;
  transition: all 0.2s;
}
.skill-card:hover {
  border-color: #5865f2;
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
}
.skill-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(88,101,242,0.12);
  color: #818cf8;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 14px;
}
.skill-card h3 {
  font-size: 14px;
  font-weight: 700;
  color: #f2f3f5;
  margin-bottom: 6px;
}
.skill-card p {
  font-size: 12px;
  color: #72767d;
  line-height: 1.5;
}

/* ===== VISION BLOCK ===== */
.vision-block {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 40px;
  align-items: center;
}
.puzzle-container {
  position: relative;
  width: 280px;
  height: 280px;
  margin: 0 auto;
}
.puzzle-piece {
  position: absolute;
  width: 80px;
  height: 80px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 600;
  border: 1px solid;
  transition: all 0.3s;
}
.puzzle-piece:hover {
  transform: scale(1.1);
}
.puzzle-piece i {
  font-size: 20px;
}
.puzzle-piece.p1 {
  top: 0; left: 20px;
  background: rgba(88,101,242,0.12); border-color: rgba(88,101,242,0.3); color: #818cf8;
}
.puzzle-piece.p2 {
  top: 0; right: 20px;
  background: rgba(124,58,237,0.12); border-color: rgba(124,58,237,0.3); color: #a78bfa;
}
.puzzle-piece.p3 {
  bottom: 0; left: 20px;
  background: rgba(87,242,135,0.12); border-color: rgba(87,242,135,0.3); color: #57f287;
}
.puzzle-piece.p4 {
  bottom: 0; right: 20px;
  background: rgba(250,166,26,0.12); border-color: rgba(250,166,26,0.3); color: #faa61a;
}
.puzzle-piece.p5 {
  top: 50%; left: 0; transform: translateY(-50%);
  background: rgba(237,66,69,0.12); border-color: rgba(237,66,69,0.3); color: #ed4245;
}
.puzzle-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 110px;
  height: 110px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(88,101,242,0.15), rgba(124,58,237,0.15));
  border: 2px solid rgba(88,101,242,0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: #f2f3f5;
  font-size: 11px;
  font-weight: 700;
  text-align: center;
}
.puzzle-center i {
  font-size: 28px;
  color: #818cf8;
}

.vision-text h3 {
  font-size: 22px;
  font-weight: 700;
  color: #f2f3f5;
  margin-bottom: 14px;
}
.vision-text p {
  font-size: 15px;
  color: #949ba4;
  line-height: 1.7;
  margin-bottom: 14px;
}
.vision-text strong {
  color: #dbdee1;
}
.vision-principle {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  background: rgba(88,101,242,0.08);
  border: 1px solid rgba(88,101,242,0.2);
  border-radius: 10px;
  padding: 16px 18px;
  font-size: 14px;
  color: #b5bac1;
  line-height: 1.6;
  margin-top: 8px;
}
.vision-principle strong {
  color: #f2f3f5;
  display: block;
  margin-bottom: 4px;
}
.principle-icon {
  width: 40px;
  height: 40px;
  min-width: 40px;
  border-radius: 10px;
  background: rgba(88,101,242,0.15);
  color: #818cf8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

/* ===== CTA ===== */
.cta-section {
  padding: 80px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
  background: #2b2d31;
}
.cta-inner {
  position: relative;
  max-width: 600px;
  margin: 0 auto;
}
.cta-glow {
  position: absolute;
  top: -200px;
  left: 50%;
  transform: translateX(-50%);
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(88,101,242,0.12) 0%, transparent 70%);
  pointer-events: none;
}
.cta-title {
  font-size: 36px;
  font-weight: 800;
  color: #f2f3f5;
  margin-bottom: 14px;
}
.cta-subtitle {
  font-size: 16px;
  color: #949ba4;
  line-height: 1.7;
  margin-bottom: 32px;
}
.cta-actions {
  margin-bottom: 20px;
}
.cta-note {
  font-size: 12px;
  color: #72767d;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

/* ===== FOOTER ===== */
.landing-footer {
  padding: 28px 40px;
  border-top: 1px solid #3f4147;
}
.footer-inner {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-brand {
  font-size: 15px;
  font-weight: 700;
  color: #f2f3f5;
}
.footer-copy {
  font-size: 12px;
  color: #72767d;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 900px) {
  .hero-title { font-size: 36px; }
  .section-title { font-size: 28px; }
  .cards-grid.two-col { grid-template-columns: 1fr; }
  .comparison-grid { grid-template-columns: 1fr; }
  .skills-grid { grid-template-columns: 1fr 1fr; }
  .vision-block { grid-template-columns: 1fr; }
  .puzzle-container { margin-bottom: 20px; }
  .footer-inner { flex-direction: column; gap: 8px; text-align: center; }
}

@media (max-width: 600px) {
  .hero-section { padding: 48px 20px 40px; }
  .content-section { padding: 48px 20px; }
  .hero-title { font-size: 28px; }
  .section-title { font-size: 24px; }
  .skills-grid { grid-template-columns: 1fr; }
  .hero-stats { gap: 20px; }
  .stat-divider { display: none; }
  .cta-section { padding: 48px 20px; }
}
</style>
