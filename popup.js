document.getElementById('send').addEventListener('click', () => {
  const oneHourAgo = Date.now() - 3600000; // last 1 hour

  chrome.history.search({
    text: '',
    maxResults: 30,
    startTime: oneHourAgo
  }, (data) => {
    const historyList = data.map(item => 
      `${new Date(item.lastVisitTime).toLocaleTimeString()}: ${item.title || 'No title'} - ${item.url}`
    ).join('\n\n');

    navigator.clipboard.writeText(historyList).then(() => {
      document.getElementById('status').innerHTML = 
        '✅ History copied to clipboard!<br>Paste it into Grok/ChatGPT and say:<br>"Act as BrowserResume AI"';
    });
  });
});

document.getElementById('resume').addEventListener('click', () => {
  document.getElementById('status').textContent = 'In full version: AI would suggest & reopen tabs from Notion...';
});