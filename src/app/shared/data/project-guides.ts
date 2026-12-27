export interface ProjectGuide {
  /** Page title in search results. The site name is added after it. */
  seoTitle: string;
  heading: string;
  steps: string[];
  questions: { question: string; answer: string }[];
}

/** Instructions and common questions shown under the free tools, by project id. */
const PROJECT_GUIDES: Record<string, ProjectGuide> = {
  // Guitar Tuner
  '6080763349bc6f34d9313052': {
    seoTitle: 'Free Online Guitar Tuner',
    heading: 'How to tune your guitar online',
    steps: [
      'Press Start and allow the browser to use your microphone.',
      'Pluck one string and let it ring. The tuner shows the closest note.',
      'Watch the marker. Left of the line means the string is flat, so tighten it. Right of the line means it is sharp, so loosen it.',
      'Stop when the marker sits on the line, then move on to the next string.',
    ],
    questions: [
      {
        question: 'What are the notes in standard guitar tuning?',
        answer: 'From the thickest string to the thinnest: E, A, D, G, B, E.',
      },
      {
        question: 'Can I use it for other tunings or instruments?',
        answer: 'Yes. The tuner listens for all 12 notes, not only the six guitar strings. For drop D, for example, tune the thickest string down until it shows D.',
      },
      {
        question: 'What does the number on the marker mean?',
        answer: 'It shows how far you are from the note in cents. There are 100 cents between one note and the next, and anything closer than 5 counts as in tune here.',
      },
      {
        question: 'Does the tuner record me?',
        answer: 'No. The sound is analysed in your browser and is never saved or uploaded.',
      },
    ],
  },
  // Tone Generator App
  '6080780c49bc6f34d9313053': {
    seoTitle: 'Free Online Tone Generator',
    heading: 'How to use the tone generator',
    steps: [
      'Turn your volume down first, especially if you wear headphones.',
      'Choose a wave: sine, square, triangle or sawtooth.',
      'Drag the slider to set the frequency, or pick a note from the list.',
      'Press Play. You can change the wave, the pitch and the volume while the tone plays.',
    ],
    questions: [
      {
        question: 'Which frequencies can it play?',
        answer: 'The slider goes from 1 Hz to about 20,000 Hz, which covers the range of human hearing. Your speakers may not reach both ends of it.',
      },
      {
        question: 'Which wave should I choose?',
        answer: 'Start with sine. It is a pure tone, so it works well for tuning and for testing speakers. Square and sawtooth sound brighter and buzzier, and triangle sits in between.',
      },
      {
        question: 'How do I play a 440 Hz tone?',
        answer: 'Just press Play. The generator starts at 440 Hz, the A4 note that most instruments are tuned to.',
      },
      {
        question: 'Why can\'t I hear very low or very high tones?',
        answer: 'Small speakers struggle with low notes, and most adults hear less at the high end as they get older. Don\'t turn the volume up to make up for it, because the next tone may be very loud.',
      },
    ],
  },
  // Gamepad tester
  '673fd2a82e8e68bdbbbe77a0': {
    seoTitle: 'Free Online Gamepad Tester',
    heading: 'How to test your controller',
    steps: [
      'Connect the controller to your computer over Bluetooth.',
      'Open the tester and press any button, so the browser notices the controller.',
      'Press every button in turn. Each one stays marked after you press it, so it is easy to see what you missed.',
      'Move both sticks and watch the numbers change. If a Vibrate button appears, use it to test the vibration too.',
    ],
    questions: [
      {
        question: 'Which controllers does it support?',
        answer: 'It has layouts for Xbox and PlayStation controllers and for Nintendo Joy-Cons.',
      },
      {
        question: 'How do I check for stick drift?',
        answer: 'Let go of both sticks and look at the numbers. They should stay close to 0.00. If one keeps moving or rests far from zero, that stick is probably drifting.',
      },
      {
        question: 'Why is my controller not detected?',
        answer: 'Browsers hide a controller until you press one of its buttons, so try that first. If nothing happens, check that it is paired with your computer and reload the page.',
      },
    ],
  },
  // Sprite Generator
  '6755bbc0aa85985bb9b08fa1': {
    seoTitle: 'Free Online Sprite Sheet Generator',
    heading: 'How to make a sprite sheet',
    steps: [
      'Press the plus button and add your images. You can select several at once.',
      'Choose a horizontal, vertical or diagonal arrangement.',
      'Set the spacing between the images in pixels.',
      'Check the preview, then download your sprite as a PNG.',
    ],
    questions: [
      {
        question: 'What is a sprite sheet?',
        answer: 'It is one image that holds many smaller ones. Games use sprite sheets for animation frames, and websites use them to load a set of icons with a single request.',
      },
      {
        question: 'Are my images uploaded anywhere?',
        answer: 'No. The sprite is put together in your browser, so your images never leave your computer.',
      },
      {
        question: 'Does it keep transparent backgrounds?',
        answer: 'Yes. The result is a PNG, so transparent areas stay transparent.',
      },
    ],
  },
};

export default PROJECT_GUIDES;
