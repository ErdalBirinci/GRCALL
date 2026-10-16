import './dialogue.css'; // Import standard CSS in Vite

export interface DialogueLine {
  speakerName: string;
  side: 'left' | 'right';
  text: string;
  badgeColor?: string;
  avatarImage?: string; // Optional image URL
}

export class DialogueManager {
  private dialogueData: DialogueLine[];
  private onComplete: () => void;
  private currentIndex: number = 0;
  private overlay!: HTMLDivElement;
  private textElement!: HTMLDivElement;
  private nameBadge!: HTMLDivElement;
  private leftAvatar!: HTMLDivElement;
  private rightAvatar!: HTMLDivElement;
  private dialogueBox!: HTMLDivElement;
  private isTyping: boolean = false;
  private typeInterval: number | null = null;
  private currentFullText: string = "";
  private typeSpeed: number = 25; // ms per char

  constructor(dialogueData: DialogueLine[], onComplete: () => void) {
    this.dialogueData = dialogueData;
    this.onComplete = onComplete;
    this.buildUI();
    
    // Slight delay to allow CSS transition to apply
    setTimeout(() => {
      this.startDialogue();
    }, 400);
  }

  private buildUI() {
    this.overlay = document.createElement('div');
    this.overlay.className = 'dialogue-overlay';

    const skipBtn = document.createElement('button');
    skipBtn.className = 'dialogue-skip-btn';
    skipBtn.innerText = 'Skip Intro';
    skipBtn.onclick = (e) => {
      e.stopPropagation();
      this.close();
    };

    const stage = document.createElement('div');
    stage.className = 'dialogue-stage';

    this.leftAvatar = document.createElement('div');
    this.leftAvatar.className = 'dialogue-avatar';
    
    this.rightAvatar = document.createElement('div');
    this.rightAvatar.className = 'dialogue-avatar';

    // Pre-fill avatars if available in data
    const firstLeft = this.dialogueData.find(d => d.side === 'left' && d.avatarImage);
    const firstRight = this.dialogueData.find(d => d.side === 'right' && d.avatarImage);
    
    this.leftAvatar.innerHTML = firstLeft ? `<img src="${firstLeft.avatarImage}" style="width:100%;height:100%;object-fit:contain;padding:20px;box-sizing:border-box;border-radius:inherit;" />` : '👤';
    this.rightAvatar.innerHTML = firstRight ? `<img src="${firstRight.avatarImage}" style="width:100%;height:100%;object-fit:contain;padding:20px;box-sizing:border-box;border-radius:inherit;" />` : '👤';

    stage.appendChild(this.leftAvatar);
    stage.appendChild(this.rightAvatar);

    const boxContainer = document.createElement('div');
    boxContainer.className = 'dialogue-box-container';

    this.nameBadge = document.createElement('div');
    this.nameBadge.className = 'dialogue-name-badge';

    this.dialogueBox = document.createElement('div');
    this.dialogueBox.className = 'dialogue-box';
    this.dialogueBox.onclick = (e) => {
      e.stopPropagation();
      this.handleInteraction();
    };
    
    // Also allow clicking anywhere on overlay to advance
    this.overlay.onclick = () => this.handleInteraction();

    this.textElement = document.createElement('div');
    this.textElement.className = 'dialogue-text';

    const nextIndicator = document.createElement('div');
    nextIndicator.className = 'dialogue-next-indicator';
    nextIndicator.innerText = 'Click to continue ▼';

    this.dialogueBox.appendChild(this.textElement);
    this.dialogueBox.appendChild(nextIndicator);
    
    boxContainer.appendChild(this.nameBadge);
    boxContainer.appendChild(this.dialogueBox);

    this.overlay.appendChild(skipBtn);
    this.overlay.appendChild(stage);
    this.overlay.appendChild(boxContainer);

    document.body.appendChild(this.overlay);

    // Trigger reflow for fade in
    void this.overlay.offsetWidth;
    this.overlay.classList.add('visible');
  }

  private startDialogue() {
    this.currentIndex = 0;
    this.showLine();
  }

  private showLine() {
    if (this.currentIndex >= this.dialogueData.length) {
      this.close();
      return;
    }

    const line = this.dialogueData[this.currentIndex];
    
    this.dialogueBox.classList.remove('left-speaker', 'right-speaker');
    this.dialogueBox.classList.add(`${line.side}-speaker`);

    // Update avatars
    if (line.side === 'left') {
      this.leftAvatar.classList.add('active');
      this.rightAvatar.classList.remove('active');
      if (line.avatarImage) {
        this.leftAvatar.innerHTML = `<img src="${line.avatarImage}" style="width:100%;height:100%;object-fit:contain;padding:20px;box-sizing:border-box;border-radius:inherit;" />`;
      }
    } else {
      this.rightAvatar.classList.add('active');
      this.leftAvatar.classList.remove('active');
      if (line.avatarImage) {
        this.rightAvatar.innerHTML = `<img src="${line.avatarImage}" style="width:100%;height:100%;object-fit:contain;padding:20px;box-sizing:border-box;border-radius:inherit;" />`;
      }
    }

    // Update badge
    this.nameBadge.innerText = line.speakerName;
    if (line.badgeColor) {
      this.nameBadge.style.backgroundColor = line.badgeColor;
    } else {
      this.nameBadge.style.backgroundColor = '#0f172a'; // Default navy
    }

    // Typewriter effect
    this.currentFullText = line.text;
    this.textElement.innerHTML = '';
    this.isTyping = true;
    
    let charIndex = 0;
    if (this.typeInterval) clearInterval(this.typeInterval);
    
    this.typeInterval = window.setInterval(() => {
      this.textElement.innerHTML = this.currentFullText.substring(0, charIndex + 1);
      charIndex++;
      
      if (charIndex >= this.currentFullText.length) {
        this.finishTyping();
      }
    }, this.typeSpeed);
  }

  private finishTyping() {
    if (this.typeInterval) {
      clearInterval(this.typeInterval);
      this.typeInterval = null;
    }
    this.textElement.innerHTML = this.currentFullText;
    this.isTyping = false;
  }

  private handleInteraction() {
    if (this.isTyping) {
      // Skip typing and show full text
      this.finishTyping();
    } else {
      // Go to next line
      this.currentIndex++;
      this.showLine();
    }
  }

  public close() {
    if (this.typeInterval) clearInterval(this.typeInterval);
    this.overlay.classList.remove('visible');
    
    setTimeout(() => {
      if (this.overlay.parentNode) {
        this.overlay.parentNode.removeChild(this.overlay);
      }
      this.onComplete();
    }, 400); // match CSS transition duration
  }
}
