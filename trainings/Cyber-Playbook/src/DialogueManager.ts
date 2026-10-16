export interface DialogueNode {
  speakerName: string;
  side: 'left' | 'right';
  text: string;
  avatarUrl?: string;
}

export class DialogueManager {
  private dialogues: DialogueNode[];
  private onComplete: () => void;
  private currentIndex: number = 0;
  private isTyping: boolean = false;
  private isFinished: boolean = false;
  private typewriterInterval: number | null = null;
  
  private overlay: HTMLDivElement | null = null;
  private textElement: HTMLParagraphElement | null = null;
  private nameBadge: HTMLDivElement | null = null;
  private leftAvatar: HTMLDivElement | null = null;
  private rightAvatar: HTMLDivElement | null = null;
  private nextIndicator: HTMLDivElement | null = null;
  private box: HTMLDivElement | null = null;

  constructor(dialogues: DialogueNode[], onComplete: () => void) {
    this.dialogues = dialogues;
    this.onComplete = onComplete;
    this.initUI();
    this.showDialogue();
  }

  private initUI() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'dialogue-overlay';
    
    const skipBtn = document.createElement('button');
    skipBtn.className = 'dialogue-skip-btn';
    skipBtn.innerText = 'Skip Intro';
    skipBtn.onclick = (e) => {
      e.stopPropagation();
      this.finish();
    };
    
    const avatarsContainer = document.createElement('div');
    avatarsContainer.className = 'dialogue-avatars';
    
    this.leftAvatar = document.createElement('div');
    this.leftAvatar.className = 'dialogue-avatar left inactive';
    const leftInner = document.createElement('img');
    leftInner.className = 'avatar-inner-img';
    this.leftAvatar.appendChild(leftInner);
    
    this.rightAvatar = document.createElement('div');
    this.rightAvatar.className = 'dialogue-avatar right inactive';
    const rightInner = document.createElement('img');
    rightInner.className = 'avatar-inner-img';
    this.rightAvatar.appendChild(rightInner);
    
    avatarsContainer.appendChild(this.leftAvatar);
    avatarsContainer.appendChild(this.rightAvatar);
    
    const boxContainer = document.createElement('div');
    boxContainer.className = 'dialogue-box-container';
    
    const box = document.createElement('div');
    box.className = 'dialogue-box';
    this.box = box; // Store reference to box
    
    this.nameBadge = document.createElement('div');
    this.nameBadge.className = 'dialogue-name-badge';
    
    this.textElement = document.createElement('p');
    this.textElement.className = 'dialogue-text';
    
    this.nextIndicator = document.createElement('div');
    this.nextIndicator.className = 'dialogue-next-indicator';
    this.nextIndicator.innerText = '▼';
    
    box.appendChild(this.nameBadge);
    box.appendChild(this.textElement);
    box.appendChild(this.nextIndicator);
    boxContainer.appendChild(box);
    
    this.overlay.appendChild(skipBtn);
    this.overlay.appendChild(avatarsContainer);
    this.overlay.appendChild(boxContainer);
    
    this.overlay.onclick = () => this.handleAdvance();
    
    document.body.appendChild(this.overlay);
  }

  private showDialogue() {
    if (this.currentIndex >= this.dialogues.length) {
      this.finish();
      return;
    }
    
    const current = this.dialogues[this.currentIndex];
    
    if (this.leftAvatar && this.rightAvatar && this.nameBadge && this.textElement && this.nextIndicator) {
        if (current.side === 'left') {
          this.leftAvatar.className = 'dialogue-avatar left active';
          this.rightAvatar.className = 'dialogue-avatar right inactive';
          this.nameBadge.className = 'dialogue-name-badge left';
          if (this.box) {
             this.box.classList.remove('right-tail');
             this.box.classList.add('left-tail');
          }
        } else {
          this.leftAvatar.className = 'dialogue-avatar left inactive';
          this.rightAvatar.className = 'dialogue-avatar right active';
          this.nameBadge.className = 'dialogue-name-badge right';
          if (this.box) {
             this.box.classList.remove('left-tail');
             this.box.classList.add('right-tail');
          }
        }
        
        if (current.avatarUrl) {
           const activeImg = current.side === 'left' ? this.leftAvatar.querySelector('img') : this.rightAvatar.querySelector('img');
           if (activeImg) activeImg.src = current.avatarUrl;
        }

        this.nameBadge.innerText = current.speakerName;
        this.textElement.innerText = '';
        this.nextIndicator.classList.remove('visible');
    }
    
    this.isTyping = true;
    let charIndex = 0;
    
    if (this.typewriterInterval) window.clearInterval(this.typewriterInterval);
    this.typewriterInterval = window.setInterval(() => {
      if (this.textElement) {
          this.textElement.innerText = current.text.slice(0, charIndex + 1);
      }
      charIndex++;
      
      if (charIndex >= current.text.length) {
        this.completeTyping(current.text);
      }
    }, 30);
  }

  private completeTyping(fullText: string) {
    if (this.typewriterInterval) window.clearInterval(this.typewriterInterval);
    if (this.textElement) this.textElement.innerText = fullText;
    this.isTyping = false;
    if (this.nextIndicator) this.nextIndicator.classList.add('visible');
  }

  private handleAdvance() {
    if (this.overlay?.classList.contains('fading-out')) return;
    
    if (this.isTyping) {
      this.completeTyping(this.dialogues[this.currentIndex].text);
    } else {
      this.currentIndex++;
      this.showDialogue();
    }
  }

  public finish() {
    if (this.isFinished) return;
    this.isFinished = true;
    if (this.typewriterInterval) window.clearInterval(this.typewriterInterval);
    
    if (this.overlay) {
        this.overlay.classList.add('fading-out');
        window.setTimeout(() => {
          this.cleanup();
          if (this.onComplete) {
            this.onComplete();
          }
        }, 500);
    } else {
        if (this.onComplete) {
            this.onComplete();
        }
    }
  }

  public cleanup() {
      if (this.typewriterInterval) window.clearInterval(this.typewriterInterval);
      if (this.overlay && this.overlay.parentNode) {
        this.overlay.parentNode.removeChild(this.overlay);
      }
      this.overlay = null;
  }
}
