const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const rewriteBtn = document.getElementById('rewriteBtn');
const loader = document.getElementById('loader');
const btnText = document.querySelector('.btn-text');
const charCount = document.querySelector('.char-count');
const statsPanel = document.getElementById('statsPanel');
const semanticBar = document.querySelector('.progress-bar.semantic');
const lexicalBar = document.querySelector('.progress-bar.lexical');
const semanticScore = document.getElementById('semanticScore');
const lexicalScore = document.getElementById('lexicalScore');

inputText.addEventListener('input', () => {
    charCount.textContent = `${inputText.value.length} characters`;
});

rewriteBtn.addEventListener('click', async () => {
    const text = inputText.value.trim();
    if (!text) return;

    // UI Loading State
    rewriteBtn.disabled = true;
    btnText.style.visibility = 'hidden';
    loader.style.display = 'block';
    outputText.value = '';
    statsPanel.style.opacity = '0';

    try {
        const response = await fetch('/api/rewrite', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text })
        });

        const data = await response.json();

        if (data.error) {
            outputText.value = 'Error: ' + data.error;
        } else {
            typeWriter(data.rewritten_text);
            updateStats(data.semantic_similarity, data.plagiarism_score);
        }

    } catch (error) {
        outputText.value = 'Error connecting to server. Please try again.';
        console.error(error);
    } finally {
        rewriteBtn.disabled = false;
        btnText.style.visibility = 'visible';
        loader.style.display = 'none';
    }
});

function typeWriter(text) {
    let index = 0;
    outputText.value = '';

    function type() {
        if (index < text.length) {
            outputText.value += text.charAt(index);
            index++;
            setTimeout(type, 10); // Typing speed
        }
    }
    type();
}

function updateStats(semantic, lexical) {
    statsPanel.style.opacity = '1';

    // Animate bars
    setTimeout(() => {
        semanticBar.style.width = `${semantic}%`;
        lexicalBar.style.width = `${lexical}%`;
    }, 100);

    semanticScore.textContent = `${semantic}%`;
    lexicalScore.textContent = `${lexical}%`;

    // Dynamic coloring based on thresholds
    if (semantic > 70) {
        semanticBar.style.background = '#10b981'; // Green (Good)
    } else {
        semanticBar.style.background = '#f59e0b'; // Orange (Warning)
    }

    if (lexical < 30) {
        lexicalBar.style.background = '#10b981'; // Green (Good)
    } else if (lexical < 50) {
        lexicalBar.style.background = '#f59e0b'; // Orange (Warning)
    } else {
        lexicalBar.style.background = '#ef4444'; // Red (Bad)
    }
}
