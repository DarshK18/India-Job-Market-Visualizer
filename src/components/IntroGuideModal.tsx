import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  onNavigate: (target?: string) => void;
}

const STEPS = [
  {
    title: 'Welcome to the Job Market Explorer',
    why: 'This dashboard helps you explore Indian occupations and compare project estimates for 2027 and 2028.',
    action: 'Follow this short tour to learn where the controls are. You can reopen it with the Guide button anytime.',
  },
  {
    target: 'metrics',
    title: 'Choose a map layer',
    why: 'Each layer answers a different question about the workforce.',
    action: 'Switch between AI exposure, verdict, hiring outlook, median pay and education. The map colors and legend change with the layer.',
  },
  {
    target: 'year-scale',
    title: 'Set the year and scale',
    why: 'The year changes forecast values. The size setting helps you explore different workforce views.',
    action: 'Choose 2027 or 2028, then switch between Actual and Urban Focus to change tile sizing.',
  },
  {
    target: 'search',
    title: 'Find a role',
    why: 'The map contains many occupations, so filtering helps you find a specific role quickly.',
    action: 'Search by occupation name or NCO code. You can also select a hiring tier in the sidebar to narrow the map.',
  },
  {
    target: 'map',
    title: 'Explore the workforce map',
    why: 'Each tile represents an occupation. Its size reflects workforce and its color follows the selected layer.',
    action: 'Hover for a summary or select a tile to see pay, exposure, task breakdown and skills in the sidebar.',
  },
  {
    target: 'compare',
    title: 'Compare occupations',
    why: 'Side-by-side values help you see how two or more roles differ across the same metrics.',
    action: 'Select a tile and choose Add to Compare in its sidebar. Repeat for up to three roles, then open Compare here. You can also Shift+click tiles.',
  },
  {
    target: 'chat',
    title: 'Ask the chatbot',
    why: 'The assistant helps you find information in the project records.',
    action: 'Ask about a role, salary or AI impact. Responses appear progressively and include citations. You can stop a response or manage chat history.',
  },
  {
    target: 'about',
    title: 'Read the data notes',
    why: 'The estimates have limitations, and the source context matters when interpreting them.',
    action: 'Open About & Data to read the project context and exposure caveats, or visit the repository to inspect the data and color scales.',
  },
] as const;

const HINDI = [
  ['जॉब मार्केट एक्सप्लोरर में आपका स्वागत है', 'यह डैशबोर्ड भारत की नौकरियों और 2027–28 के अनुमानों को समझने और तुलना करने में मदद करता है।', 'इस छोटे टूर में हर कंट्रोल को जानें। बाद में Guide बटन से इसे फिर खोल सकते हैं।'],
  ['मैप की परत चुनें', 'हर परत रोजगार से जुड़े अलग सवाल का जवाब दिखाती है।', 'AI Exposure, Verdict, Hiring Outlook, Median Pay या Education चुनें। मैप के रंग और लेजेंड उसी हिसाब से बदलेंगे।'],
  ['साल और आकार चुनें', 'साल बदलने से अनुमान बदलते हैं। आकार की सेटिंग से भूमिकाओं को अलग तरीके से देख सकते हैं।', '2027 या 2028 चुनें। Actual और Urban Focus से टाइल का आकार बदलें।'],
  ['कोई भूमिका खोजें', 'खोज से कई भूमिकाओं में से सही भूमिका जल्दी मिलती है।', 'नाम या NCO कोड से खोजें। Hiring tier चुनकर भी मैप को सीमित कर सकते हैं।'],
  ['वर्कफोर्स मैप देखें', 'हर टाइल एक भूमिका है। उसका आकार वर्कफोर्स और रंग चुने गए मेट्रिक को दर्शाता है।', 'टाइल पर माउस रखें या उसे चुनें। साइडबार में वेतन, AI एक्सपोज़र, टास्क और स्किल्स देखें।'],
  ['भूमिकाओं की तुलना करें', 'साथ-साथ मेट्रिक्स देखने से भूमिकाओं का अंतर समझ आता है।', 'टाइल चुनकर Add to Compare दबाएँ। अधिकतम तीन भूमिकाएँ जोड़ें और Compare खोलें। Shift+click भी कर सकते हैं।'],
  ['चैटबॉट से पूछें', 'चैटबॉट प्रोजेक्ट के रिकॉर्ड में जानकारी खोजने में मदद करता है।', 'भूमिका, वेतन या AI के प्रभाव पर सवाल पूछें। जवाब स्रोतों के साथ धीरे-धीरे दिखता है। History से चैट मैनेज करें।'],
  ['डेटा के नोट पढ़ें', 'अनुमानों की सीमाएँ और स्रोत समझना ज़रूरी है।', 'About & Data खोलकर संदर्भ और सीमाएँ पढ़ें। रिपॉजिटरी में डेटा और रंगों की स्केल भी देख सकते हैं।'],
] as const;

export default function IntroGuideModal({ open, onClose, onNavigate }: Props) {
  const [step, setStep] = useState(0);
  const [hindi, setHindi] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const current = STEPS[step];
  const target = 'target' in current ? current.target : undefined;
  const goTo = (index: number) => {
    const next = STEPS[index];
    onNavigate('target' in next ? next.target : undefined);
    setStep(index);
  };

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open || !target) return;
    const element = document.querySelector<HTMLElement>(`[data-guide="${target}"]`);
    if (!element) return;
    element.classList.add('guide-highlight');
    element.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    return () => element.classList.remove('guide-highlight');
  }, [open, target]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return <section ref={panelRef} tabIndex={-1} role="dialog" aria-label="Dashboard guide" lang={hindi ? 'hi' : 'en'} className="guide-panel">
    <div className="guide-top">
      <span><Compass size={15} /> {hindi ? 'डैशबोर्ड गाइड' : 'Dashboard guide'}</span>
      <div className="guide-top-actions">
        <button onClick={() => setHindi(value => !value)}>{hindi ? 'English' : 'हिंदी'}</button>
        <button onClick={onClose} aria-label="Close guide"><X size={16} /></button>
      </div>
    </div>
    <div className="guide-progress" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
      {STEPS.map((_, i) => <i key={i} className={i <= step ? 'filled' : ''} />)}
    </div>
    <div className="guide-count">{hindi ? 'चरण' : 'STEP'} {step + 1} / {STEPS.length}</div>
    <h2>{hindi ? HINDI[step][0] : current.title}</h2>
    <div className="guide-explanation"><strong>{hindi ? 'यह सेक्शन क्यों है?' : 'Why this section?'}</strong><p>{hindi ? HINDI[step][1] : current.why}</p></div>
    <div className="guide-explanation"><strong>{hindi ? 'आप क्या कर सकते हैं?' : 'What can you do?'}</strong><p>{hindi ? HINDI[step][2] : current.action}</p></div>
    <div className="guide-actions">
      <button onClick={onClose} className="guide-skip">{hindi ? 'छोड़ें' : 'Skip guide'}</button>
      <div>
        {step > 0 && <button className="guide-back" onClick={() => goTo(step - 1)} aria-label="Previous step"><ArrowLeft size={15} /></button>}
        <button className="guide-next" onClick={() => step === STEPS.length - 1 ? onClose() : goTo(step + 1)}>
          {step === STEPS.length - 1 ? (hindi ? 'समाप्त' : 'Finish') : (hindi ? 'आगे' : 'Next')} <ArrowRight size={15} />
        </button>
      </div>
    </div>
  </section>;
}
