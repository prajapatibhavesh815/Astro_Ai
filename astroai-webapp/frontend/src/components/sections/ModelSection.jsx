const ModelSection = () => {
  return (
    <section id="model" style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 24px' }}>
      <div className="reveal">
        <div className="section-tag">✦ Custom AI Model</div>
        <div className="section-title">
          Train Your Own <span className="purple-accent">AstroAI Model</span>
        </div>
        <div className="section-sub">
          No API key needed — build and deploy a custom fine-tuned Mistral 7B that knows Vedic astrology, your users' charts, and Jyotish principles deeply.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '48px' }}>
        <div className="reveal reveal-left">
          <div className="glass-card" style={{ borderColor: 'rgba(0,212,255,0.3)' }}>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--cyan)', marginBottom: '16px' }}>
              RECOMMENDED BASE MODEL
            </div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
              Mistral 7B Instruct v0.3
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: 1.6, marginBottom: '16px' }}>
              Best quality/speed balance for astrology chatbot. Apache 2.0 license — commercial use fully allowed. Runs on a single NVIDIA T4 GPU (AWS g4dn.xlarge).
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="tag-pill tag-cyan">7B Parameters</span>
              <span className="tag-pill tag-green">Apache 2.0</span>
              <span className="tag-pill tag-purple">16GB VRAM</span>
              <span className="tag-pill tag-gold">HuggingFace</span>
            </div>
          </div>
        </div>
        <div className="reveal reveal-right">
          <div className="glass-card" style={{ borderColor: 'rgba(255,215,0,0.3)' }}>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '13px', fontWeight: 700, color: 'var(--gold)', marginBottom: '16px' }}>
              TRAINING APPROACH
            </div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
              QLoRA Fine-Tuning
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text2)', lineHeight: 1.6, marginBottom: '16px' }}>
              4-bit quantization + Low-Rank Adaptation. Trains the model on your astrology data using only 16GB GPU RAM. Takes 4-8 hours for 10,000 examples.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="tag-pill tag-gold">4-bit Quantization</span>
              <span className="tag-pill tag-purple">LoRA Rank 16</span>
              <span className="tag-pill tag-cyan">trl + peft</span>
              <span className="tag-pill tag-green">Weights & Biases</span>
            </div>
          </div>
        </div>
      </div>

      <div className="training-steps reveal">
        <div className="step-item">
          <div className="step-num">1</div>
          <div className="step-content">
            <div className="step-title">Collect Training Data (10,000–50,000 examples)</div>
            <div className="step-desc">Gather Vedic astrology Q&A pairs, chart interpretations, horoscope texts, Kundli analysis, remedy suggestions. Use JSONL format. Hire 2-3 Jyotish experts to annotate 500+ real readings for quality data.</div>
            <code className="step-code">{'{"instruction": "What does Moon in Cancer in 4th house mean?", "input": "Aries lagna, Moon Cancer", "output": "Moon in Cancer is in its own sign (mooltrikona)..."}'}</code>
          </div>
        </div>
        <div className="step-item">
          <div className="step-num">2</div>
          <div className="step-content">
            <div className="step-title">Download Base Model from HuggingFace</div>
            <div className="step-desc">Download Mistral 7B Instruct v0.3 weights. Takes ~14GB of disk space. Run on an AWS EC2 g4dn.xlarge or Google Colab Pro+ for training.</div>
            <code className="step-code">{'from huggingface_hub import snapshot_download\nsnapshot_download("mistralai/Mistral-7B-Instruct-v0.3", local_dir="./base-model")'}</code>
          </div>
        </div>
        <div className="step-item">
          <div className="step-num">3</div>
          <div className="step-content">
            <div className="step-title">Fine-Tune with QLoRA (4-8 hours on T4 GPU)</div>
            <div className="step-desc">Use the trl SFTTrainer with 4-bit quantization and LoRA. Train for 3 epochs, batch size 4, learning rate 2e-4. Monitor loss with Weights & Biases dashboard.</div>
            <code className="step-code">{'trainer = SFTTrainer(model=model, train_dataset=dataset, args=SFTConfig(num_train_epochs=3, learning_rate=2e-4))\ntrainer.train()'}</code>
          </div>
        </div>
        <div className="step-item">
          <div className="step-num">4</div>
          <div className="step-content">
            <div className="step-title">Deploy with vLLM + FastAPI</div>
            <div className="step-desc">Serve your model using vLLM for high-throughput inference. Wrap in FastAPI for REST endpoints. Your Node.js backend calls this internal API — no external API key ever needed.</div>
            <code className="step-code">{'uvicorn serve_model:app --host 0.0.0.0 --port 8000\n# Node.js calls: http://internal-vpc:8000/generate'}</code>
          </div>
        </div>
        <div className="step-item">
          <div className="step-num">5</div>
          <div className="step-content">
            <div className="step-title">Collect User Feedback → Retrain (RLHF Loop)</div>
            <div className="step-desc">Every AI response has thumbs up/down. Store ratings + corrections in MongoDB. After 500+ rated examples, run another fine-tuning cycle. Your model improves continuously from real usage.</div>
            <code className="step-code">{'POST /api/ai/feedback { messageId, rating: 1 | -1, correction?: "Better answer..." }'}</code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelSection;
