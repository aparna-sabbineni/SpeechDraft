# Voice-to-Text Assistant

A modern, feature-rich web application that converts speech to text with advanced voice commands for writing emails, creating tables, and generating summaries.

## Features

### 🎤 Voice Recognition
- Real-time speech-to-text conversion
- Support for multiple languages (English, Spanish, French, German)
- Confidence level indicator
- Continuous listening mode

### 🎯 Voice Commands
- **"New email"** - Insert email template
- **"Create table"** - Generate table template
- **"Summary"** - Create summary template
- **"New line"** - Add line break
- **"Period"** - Add period
- **"Comma"** - Add comma
- **"Question mark"** - Add question mark
- **"Capitalize"** - Capitalize next word
- **"Delete last word"** - Remove last word
- **"Clear all"** - Clear all text

### 📝 Templates
- **Email Template** - Professional email format
- **Meeting Summary** - Structured meeting notes
- **Report Template** - Formal report structure
- **Table Template** - HTML table format

### ⚙️ Settings
- Language selection
- Auto-capitalization toggle
- Punctuation mode toggle
- Settings persistence

### 📋 Output Options
- Copy to clipboard
- Download as text file
- Real-time editing
- Rich text formatting

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Edge, Safari, Firefox)
- Microphone access
- HTTPS connection (required for microphone access)

### Installation
1. Download all files to a local directory
2. Open `index.html` in your web browser
3. Allow microphone access when prompted
4. Click "Start Listening" to begin

### Usage

#### Basic Voice-to-Text
1. Click the "Start Listening" button
2. Speak clearly into your microphone
3. Your speech will be converted to text in real-time
4. Click "Stop" when finished

#### Using Voice Commands
- Say "New email" to insert an email template
- Say "Create table" to generate a table structure
- Say "Summary" to create a summary template
- Use punctuation commands like "Period" or "Comma"

#### Keyboard Shortcuts
- `Ctrl/Cmd + Enter` - Start/Stop listening
- `Ctrl/Cmd + C` - Copy text (when transcript is focused)
- `Ctrl/Cmd + S` - Download text file

#### Templates
- Click template buttons for quick insertion
- Templates include placeholders for customization
- Edit templates directly in the transcript area

## Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 25+ | ✅ Full Support |
| Edge | 79+ | ✅ Full Support |
| Safari | 14.1+ | ✅ Full Support |
| Firefox | 44+ | ⚠️ Limited Support |

## Technical Details

### Speech Recognition API
The application uses the Web Speech API for voice recognition:
- `SpeechRecognition` interface
- Continuous listening mode
- Interim and final results
- Confidence scoring

### Features
- **Real-time Processing**: Converts speech to text as you speak
- **Command Processing**: Recognizes and executes voice commands
- **Template System**: Pre-built templates for common use cases
- **Settings Persistence**: Saves user preferences in localStorage
- **Responsive Design**: Works on desktop and mobile devices

### File Structure
```
SpeachToText/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Troubleshooting

### Microphone Not Working
1. Check browser permissions
2. Ensure HTTPS connection
3. Try refreshing the page
4. Check microphone settings in browser

### Speech Recognition Issues
1. Speak clearly and at normal volume
2. Reduce background noise
3. Check language settings
4. Ensure stable internet connection

### Browser Compatibility
- Use Chrome for best experience
- Enable experimental features in other browsers
- Check browser console for errors

## Customization

### Adding New Commands
Edit the `processCommands()` method in `script.js`:

```javascript
if (lowerText.includes('your command')) {
    // Your custom action
}
```

### Creating New Templates
Add template methods to the `VoiceToTextApp` class:

```javascript
insertCustomTemplate() {
    const template = `Your template content`;
    this.insertTemplate(template);
}
```

### Styling Changes
Modify `styles.css` to customize the appearance:
- Color scheme
- Layout adjustments
- Responsive breakpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Ensure all prerequisites are met
4. Test with different browsers

## Future Enhancements

- [ ] Export to different formats (PDF, DOCX)
- [ ] Cloud storage integration
- [ ] Advanced formatting options
- [ ] Voice command training
- [ ] Multi-language support expansion
- [ ] Offline mode support 