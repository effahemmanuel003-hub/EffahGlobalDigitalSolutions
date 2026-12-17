// TextMeBot WhatsApp integration (optional, ~$1/month).
// Add the API call here once you have a TextMeBot account + API key.
// Docs: https://textmebot.com
export async function sendWhatsApp(to, message) {
  const apiKey = process.env.TEXTMEBOT_API_KEY;
  if (!apiKey || !to) {
    return { skipped: true, reason: 'TextMeBot not configured' };
  }
  // Example (adjust to the current TextMeBot API):
  // const res = await fetch('https://api.textmebot.com/send', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
  //   body: JSON.stringify({ to, text: message }),
  // });
  // return res.json();
  return { skipped: true, reason: 'TextMeBot API call pending' };
}
