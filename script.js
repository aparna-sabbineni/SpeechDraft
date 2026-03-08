class VoiceToTextApp {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.finalTranscript = '';
        this.interimTranscript = '';
        this.language = 'en-US';
        this.autoCapitalize = true;
        this.punctuationMode = true;
        
        this.initializeSpeechRecognition();
        this.bindEvents();
        this.loadSettings();
    }

    initializeSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            this.showError('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
            return;
        }

        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = this.language;

        this.recognition.onstart = () => {
            this.isListening = true;
            this.updateStatus('listening', 'Listening...');
            this.updateButtons();
        };

        this.recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; i++) {
                const transcript = event.results[i][0].transcript;
                const confidence = event.results[i][0].confidence;
                
                if (event.results[i].isFinal) {
                    finalTranscript += transcript;
                    this.updateConfidence(confidence);
                    console.log('Final transcript:', transcript); // Debug log
                } else {
                    interimTranscript += transcript;
                }
            }

            this.processTranscript(finalTranscript, interimTranscript);
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.updateStatus('error', `Error: ${event.error}`);
            this.isListening = false;
            this.updateButtons();
        };

        this.recognition.onend = () => {
            this.isListening = false;
            this.updateStatus('ready', 'Ready to listen');
            this.updateButtons();
        };
    }

    processTranscript(finalTranscript, interimTranscript) {
        if (finalTranscript) {
            // Check if this is a command first
            const isCommand = this.processCommands(finalTranscript);
            
            // Only add to transcript if it's not a command
            if (!isCommand) {
                this.finalTranscript += finalTranscript;
            }
            this.updateDisplay();
        }

        if (interimTranscript) {
            this.interimTranscript = interimTranscript;
            this.updateDisplay();
        }
    }

    processCommands(text) {
        const lowerText = text.toLowerCase().trim();
        console.log('Processing command:', lowerText); // Debug log
        
        // Update debug panel
        document.getElementById('debugCommand').textContent = lowerText;
        
        // Command processing
        if (lowerText.includes('new email')) {
            console.log('Executing: new email');
            this.showNotification('Email template inserted!');
            this.insertEmailTemplate();
            return true; // Command was processed
        } else if (lowerText.includes('create table')) {
            console.log('Executing: create table');
            this.showNotification('Table template inserted!');
            this.insertTableTemplate();
            return true;
        } else if (lowerText.includes('summary')) {
            console.log('Executing: summary');
            this.showNotification('Summary template inserted!');
            this.insertSummaryTemplate();
            return true;
        } else if (lowerText.includes('new line')) {
            console.log('Executing: new line');
            this.insertText('\n');
            return true;
        } else if (lowerText.includes('period')) {
            console.log('Executing: period');
            this.insertText('. ');
            return true;
        } else if (lowerText.includes('comma')) {
            console.log('Executing: comma');
            this.insertText(', ');
            return true;
        } else if (lowerText.includes('question mark')) {
            console.log('Executing: question mark');
            this.insertText('? ');
            return true;
        } else if (lowerText.includes('exclamation mark')) {
            console.log('Executing: exclamation mark');
            this.insertText('! ');
            return true;
        } else if (lowerText.includes('capitalize')) {
            console.log('Executing: capitalize');
            this.showNotification('Next word will be capitalized!');
            this.capitalizeNext = true;
            return true;
        } else if (lowerText.includes('delete last word')) {
            console.log('Executing: delete last word');
            this.showNotification('Last word deleted!');
            this.deleteLastWord();
            return true;
        } else if (lowerText.includes('clear all')) {
            console.log('Executing: clear all');
            this.showNotification('Text cleared!');
            this.clearText();
            return true;
        }
        
        return false; // No command was processed
    }

    insertText(text) {
        const transcript = document.getElementById('transcript');
        
        if (this.capitalizeNext && text.length > 0) {
            text = text.charAt(0).toUpperCase() + text.slice(1);
            this.capitalizeNext = false;
        }
        
        // Simple text insertion at the end
        this.finalTranscript += text;
        transcript.textContent = this.finalTranscript;
        this.updateDisplay();
        
        // Scroll to bottom
        transcript.scrollTop = transcript.scrollHeight;
    }

    deleteLastWord() {
        const words = this.finalTranscript.split(' ');
        if (words.length > 0) {
            words.pop();
            this.finalTranscript = words.join(' ');
            const transcript = document.getElementById('transcript');
            transcript.textContent = this.finalTranscript;
            this.updateDisplay();
        }
    }

    insertEmailTemplate() {
        const template = `
Subject: [Your Subject Here]

Dear [Recipient Name],

I hope this email finds you well.

[Your message content here]

Best regards,
[Your Name]
        `.trim();
        
        this.insertTemplate(template);
    }

    insertTableTemplate() {
        const template = `
<table>
    <thead>
        <tr>
            <th>Column 1</th>
            <th>Column 2</th>
            <th>Column 3</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Data 1</td>
            <td>Data 2</td>
            <td>Data 3</td>
        </tr>
        <tr>
            <td>Data 4</td>
            <td>Data 5</td>
            <td>Data 6</td>
        </tr>
    </tbody>
</table>
        `.trim();
        
        this.insertTemplate(template);
    }

    insertSummaryTemplate() {
        const template = `
# Summary

## Key Points
- Point 1
- Point 2
- Point 3

## Action Items
- [ ] Action item 1
- [ ] Action item 2

## Next Steps
[Describe next steps here]
        `.trim();
        
        this.insertTemplate(template);
    }

    insertTemplate(template) {
        const transcript = document.getElementById('transcript');
        transcript.innerHTML = template;
        this.finalTranscript = transcript.textContent;
        this.updateDisplay();
    }

    updateDisplay() {
        const transcript = document.getElementById('transcript');
        const displayText = this.finalTranscript + this.interimTranscript;
        
        if (transcript.textContent !== displayText) {
            transcript.textContent = displayText;
            transcript.classList.add('new-text');
            setTimeout(() => transcript.classList.remove('new-text'), 500);
        }
    }

    updateStatus(status, text) {
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('statusText');
        
        statusDot.className = 'status-dot ' + status;
        statusText.textContent = text;
        
        // Update debug panel
        document.getElementById('debugStatus').textContent = text;
        document.getElementById('debugRecognition').textContent = this.isListening ? 'Yes' : 'No';
    }

    updateButtons() {
        const startBtn = document.getElementById('startBtn');
        const stopBtn = document.getElementById('stopBtn');
        
        startBtn.disabled = this.isListening;
        stopBtn.disabled = !this.isListening;
    }

    updateConfidence(confidence) {
        const confidenceLevel = document.getElementById('confidenceLevel');
        const confidenceText = document.getElementById('confidenceText');
        const percentage = Math.round(confidence * 100);
        
        confidenceLevel.style.width = percentage + '%';
        confidenceText.textContent = `Confidence: ${percentage}%`;
    }

    startListening() {
        if (this.recognition) {
            this.recognition.start();
        }
    }

    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
    }

    clearText() {
        this.finalTranscript = '';
        this.interimTranscript = '';
        document.getElementById('transcript').textContent = '';
        this.updateDisplay();
    }

    copyText() {
        const transcript = document.getElementById('transcript');
        const text = transcript.textContent;
        
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('Text copied to clipboard!');
        }).catch(() => {
            this.showError('Failed to copy text');
        });
    }

    downloadText() {
        const transcript = document.getElementById('transcript');
        const text = transcript.textContent;
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'voice-transcript.txt';
        a.click();
        URL.revokeObjectURL(url);
    }

    bindEvents() {
        // Control buttons
        document.getElementById('startBtn').addEventListener('click', () => this.startListening());
        document.getElementById('stopBtn').addEventListener('click', () => this.stopListening());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearText());
        
        // Output controls
        document.getElementById('copyBtn').addEventListener('click', () => this.copyText());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadText());
        document.getElementById('emailBtn').addEventListener('click', () => this.insertEmailTemplate());
        
        // Template buttons
        document.querySelectorAll('.template-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const template = e.target.dataset.template;
                switch(template) {
                    case 'email':
                        this.insertEmailTemplate();
                        break;
                    case 'meeting':
                        this.insertMeetingTemplate();
                        break;
                    case 'report':
                        this.insertReportTemplate();
                        break;
                    case 'table':
                        this.insertTableTemplate();
                        break;
                }
            });
        });
        
        // Settings
        document.getElementById('languageSelect').addEventListener('change', (e) => {
            this.language = e.target.value;
            this.recognition.lang = this.language;
            this.saveSettings();
        });
        
        document.getElementById('autoCapitalize').addEventListener('change', (e) => {
            this.autoCapitalize = e.target.checked;
            this.saveSettings();
        });
        
        document.getElementById('punctuationMode').addEventListener('change', (e) => {
            this.punctuationMode = e.target.checked;
            this.saveSettings();
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'Enter':
                        e.preventDefault();
                        if (this.isListening) {
                            this.stopListening();
                        } else {
                            this.startListening();
                        }
                        break;
                    case 'c':
                        if (e.target.id === 'transcript') {
                            this.copyText();
                        }
                        break;
                    case 's':
                        e.preventDefault();
                        this.downloadText();
                        break;
                }
            }
        });

        // Debug panel toggle
        document.getElementById('toggleDebug').addEventListener('click', () => {
            const debugPanel = document.getElementById('debugPanel');
            debugPanel.classList.toggle('hidden');
            const button = document.getElementById('toggleDebug');
            button.textContent = debugPanel.classList.contains('hidden') ? 'Show Debug' : 'Hide Debug';
        });
    }

    insertMeetingTemplate() {
        const template = `
# Meeting Summary

**Date:** [Meeting Date]
**Time:** [Meeting Time]
**Participants:** [List of participants]

## Agenda
- [Agenda item 1]
- [Agenda item 2]
- [Agenda item 3]

## Discussion Points
- [Discussion point 1]
- [Discussion point 2]

## Decisions Made
- [Decision 1]
- [Decision 2]

## Action Items
- [ ] [Action item 1] - [Assignee] - [Due date]
- [ ] [Action item 2] - [Assignee] - [Due date]

## Next Meeting
**Date:** [Next meeting date]
**Time:** [Next meeting time]
        `.trim();
        
        this.insertTemplate(template);
    }

    insertReportTemplate() {
        const template = `
# Report Title

**Date:** [Report Date]
**Author:** [Your Name]

## Executive Summary
[Brief overview of the report]

## Introduction
[Background and context]

## Methodology
[How the data was collected/analyzed]

## Findings
### Key Finding 1
[Description]

### Key Finding 2
[Description]

## Conclusions
[Main conclusions]

## Recommendations
- [Recommendation 1]
- [Recommendation 2]

## Appendices
[Any additional materials]
        `.trim();
        
        this.insertTemplate(template);
    }

    saveSettings() {
        const settings = {
            language: this.language,
            autoCapitalize: this.autoCapitalize,
            punctuationMode: this.punctuationMode
        };
        localStorage.setItem('voiceToTextSettings', JSON.stringify(settings));
    }

    loadSettings() {
        const saved = localStorage.getItem('voiceToTextSettings');
        if (saved) {
            const settings = JSON.parse(saved);
            this.language = settings.language || 'en-US';
            this.autoCapitalize = settings.autoCapitalize !== undefined ? settings.autoCapitalize : true;
            this.punctuationMode = settings.punctuationMode !== undefined ? settings.punctuationMode : true;
            
            document.getElementById('languageSelect').value = this.language;
            document.getElementById('autoCapitalize').checked = this.autoCapitalize;
            document.getElementById('punctuationMode').checked = this.punctuationMode;
            
            if (this.recognition) {
                this.recognition.lang = this.language;
            }
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => document.body.removeChild(notification), 300);
        }, 3000);
    }

    showError(message) {
        const error = document.createElement('div');
        error.className = 'error';
        error.textContent = message;
        error.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(error);
        
        setTimeout(() => {
            error.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => document.body.removeChild(error), 300);
        }, 5000);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new VoiceToTextApp();
}); 