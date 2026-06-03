/**
 * 命运之书 (AI Tarot & Destiny Reader)
 * 核心交互逻辑与 API 驱动引擎
 */

// 全局应用状态
const appState = {
  activeSpread: 'single', // 当前牌阵: 'single' (单牌), 'three' (三牌阵)
  settings: {
    apiUrl: '',
    apiKey: '',
    model: 'gpt-4o-mini',
    customModel: '',
    userQuestion: '我近期的运势解析'
  },
  deck: [], // 打乱后的牌组
  drawnCards: [], // 当前抽出的卡牌数据 { cardData, isReversed, slotLabel, isFlipped }
  isShuffling: false,
  isReading: false,
  abortController: null // 用于取消 API 请求
};

// 牌阵配置定义
const SPREAD_CONFIGS = {
  single: [
    { id: 'insight', label: '启示之光' }
  ],
  three: [
    { id: 'past', label: '过去 (渊源)' },
    { id: 'present', label: '现在 (现状)' },
    { id: 'future', label: '未来 (指引)' }
  ]
};

// ==========================================
// 1. 初始化与事件监听
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  loadSettings();
  app.selectSpread('single'); // 默认选中单牌问卜
  
  // 监听关闭模态框的点击 (点击背景关闭)
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        app.toggleModal(overlay.id, false);
      }
    });
  });

  // 根据当前 GitHub username 动态设置 GitHub 链接 (若后续有需要)
  const githubLink = document.getElementById('footer-github-link');
  if (githubLink) {
    githubLink.href = 'https://github.com/' + window.location.pathname.split('/')[1] + '/ai-tarot';
  }
});

