export interface VoiceProfile {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'neutral';
  accent: 'Indian (IN)' | 'American (US)' | 'British (UK)' | 'Hindi (HI)' | 'Gujarati (GU)' | 'Global / Multilingual';
  language: string; // e.g. 'hi-IN', 'en-IN', 'en-US', 'en-GB', 'gu-IN'
  description: string;
  tag: string;
  sampleText: string;
  pitchDefault: number;
  rateDefault: number;
  avatarBg: string;
}

export const VOICE_PROFILES: VoiceProfile[] = [
  {
    id: 'in-male-aarav',
    name: 'Aarav (Warm Indian Male)',
    gender: 'male',
    accent: 'Indian (IN)',
    language: 'en-IN',
    description: 'Natural, warm, and professional Indian English voice ideal for podcasts, tutorials, and business presentations.',
    tag: 'Popular • Podcast & Narration',
    sampleText: 'Hello everyone! Welcome to Voxora AI studio. Let us create amazing natural voiceovers for your videos today.',
    pitchDefault: 1.0,
    rateDefault: 1.0,
    avatarBg: 'from-orange-500 to-amber-600',
  },
  {
    id: 'in-female-priya',
    name: 'Priya (Friendly Indian Female)',
    gender: 'female',
    accent: 'Indian (IN)',
    language: 'en-IN',
    description: 'Expressive, friendly, and crystal clear Indian English voice suited for customer support, explainers, and ads.',
    tag: 'Best Seller • Conversational',
    sampleText: 'Namaste! I am Priya. I can help you convert any text into smooth, fluent, and realistic speech instantly.',
    pitchDefault: 1.1,
    rateDefault: 1.0,
    avatarBg: 'from-pink-500 to-rose-600',
  },
  {
    id: 'in-male-dev',
    name: 'Dev (Deep Hindi & English)',
    gender: 'male',
    accent: 'Hindi (HI)',
    language: 'hi-IN',
    description: 'Deep resonant voice with perfect Hindi and Indian English pronunciation. Great for storytelling and dramatic intros.',
    tag: 'Cinematic • Deep Tone',
    sampleText: 'नमस्ते दोस्तों! वोक्सोरा एआई में आपका स्वागत है। यहाँ आप बेहतरीन आवाज़ें बना सकते हैं।',
    pitchDefault: 0.9,
    rateDefault: 0.95,
    avatarBg: 'from-purple-600 to-indigo-700',
  },
  {
    id: 'in-female-roshni',
    name: 'Roshni (Sweet Gujarati & Hindi)',
    gender: 'female',
    accent: 'Gujarati (GU)',
    language: 'gu-IN',
    description: 'Sweet, melodious regional voice supporting Gujarati and Hindi with pristine clarity and emotional resonance.',
    tag: 'Regional • Gujarati & Hindi',
    sampleText: 'કેમ છો બધા! વોક્સોરા એઆઈ સ્ટુડિયોમાં આપનું સ્વાગત છે. આપણે સરસ મજાના અવાજો બનાવીશું.',
    pitchDefault: 1.1,
    rateDefault: 1.0,
    avatarBg: 'from-teal-500 to-emerald-600',
  },
  {
    id: 'us-male-marcus',
    name: 'Marcus (Cinematic US Male)',
    gender: 'male',
    accent: 'American (US)',
    language: 'en-US',
    description: 'Authoritative, smooth American broadcast voice. Perfect for YouTube documentaries, ads, and commercial trailers.',
    tag: 'Broadcast • US English',
    sampleText: 'Experience the next generation of voice synthesis. Crisp, natural, and completely unlimited.',
    pitchDefault: 0.95,
    rateDefault: 1.0,
    avatarBg: 'from-blue-600 to-cyan-600',
  },
  {
    id: 'us-female-sophia',
    name: 'Sophia (Calm Corporate US)',
    gender: 'female',
    accent: 'American (US)',
    language: 'en-US',
    description: 'Calm, soothing, and professional US English voice designed for e-learning, meditations, and corporate videos.',
    tag: 'E-Learning • Soothing',
    sampleText: 'Welcome to your daily meditation and productivity guide. Take a deep breath and relax.',
    pitchDefault: 1.0,
    rateDefault: 0.95,
    avatarBg: 'from-violet-500 to-purple-600',
  },
  {
    id: 'uk-male-arthur',
    name: 'Arthur (British Gentleman)',
    gender: 'male',
    accent: 'British (UK)',
    language: 'en-GB',
    description: 'Sophisticated British accent with pristine articulation for audiobooks, history documentaries, and formal speeches.',
    tag: 'Sophisticated • UK English',
    sampleText: 'Good day. Allow me to present an exquisite audio experience crafted with absolute precision.',
    pitchDefault: 0.95,
    rateDefault: 0.98,
    avatarBg: 'from-amber-600 to-yellow-700',
  },
  {
    id: 'uk-female-charlotte',
    name: 'Charlotte (Elegant UK Female)',
    gender: 'female',
    accent: 'British (UK)',
    language: 'en-GB',
    description: 'Graceful and articulate British female voice suited for luxury brand spots and elegant narrative storytelling.',
    tag: 'Luxury • UK English',
    sampleText: 'Discover timeless elegance and exceptional quality designed exclusively for you.',
    pitchDefault: 1.05,
    rateDefault: 1.0,
    avatarBg: 'from-rose-500 to-pink-600',
  },
  {
    id: 'global-male-carlos',
    name: 'Carlos (Spanish Latin)',
    gender: 'male',
    accent: 'Global / Multilingual',
    language: 'es-ES',
    description: 'Vibrant Latin and Spanish voice with natural cadence and energetic rhythm.',
    tag: 'Multilingual • Spanish',
    sampleText: '¡Hola a todos! Bienvenidos a la plataforma de conversión de texto a voz más avanzada.',
    pitchDefault: 1.0,
    rateDefault: 1.0,
    avatarBg: 'from-red-500 to-orange-600',
  },
  {
    id: 'global-female-sakura',
    name: 'Sakura (Japanese Neural)',
    gender: 'female',
    accent: 'Global / Multilingual',
    language: 'ja-JP',
    description: 'Polite, crystal clear Japanese neural voice for anime, gaming, and international communication.',
    tag: 'Multilingual • Japanese',
    sampleText: 'こんにちは！VOXORA AIスタジオへようこそ。自然で美しい音声を作成しましょう。',
    pitchDefault: 1.1,
    rateDefault: 1.0,
    avatarBg: 'from-indigo-500 to-blue-600',
  }
];

