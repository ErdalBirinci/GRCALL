import './dialogue.css';

export interface DialogueLine {
  speakerName: string;
  side: 'left' | 'right';
  text: string;
  avatarUrl?: string;
}

export class DialogueManager {
  private container: HTMLDivElement | null = null;
  private dialogueList: DialogueLine[] = [];
  private onComplete: () => void;
  private currentIndex: number = 0;
  private isTyping: boolean = false;
  private typeInterval: number | null = null;
  private currentText: string = '';
  
  constructor(dialogueList: DialogueLine[], onComplete: () => void) {
    this.dialogueList = dialogueList;
    this.onComplete = onComplete;
    this.initUI();
  }

  private initUI() {
    this.container = document.createElement('div');
    this.container.className = 'dialogue-overlay';
    
    // skip button
    const skipBtn = document.createElement('button');
    skipBtn.className = 'dialogue-skip-btn';
    skipBtn.textContent = 'Skip Intro';
    skipBtn.onclick = (e) => {
      e.stopPropagation();
      this.close();
    };
    
    // avatars container
    const avatarsContainer = document.createElement('div');
    avatarsContainer.className = 'dialogue-avatars';
    
    const leftAvatar = document.createElement('div');
    leftAvatar.className = 'dialogue-avatar left-avatar';
    
    const rightAvatar = document.createElement('div');
    rightAvatar.className = 'dialogue-avatar right-avatar';
    
    avatarsContainer.appendChild(leftAvatar);
    avatarsContainer.appendChild(rightAvatar);
    
    // dialogue box container
    const boxContainer = document.createElement('div');
    boxContainer.className = 'dialogue-box-container';
    
    const box = document.createElement('div');
    box.className = 'dialogue-box';
    
    const nameBadge = document.createElement('div');
    nameBadge.className = 'dialogue-name-badge';
    
    const textElement = document.createElement('p');
    textElement.className = 'dialogue-text';
    
    box.appendChild(nameBadge);
    box.appendChild(textElement);
    boxContainer.appendChild(box);
    
    this.container.appendChild(skipBtn);
    this.container.appendChild(avatarsContainer);
    this.container.appendChild(boxContainer);
    
    document.body.appendChild(this.container);
    
    // Add event listener to advance on click anywhere in the container
    this.container.onclick = () => this.advance();
    
    // Trigger fade in and first line
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (this.container) {
          this.container.classList.add('visible');
          this.renderCurrentLine();
        }
      }, 50);
    });
  }

  private renderCurrentLine() {
    if (this.currentIndex >= this.dialogueList.length) {
      this.close();
      return;
    }
    
    if (!this.container) return;
    
    const line = this.dialogueList[this.currentIndex];
    
    const leftAvatar = this.container.querySelector('.left-avatar') as HTMLDivElement;
    const rightAvatar = this.container.querySelector('.right-avatar') as HTMLDivElement;
    const nameBadge = this.container.querySelector('.dialogue-name-badge') as HTMLDivElement;
    const textElement = this.container.querySelector('.dialogue-text') as HTMLParagraphElement;
    
    if (line.side === 'left') {
      leftAvatar.classList.add('active');
      rightAvatar.classList.remove('active');
      if (line.avatarUrl) {
        leftAvatar.innerHTML = `<img src="${line.avatarUrl}" alt="${line.speakerName}" class="avatar-img" />`;
      } else {
        leftAvatar.textContent = line.speakerName;
      }
      nameBadge.className = 'dialogue-name-badge left';
    } else {
      rightAvatar.classList.add('active');
      leftAvatar.classList.remove('active');
      if (line.avatarUrl) {
        rightAvatar.innerHTML = `<img src="${line.avatarUrl}" alt="${line.speakerName}" class="avatar-img" />`;
      } else {
        rightAvatar.textContent = line.speakerName;
      }
      nameBadge.className = 'dialogue-name-badge right';
    }
    
    nameBadge.textContent = line.speakerName;
    this.currentText = line.text;
    textElement.textContent = '';
    
    this.startTyping(textElement);
  }
  
  private startTyping(element: HTMLParagraphElement) {
    this.isTyping = true;
    let charIndex = 0;
    
    if (this.typeInterval) {
      window.clearInterval(this.typeInterval);
    }
    
    this.typeInterval = window.setInterval(() => {
      if (charIndex >= this.currentText.length) {
        this.finishTyping(element);
      } else {
        element.textContent += this.currentText[charIndex];
        charIndex++;
      }
    }, 25); // 25ms per char for a snappy typewriter effect
  }
  
  private finishTyping(element: HTMLParagraphElement) {
    if (this.typeInterval) {
      window.clearInterval(this.typeInterval);
      this.typeInterval = null;
    }
    element.textContent = this.currentText;
    this.isTyping = false;
  }

  private advance() {
    if (this.isTyping) {
      // If typing, clicking finishes the current sentence immediately
      const textElement = this.container?.querySelector('.dialogue-text') as HTMLParagraphElement;
      if (textElement) {
        this.finishTyping(textElement);
      }
    } else {
      // Otherwise, move to the next line
      this.currentIndex++;
      this.renderCurrentLine();
    }
  }

  private close() {
    if (this.typeInterval) window.clearInterval(this.typeInterval);
    
    if (this.container) {
      this.container.classList.remove('visible');
      setTimeout(() => {
        if (this.container && this.container.parentNode) {
          this.container.parentNode.removeChild(this.container);
        }
        this.container = null;
        this.onComplete();
      }, 500); // Wait for fade out CSS transition
    } else {
      this.onComplete();
    }
  }
}