// ==========================================
// 2. Canvas 动态星空与流星背景
// ==========================================
function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let stars = [];
  let meteors = [];
  const maxStars = 80;
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  // 星星粒子类
  class Star {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5;
      this.opacity = Math.random();
      this.flickerSpeed = 0.005 + Math.random() * 0.015;
      this.flickerDir = Math.random() > 0.5 ? 1 : -1;
    }
    
    update() {
      // 闪烁逻辑
      this.opacity += this.flickerSpeed * this.flickerDir;
      if (this.opacity >= 1) {
        this.opacity = 1;
        this.flickerDir = -1;
      } else if (this.opacity <= 0.1) {
        this.opacity = 0.1;
        this.flickerDir = 1;
      }
    }
    
    draw() {
      ctx.fillStyle = `rgba(229, 193, 88, ${this.opacity * 0.6})`; // 带一丝金色的星星
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  // 流星类
  class Meteor {
    constructor() {
      this.reset();
    }
    
    reset() {
      this.x = Math.random() * canvas.width * 0.8;
      this.y = 0;
      this.length = 50 + Math.random() * 80;
      this.speed = 4 + Math.random() * 8;
      this.opacity = 1;
      this.angle = Math.PI / 6; // 30度角滑落
    }
    
    update() {
      this.x += this.speed * Math.cos(this.angle);
      this.y += this.speed * Math.sin(this.angle);
      this.opacity -= 0.015;
    }
    
    draw() {
      const endX = this.x - this.length * Math.cos(this.angle);
      const endY = this.y - this.length * Math.sin(this.angle);
      
      const gradient = ctx.createLinearGradient(this.x, this.y, endX, endY);
      gradient.addColorStop(0, `rgba(168, 85, 247, ${this.opacity})`); // 紫色流星头
      gradient.addColorStop(0.3, `rgba(229, 193, 88, ${this.opacity * 0.5})`); // 金色流星身
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
    }
  }
  
  // 初始化星星
  for (let i = 0; i < maxStars; i++) {
    stars.push(new Star());
  }
  
  // 动画循环
  function animate() {
    // 带有轻微拖尾的黑色清除
    ctx.fillStyle = 'rgba(7, 5, 15, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 更新绘制星星
    stars.forEach(star => {
      star.update();
      star.draw();
    });
    
    // 随机生成流星
    if (Math.random() < 0.005 && meteors.length < 2) {
      meteors.push(new Meteor());
    }
    
    // 更新绘制流星
    for (let i = meteors.length - 1; i >= 0; i--) {
      meteors[i].update();
      if (meteors[i].opacity <= 0 || meteors[i].x > canvas.width || meteors[i].y > canvas.height) {
        meteors.splice(i, 1);
      } else {
        meteors[i].draw();
      }
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

// ==========================================
// 3. 设置保存与载入
// ==========================================
function loadSettings() {
  const saved = localStorage.getItem('ai_tarot_settings');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      appState.settings = { ...appState.settings, ...parsed };
    } catch (e) {
      console.error("加载配置失败", e);
    }
  }
  
  // 填充到 DOM
  document.getElementById('input-api-url').value = appState.settings.apiUrl || 'https://api.openai.com/v1';
  document.getElementById('input-api-key').value = appState.settings.apiKey || '';
  
  const selectModel = document.getElementById('select-model');
  const savedModel = appState.settings.model || 'gpt-4o-mini';
  
  // 检查 savedModel 是否已存在于 select 的 options 中
  let modelExists = false;
  for (let i = 0; i < selectModel.options.length; i++) {
    if (selectModel.options[i].value === savedModel) {
      modelExists = true;
      break;
    }
  }
  
  // 如果是自动获取到且保存的第三方模型，动态添加到 select 中
  if (!modelExists && savedModel !== 'custom') {
    const opt = document.createElement('option');
    opt.value = savedModel;
    opt.innerText = `${savedModel} (已保存)`;
    selectModel.insertBefore(opt, selectModel.lastElementChild); // 插在“自定义”前面
  }
  
  selectModel.value = savedModel;
  document.getElementById('input-custom-model').value = appState.settings.customModel || '';
  document.getElementById('input-user-question').value = appState.settings.userQuestion || '我近期的运势解析';
  
  // 检查是否显示自定义模型框
  app.checkCustomModel(selectModel);
}

// ==========================================
// 4. 主要交互逻辑命名空间
// ==========================================
const app = {
  // 切换 Modal 弹窗
  toggleModal(modalId, show) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    if (show) {
      modal.classList.add('open');
    } else {
      modal.classList.remove('open');
    }
  },
  
  // 检查是否显示自定义模型输入框
  checkCustomModel(selectElement) {
    const customContainer = document.getElementById('custom-model-container');
    if (selectElement.value === 'custom') {
      customContainer.style.display = 'flex';
    } else {
      customContainer.style.display = 'none';
    }
  },
  
  // 保存设置
  saveSettings() {
    const apiUrl = document.getElementById('input-api-url').value.trim();
    const apiKey = document.getElementById('input-api-key').value.trim();
    const model = document.getElementById('select-model').value;
    const customModel = document.getElementById('input-custom-model').value.trim();
    const userQuestion = document.getElementById('input-user-question').value.trim();
    
    appState.settings = {
      apiUrl: apiUrl || 'https://api.openai.com/v1',
      apiKey: apiKey,
      model: model,
      customModel: customModel,
      userQuestion: userQuestion || '我近期的运势解析'
    };
    
    localStorage.setItem('ai_tarot_settings', JSON.stringify(appState.settings));
    this.showToast('仪式配置已烙印在本地契约中');
    this.toggleModal('settings-modal', false);
    
    // 如果占卜正在进行，更新提示
    const hintText = document.getElementById('hint-text');
    if (hintText && !appState.isShuffling && appState.drawnCards.length === 0) {
      hintText.innerText = `求问: "${appState.settings.userQuestion}"。点击洗牌开启仪式。`;
    }
  },
  
  // 自动获取可用模型
  async fetchAvailableModels() {
    const apiUrl = document.getElementById('input-api-url').value.trim() || 'https://api.openai.com/v1';
    const apiKey = document.getElementById('input-api-key').value.trim();
    const btn = document.getElementById('btn-fetch-models');
    const statusEl = document.getElementById('model-fetch-status');
    const selectModel = document.getElementById('select-model');
    
    if (!apiKey) {
      this.showToast('需要配置 API Key 才能检测模型');
      statusEl.style.display = 'block';
      statusEl.style.color = '#ef4444';
      statusEl.innerText = '请先输入 API Key 密钥再进行检测';
      return;
    }
    
    // 设置加载状态
    btn.disabled = true;
    const originalText = btn.innerHTML;
    btn.innerHTML = `<div class="spinner" style="width: 10px; height: 10px; border-width: 1.5px; border-top-color: var(--accent-gold); display: inline-block;"></div> 检测中...`;
    statusEl.style.display = 'block';
    statusEl.style.color = 'var(--accent-purple)';
    statusEl.innerText = '正在向群星发问，解析可用模型列表...';
    
    try {
      // 兼容可能带有 /chat/completions 后缀的接口，净化 URL 得到 base
      let base = apiUrl;
      if (base.endsWith('/chat/completions')) {
        base = base.replace(/\/chat\/completions$/, '');
      } else if (base.endsWith('/chat/completions/')) {
        base = base.replace(/\/chat\/completions\/$/, '');
      }
      
      const response = await fetch(`${base}/models`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const resData = await response.json();
      if (!resData || !Array.isArray(resData.data)) {
        throw new Error('返回的接口数据格式不符合标准 models 规范');
      }
      
      // 提取 id，并按字母排序
      const models = resData.data
        .map(m => m.id)
        .filter(id => typeof id === 'string')
        .sort();
        
      if (models.length === 0) {
        throw new Error('未获取到任何有效的模型名称');
      }
      
      // 备份当前选中的值，若在列表中则保持选中
      const currentSelected = selectModel.value;
      
      // 清空 select 中除最后一个 '-- 自定义模型 --' (value === 'custom') 之外的所有默认推荐模型
      // 强制完全采用检测出来的真实可用模型列表
      for (let i = selectModel.options.length - 1; i >= 0; i--) {
        const val = selectModel.options[i].value;
        if (val !== 'custom') {
          selectModel.remove(i);
        }
      }
      
      // 将获取到的真实模型插入到 select 中 (插在 custom 之前)
      models.forEach(modelId => {
        const opt = document.createElement('option');
        opt.value = modelId;
        opt.innerText = modelId;
        selectModel.insertBefore(opt, selectModel.lastElementChild);
      });
      
      // 尝试恢复之前选中的选项，若已不存在则默认选中列表中的第一个新模型
      let selectionRestored = false;
      for (let i = 0; i < selectModel.options.length; i++) {
        if (selectModel.options[i].value === currentSelected) {
          selectModel.value = currentSelected;
          selectionRestored = true;
          break;
        }
      }
      
      if (!selectionRestored && models.length > 0) {
        // 智能首选：优先匹配包含 mini, flash, chat 等轻量高性价比模型
        const preferred = models.find(m => 
          m.toLowerCase().includes('mini') || 
          m.toLowerCase().includes('flash') || 
          m.toLowerCase().includes('chat')
        );
        selectModel.value = preferred || models[0];
      }
      
      this.checkCustomModel(selectModel);
      
      statusEl.style.color = '#10b981';
      statusEl.innerText = `🌌 检测成功！已载入 ${models.length} 个可用模型。`;
      this.showToast(`已成功同步 ${models.length} 个模型`);
      
    } catch (err) {
      console.error(err);
      statusEl.style.color = '#ef4444';
      statusEl.innerText = `检测失败：${err.message}。由于浏览器跨域(CORS)限制，部分三方API可能无法直接获取。您可以继续在下方选择“自定义模型”并手动输入。`;
      this.showToast('无法自动获取模型：' + err.message);
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalText;
    }
  },
  
  // 弹出提示气泡 (Toast)
  showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  },
  
  // 选择牌阵
  selectSpread(spreadType) {
    if (appState.isShuffling || appState.isReading) {
      this.showToast('占卜仪式正在进行，请勿打扰星轨');
      return;
    }
    
    appState.activeSpread = spreadType;
    
    // 切换按钮激活样式
    document.getElementById('btn-spread-single').classList.toggle('active', spreadType === 'single');
    document.getElementById('btn-spread-three').classList.toggle('active', spreadType === 'three');
    
    // 重新渲染卡槽
    const spreadArea = document.getElementById('spread-area');
    spreadArea.innerHTML = '';
    
    const slots = SPREAD_CONFIGS[spreadType];
    slots.forEach((slot, index) => {
      const slotDiv = document.createElement('div');
      slotDiv.className = 'card-slot';
      slotDiv.id = `slot-${slot.id}`;
      slotDiv.innerHTML = `
        <span class="slot-num">${index + 1}</span>
        <span class="slot-label">${slot.label}</span>
      `;
      spreadArea.appendChild(slotDiv);
    });
    
    // 重置状态
    appState.drawnCards = [];
    document.getElementById('interpretation-panel').style.display = 'none';
    document.getElementById('btn-main-action').disabled = false;
    document.getElementById('btn-action-text').innerText = '洗牌并占卜';
    document.getElementById('hint-text').innerText = `已选用 [${spreadType === 'single' ? '单牌问卜' : '三牌阵'}]。求问: "${appState.settings.userQuestion}"`;
  },
  
  // 开始洗牌并分发卡牌
  shuffleAndStart() {
    if (appState.isShuffling || appState.isReading) return;
    
    appState.isShuffling = true;
    appState.drawnCards = [];
    
    // 隐藏之前的解读区
    document.getElementById('interpretation-panel').style.display = 'none';
    document.getElementById('btn-main-action').disabled = true;
    document.getElementById('hint-text').innerText = '正在链接星空，洗炼命运之牌...';
    
    // 清空现有的槽位卡牌
    const slots = SPREAD_CONFIGS[appState.activeSpread];
    slots.forEach(slot => {
      const slotDiv = document.getElementById(`slot-${slot.id}`);
      slotDiv.classList.remove('active');
      const existingCard = slotDiv.querySelector('.card-container');
      if (existingCard) existingCard.remove();
    });
    
    // 播放洗牌动画：给牌堆添加类
    const pile = document.getElementById('deck-pile');
    const pileCards = pile.querySelectorAll('.pile-card');
    
    pileCards.forEach((card, idx) => {
      // 交叉添加左右飞出动画
      const animClass = idx % 2 === 0 ? 'shuffling-animation-1' : 'shuffling-animation-2';
      card.classList.add(animClass);
    });
    
    // 0.8s 动画结束后的逻辑
    setTimeout(() => {
      pileCards.forEach((card, idx) => {
        const animClass = idx % 2 === 0 ? 'shuffling-animation-1' : 'shuffling-animation-2';
        card.classList.remove(animClass);
      });
      
      // 执行洗牌算法
      this.shuffleDeck();
      
      // 开始自动分发卡牌动效
      this.dealCards();
    }, 800);
  },
  
  // Fisher-Yates 洗牌算法
  shuffleDeck() {
    // 克隆完整牌组
    const fullDeck = [...TAROT_DECK];
    for (let i = fullDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [fullDeck[i], fullDeck[j]] = [fullDeck[j], fullDeck[i]];
    }
    appState.deck = fullDeck;
  },
  
  // 分发卡牌动效
  dealCards() {
    const slots = SPREAD_CONFIGS[appState.activeSpread];
    let currentSlotIdx = 0;
    
    const dealNext = () => {
      if (currentSlotIdx >= slots.length) {
        // 所有牌分发完毕
        appState.isShuffling = false;
        document.getElementById('btn-main-action').disabled = false;
        document.getElementById('btn-action-text').innerText = '翻开所有牌';
        
        // 修改主按钮绑定事件为“全部翻牌”
        const mainBtn = document.getElementById('btn-main-action');
        mainBtn.onclick = () => app.flipAllCards();
        
        document.getElementById('hint-text').innerText = '发牌完成，请用意念拂过，逐个点击卡牌翻开以揭示神谕。';
        return;
      }
      
      const slot = slots[currentSlotIdx];
      const slotDiv = document.getElementById(`slot-${slot.id}`);
      slotDiv.classList.add('active');
      
      // 抽出一张牌
      const rawCard = appState.deck.pop();
      const isReversed = Math.random() > 0.5; // 50% 概率逆位
      
      // 构建卡牌 DOM 结构
      const cardContainer = document.createElement('div');
      cardContainer.className = 'card-container';
      cardContainer.innerHTML = `
        <div class="tarot-card ${isReversed ? 'reversed' : ''}" id="card-${slot.id}" onclick="app.flipCard('${slot.id}')">
          <!-- 卡牌背面 -->
          <div class="card-face card-back">
            <svg class="card-back-design" viewBox="0 0 100 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="3" width="94" height="154" rx="9" stroke="currentColor" stroke-width="1" stroke-dasharray="3,3"/>
              <circle cx="50" cy="80" r="30" stroke="currentColor" stroke-width="0.8" />
              <circle cx="50" cy="80" r="22" stroke="currentColor" stroke-width="0.5" stroke-dasharray="2,1" />
              <path d="M50 30 L50 130 M20 80 L80 80" stroke="currentColor" stroke-width="0.6"/>
              <path d="M29 59 L71 101 M29 101 L71 59" stroke="currentColor" stroke-width="0.4"/>
              <polygon points="50,68 53,77 62,80 53,83 50,92 47,83 38,80 47,77" fill="currentColor" opacity="0.8"/>
              <circle cx="50" cy="80" r="2.5" fill="#0f0a24" />
              <circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="0.6"/>
              <circle cx="90" cy="10" r="3" stroke="currentColor" stroke-width="0.6"/>
              <circle cx="10" cy="150" r="3" stroke="currentColor" stroke-width="0.6"/>
              <circle cx="90" cy="150" r="3" stroke="currentColor" stroke-width="0.6"/>
            </svg>
          </div>
          <!-- 卡牌正面 -->
          <div class="card-face card-front">
            <div class="card-border-line"></div>
            <div class="card-front-content">
              <div class="card-header">
                <span>MAJOR ARCANA</span>
                <span>N° ${rawCard.id}</span>
              </div>
              <div class="card-graphic">
                ${rawCard.svgIcon}
              </div>
              <div class="card-footer">
                <span class="card-title">${rawCard.name}</span>
                <span class="card-keyword">${isReversed ? '【逆位】' + rawCard.keywordsReversed[0] : '【正位】' + rawCard.keywordsUpright[0]}</span>
                <span class="card-orientation ${isReversed ? 'reversed' : 'upright'}">
                  ${isReversed ? 'REVERSED 逆位' : 'UPRIGHT 正位'}
                </span>
              </div>
            </div>
          </div>
        </div>
      `;
      
      // 飞入动画起始设置 (从牌堆的位置飞往卡槽)
      const deckArea = document.getElementById('deck-area');
      const pileRect = deckArea.getBoundingClientRect();
      const slotRect = slotDiv.getBoundingClientRect();
      
      const deltaX = pileRect.left - slotRect.left;
      const deltaY = pileRect.top - slotRect.top;
      
      cardContainer.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.3)`;
      cardContainer.style.transition = 'none';
      slotDiv.appendChild(cardContainer);
      
      // 强刷渲染树，接着执行飞入过渡
      cardContainer.getBoundingClientRect();
      
      // 飞入终点坐标（带有随机微小倾斜度增加神秘感）
      const randomRotate = (Math.random() - 0.5) * 6; // -3 到 +3 度
      cardContainer.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
      cardContainer.style.transform = `translate(0, 0) scale(1) rotate(${randomRotate}deg)`;
      
      // 保存至已抽牌组
      appState.drawnCards.push({
        cardData: rawCard,
        isReversed: isReversed,
        slotLabel: slot.label,
        isFlipped: false
      });
      
      currentSlotIdx++;
      setTimeout(dealNext, 200); // 间隔200ms飞出下一张牌
    };
    
    dealNext();
  },
  
  // 翻开单张卡牌
  flipCard(slotId) {
    const cardEl = document.getElementById(`card-${slotId}`);
    if (!cardEl || cardEl.classList.contains('flipped')) return;
    
    cardEl.classList.add('flipped');
    
    // 标记状态
    const slotConfig = SPREAD_CONFIGS[appState.activeSpread];
    const index = slotConfig.findIndex(s => s.id === slotId);
    if (index !== -1) {
      appState.drawnCards[index].isFlipped = true;
    }
    
    this.checkFlipStatus();
  },
  
  // 一键翻开所有牌
  flipAllCards() {
    const slots = SPREAD_CONFIGS[appState.activeSpread];
    slots.forEach(slot => {
      this.flipCard(slot.id);
    });
  },
  
  // 检查牌是否都已翻开
  checkFlipStatus() {
    const allFlipped = appState.drawnCards.length > 0 && appState.drawnCards.every(c => c.isFlipped);
    
    if (allFlipped) {
      // 修改按钮为“开启 AI 占卜解析”
      const mainBtn = document.getElementById('btn-main-action');
      mainBtn.onclick = () => app.startAICompletions();
      document.getElementById('btn-action-text').innerText = '开启 AI 占卜解析';
      document.getElementById('hint-text').innerText = '命运大门已敞开，点击上方开启 AI 占卜，倾听祭司神谕。';
    }
  },
  
  // ==========================================
  // 5. OpenAI 兼容流式解析与降级模拟
  // ==========================================
  async startAICompletions() {
    if (appState.isReading) return;
    
    appState.isReading = true;
    document.getElementById('btn-main-action').disabled = true;
    
    // 展示解读结果面板并平滑滚动
    const panel = document.getElementById('interpretation-panel');
    panel.style.display = 'flex';
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // 初始化状态与打字容器
    const textContainer = document.getElementById('reading-content');
    textContainer.innerText = '';
    
    const statusIndicator = document.getElementById('ai-status');
    statusIndicator.style.display = 'flex';
    
    const shareBtn = document.getElementById('btn-share');
    shareBtn.style.display = 'none';
    
    // 如果没有配置 API Key，直接走本地降级模拟占卜
    if (!appState.settings.apiKey) {
      setTimeout(() => {
        statusIndicator.style.display = 'none';
        this.runMockDivination();
      }, 1500); // 假装网络请求1.5秒增加沉浸感
      return;
    }
    
    // 构造 Prompt
    const question = appState.settings.userQuestion || '综合运势';
    const spreadName = appState.activeSpread === 'single' ? '单牌问卜' : '过去/现在/未来 三牌阵';
    
    const cardsPrompt = appState.drawnCards.map((item, index) => {
      const card = item.cardData;
      const orient = item.isReversed ? '【逆位】' : '【正位】';
      const kws = item.isReversed ? card.keywordsReversed.join('、') : card.keywordsUpright.join('、');
      return `第${index + 1}张牌 - 位置: ${item.slotLabel} -> 《${card.name}》 (${card.englishName}) · ${orient}。牌面含义: ${kws}。画面象征: ${card.description}`;
    }).join('\n');
    
    const systemPrompt = `你是一位精通西方神秘学、高贵而充满哲理的塔罗牌祭司。你将结合用户求问的主题，根据他们抽出的塔罗牌阵，给出充满哲理、治愈感、深刻且神秘的解读。
请遵守以下解读规则：
1. 用优美、庄重、温和而富有神秘文学色彩的汉语进行解读，避免机械重复的行话。
2. 逐一解读牌阵中每张牌（明确指出位置、牌名、正/逆位），并结合画面象征进行引申，剖析用户的潜意识状态。
3. 结合整体牌阵，针对用户提问，给出一个极具启发性和实操价值的“命运契约建议”（控制在2-3条具体建议）。
4. 排版段落分明，可使用星号或古典分栏格式提升美感，但不要使用复杂的 HTML 标签。`;

    const userPrompt = `【求问法旨】
问卜主题：${question}
所用牌阵：${spreadName}

【抽出的命运之牌】
${cardsPrompt}

请为我开启命运之书，进行深度解读。`;

    // 确定使用的模型
    let modelName = appState.settings.model;
    if (modelName === 'custom') {
      modelName = appState.settings.customModel || 'gpt-4o-mini';
    }
    
    appState.abortController = new AbortController();
    
    try {
      const response = await fetch(`${appState.settings.apiUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${appState.settings.apiKey}`
        },
        body: JSON.stringify({
          model: modelName,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.75,
          stream: true
        }),
        signal: appState.abortController.signal
      });
      
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errText || '未知错误'}`);
      }
      
      statusIndicator.style.display = 'none';
      
      // 读取流式响应
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        
        // 留着最后一个可能未传输完整的行在 buffer 中
        buffer = lines.pop();
        
        for (const line of lines) {
          const cleanedLine = line.trim();
          if (!cleanedLine) continue;
          if (cleanedLine === 'data: [DONE]') continue;
          
          if (cleanedLine.startsWith('data: ')) {
            try {
              const jsonData = JSON.parse(cleanedLine.slice(6));
              const deltaContent = jsonData.choices[0]?.delta?.content;
              if (deltaContent) {
                textContainer.innerText += deltaContent;
                // 平滑滚屏以保持阅读体验
                panel.scrollIntoView({ behavior: 'auto', block: 'end' });
              }
            } catch (e) {
              // 忽略解析单行JSON失败的情况，继续读取下一行
            }
          }
        }
      }
      
      // 处理最后剩余的 buffer
      if (buffer && buffer.startsWith('data: ')) {
        try {
          const jsonData = JSON.parse(buffer.slice(6));
          const deltaContent = jsonData.choices[0]?.delta?.content;
          if (deltaContent) textContainer.innerText += deltaContent;
        } catch (e) {}
      }
      
      // 完成解读
      this.finishReading();
      
    } catch (err) {
      console.error(err);
      statusIndicator.style.display = 'none';
      
      if (err.name === 'AbortError') {
        this.showToast('占卜已被中止');
      } else {
        this.showToast('无法触达群星：' + err.message);
        textContainer.innerHTML = `<span style="color:#ef4444;">【神谕链接中断】</span> 无法连接到配置的 API 接口，请确认网络连接或点击右上角齿轮检查配置。<br><br><small style="color:var(--text-muted);">报错详情: ${err.message}</small>`;
      }
      
      appState.isReading = false;
      document.getElementById('btn-main-action').disabled = false;
    }
  },
  
  // 离线/模拟解读模式（高水准文本生成算法）
  runMockDivination() {
    const textContainer = document.getElementById('reading-content');
    const panel = document.getElementById('interpretation-panel');
    
    // 生成精美段落
    const q = appState.settings.userQuestion;
    const intro = `【祭司密语】\n求问者，关于你心中挂念的事 —— “${q}”，星图已经缓缓展开。在这个寂静的维度里，卡牌所勾勒出的不仅是命运的轨迹，更是你灵魂深处的回响。\n\n`;
    
    let cardAnalysis = "";
    appState.drawnCards.forEach((item, index) => {
      const card = item.cardData;
      const orientText = item.isReversed ? "逆位" : "正位";
      const mainKw = item.isReversed ? card.keywordsReversed[0] : card.keywordsUpright[0];
      const detailKw = item.isReversed ? card.keywordsReversed.slice(1).join('、') : card.keywordsUpright.slice(1).join('、');
      
      cardAnalysis += `【位置 ${index+1}：${item.slotLabel}】 - 《${card.name}》 · ${orientText}\n`;
      cardAnalysis += `牌面象征了「${mainKw}」，正映射着你目前的 ${item.slotLabel === '过去 (渊源)' ? '往昔执念' : (item.slotLabel === '现在 (现状)' ? '当下困惑' : '未来指引')}。`;
      
      if (item.isReversed) {
        cardAnalysis += `此牌逆位出现，意味着力量的受阻或过度偏激（代表着：${detailKw}）。画面上，${card.description}。这提示着你需要注意那些被掩盖的负面情绪或环境中的盲区，避免在不适宜的方向上过度内耗。\n\n`;
      } else {
        cardAnalysis += `此牌正位昭示，这是一种积极且顺遂的自然演化（代表着：${detailKw}）。画面上，${card.description}。这股能量正在你的生命中自然流淌，鼓励你保持觉察，以敞开的心态承接这份宇宙赐予的礼物。\n\n`;
      }
    });
    
    const keyCard = appState.drawnCards[appState.drawnCards.length - 1];
    const finalAdvice = `【命运契约建议】\n1. 顺应《${keyCard.cardData.name}》的提示，在接下来的时间里，多倾听自己的直觉，而非纯理性的精打细算。\n2. 去粗存精，针对“${q}”，保持温和的掌控，不要急于推翻现有的结构。\n\n※ 当前为【离线模拟占卜】。如需体验由大语言模型驱动的极具沉浸感、针对性极强的个性化 AI 占卜，请点击右上角齿轮⚙配置有效的 API Key 与 Endpoint。`;
    
    const fullText = intro + cardAnalysis + finalAdvice;
    let currentIdx = 0;
    
    // 经典打字机动效
    const timer = setInterval(() => {
      if (currentIdx >= fullText.length) {
        clearInterval(timer);
        this.finishReading();
      } else {
        textContainer.innerText += fullText.charAt(currentIdx);
        currentIdx++;
        // 自动微调屏幕滚动
        if (currentIdx % 5 === 0) {
          panel.scrollIntoView({ behavior: 'auto', block: 'end' });
        }
      }
    }, 15);
    
    // 保存定时器以便可以取消
    appState.abortController = {
      signal: { aborted: false },
      abort: () => {
        clearInterval(timer);
        appState.isReading = false;
        document.getElementById('btn-main-action').disabled = false;
      }
    };
  },
  
  // 完成解读后的扫尾工作
  finishReading() {
    appState.isReading = false;
    document.getElementById('btn-main-action').disabled = false;
    document.getElementById('btn-action-text').innerText = '再次洗牌占卜';
    document.getElementById('hint-text').innerText = '神谕已示，契约已成。您可以选择生成运势海报进行保存。';
    
    // 绑定主按钮回归到最初的“洗牌”状态
    const mainBtn = document.getElementById('btn-main-action');
    mainBtn.onclick = () => app.shuffleAndStart();
    
    // 显示分享海报按钮
    document.getElementById('btn-share').style.display = 'flex';
  },
  
  // 中止当前阅读 (如果有必要)
  cancelReading() {
    if (appState.abortController) {
      appState.abortController.abort();
      this.showToast('占卜解析已被切断');
    }
  },

  // ==========================================
  // 6. Canvas 运势海报动态生成
  // ==========================================
  generatePoster() {
    this.showToast('正在为您撰写命运契约海报...');
    
    const wrapper = document.getElementById('poster-wrapper');
    wrapper.innerHTML = ''; // 清空
    
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1350; // 9:16 高清晰度
    wrapper.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    
    // A. 绘制深邃背景渐变
    const grad = ctx.createRadialGradient(400, 675, 50, 400, 675, 750);
    grad.addColorStop(0, '#151035');
    grad.addColorStop(0.5, '#090616');
    grad.addColorStop(1, '#030208');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 800, 1350);
    
    // 绘制金色粒子背景点缀
    ctx.fillStyle = 'rgba(229, 193, 88, 0.15)';
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * 800;
      const y = Math.random() * 1350;
      const r = Math.random() * 2;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // B. 绘制双层金色装饰边框
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, 740, 1290);
    
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.15)';
    ctx.lineWidth = 1;
    ctx.strokeRect(40, 40, 720, 1270);
    
    // 角饰 (星芒)
    const drawCornerStar = (x, y) => {
      ctx.strokeStyle = 'rgba(229, 193, 88, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x - 15, y); ctx.lineTo(x + 15, y);
      ctx.moveTo(x, y - 15); ctx.lineTo(x, y + 15);
      ctx.stroke();
      ctx.fillStyle = '#e5c158';
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCornerStar(30, 30);
    drawCornerStar(770, 30);
    drawCornerStar(30, 1320);
    drawCornerStar(770, 1320);
    
    // C. 绘制海报头部标题
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e5c158';
    ctx.font = "bold 42px 'Cinzel', serif, Georgia";
    ctx.fillText("THE BOOK OF DESTINY", 400, 100);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = "26px 'Cinzel', sans-serif";
    ctx.fillText("—— 命 运 契 约 书 ——", 400, 145);
    
    // 绘制装饰分割线 (菱形与线条)
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(250, 175); ctx.lineTo(380, 175);
    ctx.moveTo(420, 175); ctx.lineTo(550, 175);
    ctx.stroke();
    ctx.fillStyle = '#e5c158';
    ctx.beginPath();
    ctx.moveTo(400, 168); ctx.lineTo(408, 175); ctx.lineTo(400, 182); ctx.lineTo(392, 175);
    ctx.closePath();
    ctx.fill();
    
    // D. 绘制用户求问内容
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = "bold 24px 'Inter', sans-serif";
    ctx.fillText(`求问事宜：${appState.settings.userQuestion}`, 70, 235);
    
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const dateStr = new Date().toLocaleDateString('zh-CN', options);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = "18px 'Inter', sans-serif";
    ctx.fillText(`契约烙印时间：${dateStr}`, 730, 235);
    
    // E. 绘制卡牌面板 (根据抽牌数量进行布局)
    const cards = appState.drawnCards;
    const cardCount = cards.length;
    
    // 定义海报中卡牌绘制的大小
    const imgW = 150;
    const imgH = 240;
    const startY = 280;
    
    if (cardCount === 1) {
      // 单张卡牌居中绘制
      this.drawCardOnCanvas(ctx, cards[0], 400 - imgW / 2, startY, imgW, imgH);
    } else if (cardCount === 3) {
      // 三张牌横向排列
      const startX = 400 - (3 * imgW + 2 * 60) / 2; // 60px间距
      cards.forEach((card, idx) => {
        const x = startX + idx * (imgW + 60);
        this.drawCardOnCanvas(ctx, card, x, startY, imgW, imgH);
      });
    }
    
    // F. 绘制 AI 占卜神谕节选
    const textYStart = startY + imgH + 80;
    
    // 绘制装饰性框架包裹文本区
    ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.15)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, 70, textYStart - 40, 660, 480, 16, true, true);
    
    // 绘制小图标与小标题
    ctx.fillStyle = '#e5c158';
    ctx.font = "bold 22px 'Inter', sans-serif";
    ctx.textAlign = 'left';
    ctx.fillText("✦ 神谕判词 ✦", 100, textYStart);
    
    // 读取解读区内容并处理换行
    const readingText = document.getElementById('reading-content').innerText;
    
    // 截取核心部分或前 300 个字符进行美观排版
    let displayReading = readingText;
    // 如果字数太多，截断并加上省略号，保证海报美观不溢出
    if (displayReading.length > 360) {
      displayReading = displayReading.slice(0, 350) + "...\n\n(余下神谕，受限于契约尺寸，已载入命运之书正篇)";
    }
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = "18px 'Inter', sans-serif";
    
    // Canvas 文本自动换行算法
    this.wrapText(ctx, displayReading, 100, textYStart + 45, 600, 28);
    
    // G. 绘制海报底部点缀（包括精美星盘与二维码区域）
    const footerY = 1170;
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(70, footerY); ctx.lineTo(730, footerY);
    ctx.stroke();
    
    // 二维码占位符：绘制一个精美的魔法六角星盘，并写上扫码或开源信息
    const qrX = 130;
    const qrY = 1250;
    
    // 绘制同心星盘
    ctx.strokeStyle = '#e5c158';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(qrX, qrY, 35, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(qrX, qrY, 28, 0, Math.PI * 2);
    ctx.stroke();
    
    // 绘制八角星芒
    ctx.beginPath();
    for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 4) {
      ctx.moveTo(qrX, qrY);
      ctx.lineTo(qrX + Math.cos(angle) * 28, qrY + Math.sin(angle) * 28);
    }
    ctx.stroke();
    
    ctx.fillStyle = '#090616';
    ctx.beginPath();
    ctx.arc(qrX, qrY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e5c158';
    ctx.font = "bold 12px 'Cinzel', serif";
    ctx.textAlign = 'center';
    ctx.fillText("AI", qrX, qrY + 4);
    
    // 绘制说明字样
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = "16px 'Inter', sans-serif";
    ctx.fillText("扫清宿命迷雾 · 开启AI神谕", 190, 1240);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = "14px 'Inter', sans-serif";
    ctx.fillText("开源项目: 项目源码仓库", 190, 1265);
    
    // 显示弹窗
    this.toggleModal('poster-modal', true);
  },
  
  // 在 Canvas 上绘制塔罗牌
  drawCardOnCanvas(ctx, cardObj, x, y, w, h) {
    const card = cardObj.cardData;
    const isReversed = cardObj.isReversed;
    
    // 绘制卡牌发光底座
    ctx.fillStyle = '#0f0a24';
    ctx.strokeStyle = '#e5c158';
    ctx.lineWidth = 2;
    this.roundRect(ctx, x, y, w, h, 10, true, true);
    
    // 绘制内部虚线框
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 3]);
    this.roundRect(ctx, x + 5, y + 5, w - 10, h - 10, 8, false, true);
    ctx.setLineDash([]); // 还原
    
    // 绘制卡牌头部标识 (罗马数字)
    ctx.fillStyle = '#e5c158';
    ctx.font = "bold 12px 'Cinzel', serif";
    ctx.textAlign = 'center';
    ctx.fillText(`N° ${card.id}`, x + w / 2, y + 25);
    
    // 绘制卡牌名称 (中文)
    ctx.font = "bold 18px 'Inter', sans-serif";
    ctx.fillText(card.name, x + w / 2, y + h - 50);
    
    // 绘制正逆位标签
    ctx.font = "bold 10px 'Inter', sans-serif";
    if (isReversed) {
      ctx.fillStyle = '#a855f7'; // 逆位紫色
      ctx.fillText("【REVERSED 逆位】", x + w / 2, y + h - 25);
    } else {
      ctx.fillStyle = '#e5c158'; // 正位金色
      ctx.fillText("【UPRIGHT 正位】", x + w / 2, y + h - 25);
    }
    
    // 在卡牌中央绘制简化几何符号
    // 由于是Canvas，我们可以绘制一个精美的魔法星盘图案来代替卡牌复杂的SVG以防渲染问题
    const cx = x + w / 2;
    const cy = y + h / 2 - 10;
    const size = 30;
    
    ctx.save();
    if (isReversed) {
      // 逆位在海报卡牌画面上也做旋转绘制，完美符合现实！
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI);
      ctx.translate(-cx, -cy);
    }
    
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, size, 0, Math.PI * 2);
    ctx.stroke();
    
    // 绘制三角与倒三角几何
    ctx.beginPath();
    ctx.moveTo(cx, cy - size);
    ctx.lineTo(cx + size * Math.cos(Math.PI / 6), cy + size * Math.sin(Math.PI / 6));
    ctx.lineTo(cx - size * Math.cos(Math.PI / 6), cy + size * Math.sin(Math.PI / 6));
    ctx.closePath();
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(cx, cy + size);
    ctx.lineTo(cx + size * Math.cos(Math.PI / 6), cy - size * Math.sin(Math.PI / 6));
    ctx.lineTo(cx - size * Math.cos(Math.PI / 6), cy - size * Math.sin(Math.PI / 6));
    ctx.closePath();
    ctx.stroke();
    
    // 中心点
    ctx.fillStyle = '#e5c158';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  },
  
  // 圆角矩形绘制辅助函数
  roundRect(ctx, x, y, width, height, radius, fill, stroke) {
    if (typeof radius === 'number') {
      radius = { tl: radius, tr: radius, br: radius, bl: radius };
    }
    ctx.beginPath();
    ctx.moveTo(x + radius.tl, y);
    ctx.lineTo(x + width - radius.tr, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius.tr);
    ctx.lineTo(x + width, y + height - radius.br);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius.br, y + height);
    ctx.lineTo(x + radius.bl, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius.bl);
    ctx.lineTo(x, y + radius.tl);
    ctx.quadraticCurveTo(x, y, x + radius.tl, y);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  },
  
  // 文本多行自动换行辅助函数
  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const paragraphs = text.split('\n');
    let currentY = y;
    
    paragraphs.forEach(paragraph => {
      if (paragraph.trim() === '') {
        currentY += lineHeight * 0.6;
        return;
      }
      
      const words = paragraph.split('');
      let line = '';
      
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n];
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && n > 0) {
          ctx.fillText(line, x, currentY);
          line = words[n];
          currentY += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
    });
  },
  
  // 保存海报到本地
  downloadPoster() {
    const canvas = document.querySelector('#poster-wrapper canvas');
    if (!canvas) return;
    
    try {
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `命运契约-${appState.settings.userQuestion.slice(0, 10)}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      this.showToast('契约图已保存至您的载体');
    } catch (e) {
      this.showToast('受安全策略限制，请长按海报图手动保存');
    }
  }
};
