// Get elements
const htmlCode = document.getElementById('html-code');
const cssCode = document.getElementById('css-code');
const jsCode = document.getElementById('js-code');
const previewFrame = document.getElementById('preview-frame');
const refreshBtn = document.getElementById('refresh-btn');

// Function to update preview
function updatePreview() {
    const html = htmlCode.value;
    const css = `<style>${cssCode.value}</style>`;
    const js = `<script>${jsCode.value}<\/script>`;

    const previewDocument = previewFrame.contentDocument || previewFrame.contentWindow.document;

    previewDocument.open();
    previewDocument.write(html + css + js);
    previewDocument.close();
}

// Add event listeners for real-time preview
htmlCode.addEventListener('input', updatePreview);
cssCode.addEventListener('input', updatePreview);
jsCode.addEventListener('input', updatePreview);

// Add event listener for refresh button
refreshBtn.addEventListener('click', updatePreview);

// Load saved code from localStorage on page load
window.addEventListener('load', () => {
    const savedHTML = localStorage.getItem('html-code');
    const savedCSS = localStorage.getItem('css-code');
    const savedJS = localStorage.getItem('js-code');

    if (savedHTML) htmlCode.value = savedHTML;
    if (savedCSS) cssCode.value = savedCSS;
    if (savedJS) jsCode.value = savedJS;

    // Update preview with saved code
    updatePreview();
});

// Save code to localStorage on input
htmlCode.addEventListener('input', () => {
    localStorage.setItem('html-code', htmlCode.value);
});

cssCode.addEventListener('input', () => {
    localStorage.setItem('css-code', cssCode.value);
});

jsCode.addEventListener('input', () => {
    localStorage.setItem('js-code', jsCode.value);
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S to save (prevents default save dialog)
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        updatePreview();
        showNotification('Preview updated!');
    }

    // Ctrl/Cmd + R to refresh preview
    if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
        e.preventDefault();
        updatePreview();
        showNotification('Preview refreshed!');
    }
});

// Notification function
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;

    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove notification after 2 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Initialize with example code
if (!localStorage.getItem('html-code')) {
    htmlCode.value = `<div class="welcome">
  <h1>Welcome to Live Code Preview!</h1>
  <p>Start typing in the editors above to see your code come to life.</p>
  <button onclick="changeColor()">Click Me!</button>
</div>`;

    cssCode.value = `.welcome {
  text-align: center;
  padding: 40px;
  font-family: Arial, sans-serif;
}

.welcome h1 {
  color: #667eea;
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.welcome p {
  color: #555;
  font-size: 1.2rem;
  margin-bottom: 30px;
}

.welcome button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 30px;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s;
}

.welcome button:hover {
  transform: scale(1.05);
}`;

    jsCode.value = `function changeColor() {
  const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.querySelector('.welcome h1').style.color = randomColor;
}`;

    updatePreview();
}
