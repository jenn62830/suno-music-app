const SUNO_API_URL = 'https://api.sunoapi.org/api/v1/generate';
const SUNO_STATUS_URL = 'https://api.sunoapi.org/api/v1/generate/record-info';
const API_KEY = '87f56749c88278478e7a67dcfeaba273';

/**
 * Initiates the music generation task.
 * @param {string} prompt - The user's idea for the song.
 * @param {boolean} instrumental - If true, no lyrics will be generated.
 * @param {string} model - The Suno AI model to use.
 * @param {string} style - The music style (required for Custom Mode).
 * @param {string} title - The title of the track (required for Custom Mode).
 * @returns {Promise<string>} The Task ID
 */
export async function generateMusic({ prompt, instrumental, model, style, title }) {
  const payload = {
    customMode: true,
    instrumental: instrumental,
    model: model || 'V5',
    prompt: instrumental ? "" : prompt,
    style: style || 'Pop',
    title: title || 'Generated Track',
    callBackUrl: 'https://api.example.com/callback'
  };

  const response = await fetch(SUNO_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Generation failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  if (data.code !== 200) {
    throw new Error(data.msg || 'API Error');
  }

  return data.data.taskId;
}

/**
 * Gets the status of a music generation task.
 * @param {string} taskId - The generation task ID.
 * @returns {Promise<Object>} Status object containing status, errorCode, and sunoData
 */
export async function getGenerationStatus(taskId) {
  const url = new URL(SUNO_STATUS_URL);
  url.searchParams.append('taskId', taskId);

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${API_KEY}`
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to get status: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  if (data.code !== 200) {
    throw new Error(data.msg || 'API Error');
  }

  return data.data;
}