export const SCRIPT_TEMPLATES = [
  {
    title: '🎬 YouTube Video Intro (Indian English)',
    category: 'YouTube',
    voiceId: 'in-male-aarav',
    text: 'Hey what is up guys! Welcome back to another video. Today we are exploring the ultimate text to speech AI studio that gives you unlimited words, stunning natural voices, and instant MP3 downloads completely free! Let us jump right in.'
  },
  {
    title: '🛍️ E-Commerce Promo (Friendly Female)',
    category: 'Marketing',
    voiceId: 'in-female-priya',
    text: 'Attention shoppers! Get ready for the biggest festive mega sale of the year. Enjoy up to 80% off on all electronics, fashion, and home decor. Shop now before stocks run out! Link is in the description.'
  },
  {
    title: '🙏 Hindi & Gujarati Greetings (नमस्ते / કેમ છો)',
    category: 'Regional',
    voiceId: 'in-female-roshni',
    text: 'नमस्ते दोस्तों! आपका दिन मंगलमय हो। કેમ છો બધા! આશા છે કે તમારો દિવસ ખૂબ જ સારો રહે. Thank you for using Voxora AI.'
  },
  {
    title: '🎙️ Cinematic Storytelling (Deep Dev)',
    category: 'Podcast',
    voiceId: 'in-male-dev',
    text: 'In the heart of the ancient mountains, where legends whisper through the wind, a new era of voice creation begins. Listen closely, for history is about to be rewritten.'
  },
  {
    title: '📢 Corporate Announcement (US Sophia)',
    category: 'Business',
    voiceId: 'us-female-sophia',
    text: 'Good morning team. We are thrilled to announce our Q3 milestone achievements across all global departments. Thank you for your continued dedication and innovative spirit.'
  }
];
