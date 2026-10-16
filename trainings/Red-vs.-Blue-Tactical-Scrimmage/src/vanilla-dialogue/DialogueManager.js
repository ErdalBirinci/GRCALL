export class DialogueManager {
  constructor(dialogueData, onComplete) {
    this.dialogueData = dialogueData;
    this.onComplete = onComplete;
    this.currentIndex = 0;
    this.isTyping = false;
    this.typewriterTimer = null;
    this.currentText = '';
    this.charIndex = 0;

    this.initDOM();
    this.bindEvents();
    this.showNextDialogue();
  }

  initDOM() {
    // Create main overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'dialogue-overlay';

    // Create Skip Button
    this.skipBtn = document.createElement('button');
    this.skipBtn.className = 'dialogue-skip-btn';
    this.skipBtn.textContent = 'Skip Intro';

    // Create Avatars Container
    this.avatarsContainer = document.createElement('div');
    this.avatarsContainer.className = 'dialogue-avatars';

    this.avatarLeft = document.createElement('div');
    this.avatarLeft.className = 'dialogue-avatar left';

    this.avatarRight = document.createElement('div');
    this.avatarRight.className = 'dialogue-avatar right';

    this.avatarsContainer.appendChild(this.avatarLeft);
    this.avatarsContainer.appendChild(this.avatarRight);

    // Create Dialogue Box
    this.box = document.createElement('div');
    this.box.className = 'dialogue-box';

    this.speakerBadge = document.createElement('div');
    this.speakerBadge.className = 'dialogue-speaker-badge';

    this.textContainer = document.createElement('div');
    this.textContainer.className = 'dialogue-text';

    this.nextIndicator = document.createElement('div');
    this.nextIndicator.className = 'dialogue-next-indicator';
    this.nextIndicator.textContent = 'Click to continue ▼';

    this.box.appendChild(this.speakerBadge);
    this.box.appendChild(this.textContainer);
    this.box.appendChild(this.nextIndicator);

    // Assemble Overlay
    this.overlay.appendChild(this.skipBtn);
    this.overlay.appendChild(this.avatarsContainer);
    this.overlay.appendChild(this.box);

    // Append to body
    document.body.appendChild(this.overlay);
  }

  bindEvents() {
    this.skipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.endDialogue();
    });

    this.overlay.addEventListener('click', () => {
      if (this.isTyping) {
        // If currently typing, instantly show full text
        this.completeTyping();
      } else {
        // Otherwise, go to next dialogue line
        this.currentIndex++;
        this.showNextDialogue();
      }
    });
  }

  showNextDialogue() {
    if (this.currentIndex >= this.dialogueData.length) {
      this.endDialogue();
      return;
    }

    const currentLine = this.dialogueData[this.currentIndex];
    
    // Update speaker badge text and styling
    this.speakerBadge.textContent = currentLine.speakerName;
    if (currentLine.side === 'right') {
      this.speakerBadge.classList.add('right');
    } else {
      this.speakerBadge.classList.remove('right');
    }

    // Handle Active Avatars
    if (currentLine.side === 'left') {
      this.avatarLeft.classList.add('active');
      this.avatarRight.classList.remove('active');
      // Fallback text if no image is used
      this.avatarLeft.textContent = currentLine.speakerName;
    } else if (currentLine.side === 'right') {
      this.avatarRight.classList.add('active');
      this.avatarLeft.classList.remove('active');
      // Fallback text if no image is used
      this.avatarRight.textContent = currentLine.speakerName;
    } else {
      // If side is omitted or center, dim both
      this.avatarLeft.classList.remove('active');
      this.avatarRight.classList.remove('active');
    }

    // Optional: Render avatar images if passed in JSON
    if (currentLine.leftAvatarImage) {
      this.avatarLeft.style.backgroundImage = `url(${currentLine.leftAvatarImage})`;
      this.avatarLeft.textContent = '';
    }
    if (currentLine.rightAvatarImage) {
      this.avatarRight.style.backgroundImage = `url(${currentLine.rightAvatarImage})`;
      this.avatarRight.textContent = '';
    }

    // Trigger Typewriter
    this.startTyping(currentLine.text);
  }

  startTyping(text) {
    this.isTyping = true;
    this.currentText = text;
    this.charIndex = 0;
    this.textContainer.textContent = '';
    this.nextIndicator.style.display = 'none';

    if (this.typewriterTimer) clearInterval(this.typewriterTimer);

    // Typewriter speed (ms per character)
    const typingSpeedMs = 25;

    this.typewriterTimer = setInterval(() => {
      this.textContainer.textContent += this.currentText[this.charIndex];
      this.charIndex++;

      if (this.charIndex >= this.currentText.length) {
        this.completeTyping();
      }
    }, typingSpeedMs);
  }

  completeTyping() {
    clearInterval(this.typewriterTimer);
    this.textContainer.textContent = this.currentText;
    this.isTyping = false;
    this.nextIndicator.style.display = 'block';
  }

  endDialogue() {
    if (this.typewriterTimer) clearInterval(this.typewriterTimer);
    
    // Add hidden class to trigger CSS fade-out transition
    this.overlay.classList.add('hidden');
    
    // Wait for fade out animation (500ms) before removing from DOM
    setTimeout(() => {
      if (this.overlay.parentNode) {
        this.overlay.parentNode.removeChild(this.overlay);
      }
      if (typeof this.onComplete === 'function') {
        this.onComplete();
      }
    }, 500); 
  }
}

// ==========================================
// EXAMPLE USAGE:
// ==========================================
/*
import { DialogueManager } from './DialogueManager.js';

const introSequence = [
  { speakerName: 'System', side: 'left', text: 'Initializing neural link...' },
  { speakerName: 'Operator', side: 'right', text: 'Link stable. Welcome back, Commander.' },
  { speakerName: 'System', side: 'left', text: 'Warning: Breach detected in Sector 7.' }
];

const startDialogue = new DialogueManager(introSequence, () => {
  console.log('Dialogue finished! Starting the game...');
  // Initialize game state here
});
*/
