
import React, { useState, useEffect, useMemo } from 'react';
import { WritingState, ObjectType } from './types';
import { OBJECT_TYPES, SUGGESTIONS_BY_TYPE } from './constants';
import { generateParagraph } from './geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState(0);
  const [displayedObjects, setDisplayedObjects] = useState<string[]>([]);
  const [form, setForm] = useState<WritingState>({
    grade: '4',
    sentenceCount: 8,
    objectType: 'Bút máy',
    objectName: '',
    appearance: '',
    color: '',
    structure: '',
    usage: '',
    feeling: '',
  });

  // Display Settings for the result
  const [displaySettings, setDisplaySettings] = useState({
    fontSize: 'text-2xl',
    lineHeight: 'leading-relaxed',
    fontFamily: 'font-standard'
  });

  const [visibleSuggestions, setVisibleSuggestions] = useState<string[]>([]);
  const [usedSuggestions, setUsedSuggestions] = useState<Record<string, string[]>>({});
  const [result, setResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Xáo trộn danh sách đồ vật ban đầu
  useEffect(() => {
    shuffleObjects();
  }, []);

  const shuffleObjects = () => {
    const shuffled = [...OBJECT_TYPES].sort(() => 0.5 - Math.random());
    setDisplayedObjects(shuffled.slice(0, 8)); 
  };

  const currentTypeSuggestions = useMemo(() => {
    return SUGGESTIONS_BY_TYPE[form.objectType] || SUGGESTIONS_BY_TYPE['Khác'];
  }, [form.objectType]);

  const updateVisibleSuggestions = (field: string) => {
    const all = (currentTypeSuggestions as any)[field] as string[];
    if (!all) return;

    const previouslyUsed = usedSuggestions[field] || [];
    let available = all.filter(s => !previouslyUsed.includes(s));
    
    if (available.length < 4) {
      available = all;
      setUsedSuggestions(prev => ({ ...prev, [field]: [] }));
    }

    const shuffled = [...available].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 4);
    
    setVisibleSuggestions(selected);
    setUsedSuggestions(prev => ({
      ...prev,
      [field]: [...(prev[field] || []), ...selected].slice(-12)
    }));
  };

  useEffect(() => {
    if (step === 0) {
      setForm(prev => ({
        ...prev,
        appearance: '',
        color: '',
        structure: '',
        usage: '',
        feeling: '',
        objectName: prev.objectType === 'Khác' ? '' : prev.objectType
      }));
    }
  }, [form.objectType]);

  useEffect(() => {
    const stepsFields: (string | null)[] = [
      null, 'objectNames', 'appearance', 'color', 'structure', 'usage', 'feeling'
    ];
    const field = stepsFields[step];
    if (field) {
      updateVisibleSuggestions(field);
    }
  }, [step, form.objectType]);

  const handleNext = () => {
    if (step === 1 && !form.objectName.trim()) {
      setError('Em hãy đặt tên cho đồ vật nhé!');
      return;
    }
    setError('');
    setStep(s => s + 1);
  };

  const handleBack = () => {
    setError('');
    setStep(s => s - 1);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError('');
    try {
      const p = await generateParagraph(form);
      setResult(p);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { title: "Chọn đồ vật", field: 'objectType' },
    { title: "Tên gọi cụ thể", field: 'objectName' },
    { title: "Hình dáng", field: 'appearance' },
    { title: "Màu sắc", field: 'color' },
    { title: "Cấu tạo & Bộ phận", field: 'structure' },
    { title: "Cách sử dụng", field: 'usage' },
    { title: "Tình cảm của em", field: 'feeling' }
  ];

  const currentStepInfo = steps[step];

  return (
    <div className="min-h-screen bg-[#f0f7ff] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <div className="inline-block bg-white p-6 rounded-[2.5rem] shadow-sm mb-6 border-b-8 border-blue-100">
            <h1 className="text-5xl md:text-6xl font-black text-blue-900 flex items-center justify-center gap-4">
              <span className="text-yellow-500 text-6xl">🖋️</span> Bút Vàng
            </h1>
          </div>
          <p className="text-blue-600 font-black uppercase tracking-[0.4em] text-sm md:text-base">Múa bút thành văn - Học tập thật vui</p>
        </header>

        <div className="bg-white rounded-[4rem] shadow-2xl border-[12px] border-white overflow-hidden transition-all duration-500">
          {!result ? (
            <div className="p-10 md:p-16">
              {/* Top Settings Bar */}
              <div className="flex flex-col lg:flex-row gap-8 mb-14 p-8 bg-blue-50/50 rounded-[3rem] border-2 border-blue-100 shadow-inner">
                <div className="flex-1">
                  <label className="block text-sm font-black text-blue-400 mb-4 uppercase tracking-widest">Em học lớp mấy nhỉ?</label>
                  <div className="flex p-2 bg-white rounded-3xl border-4 border-blue-100">
                    {['3', '4'].map(g => (
                      <button
                        key={g}
                        onClick={() => setForm({...form, grade: g as any})}
                        className={`flex-1 py-5 rounded-2xl font-black text-2xl transition-all ${form.grade === g ? 'bg-blue-600 text-white shadow-xl scale-[1.02]' : 'text-blue-400 hover:bg-blue-50'}`}
                      >
                        Lớp {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex-[2]">
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-sm font-black text-blue-400 uppercase tracking-widest">Muốn viết đoạn văn dài bao nhiêu?</label>
                    <span className="bg-blue-600 text-white text-base px-5 py-2 rounded-full font-black shadow-lg">{form.sentenceCount} CÂU</span>
                  </div>
                  <div className="relative pt-6">
                    <input 
                      type="range" min="5" max="15" 
                      value={form.sentenceCount}
                      onChange={e => setForm({...form, sentenceCount: parseInt(e.target.value)})}
                      className="w-full h-5 bg-blue-100 rounded-full appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between mt-3 text-xs font-black text-blue-400 px-1">
                      <span>NGẮN GỌN</span>
                      <span>CHI TIẾT</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Tracker */}
              <div className="flex gap-3 mb-16">
                {steps.map((_, i) => (
                  <div key={i} className={`h-3 flex-1 rounded-full transition-all duration-1000 ${i <= step ? 'bg-blue-600 shadow-md scale-y-125' : 'bg-gray-100'}`} />
                ))}
              </div>

              {/* Main Content Area */}
              <div className="min-h-[480px] flex flex-col">
                <div className="mb-10 text-center md:text-left">
                   <p className="text-blue-500 text-base font-black uppercase mb-3 tracking-widest bg-blue-50 inline-block px-4 py-1 rounded-full">BƯỚC {step + 1} TRÊN {steps.length}</p>
                   <h2 className="text-5xl md:text-6xl font-black text-gray-800 leading-tight">
                    {currentStepInfo.title}
                  </h2>
                </div>

                {step === 0 ? (
                  <div className="space-y-10">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                      {displayedObjects.map(t => (
                        <button
                          key={t}
                          onClick={() => { setForm({...form, objectType: t}); handleNext(); }}
                          className={`group p-8 rounded-[3rem] border-4 text-left transition-all hover:scale-[1.08] active:scale-95 flex flex-col items-center justify-center text-center gap-4 ${form.objectType === t ? 'bg-blue-600 border-blue-600 text-white shadow-2xl' : 'bg-white border-blue-50 hover:border-blue-400 text-gray-700'}`}
                        >
                          <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-5xl ${form.objectType === t ? 'bg-white/20' : 'bg-blue-50 group-hover:bg-blue-100'}`}>
                            {t === 'Gấu bông' ? '🧸' : t === 'Bút máy' ? '🖋️' : t === 'Đồng hồ' ? '⏰' : t === 'Cặp sách' ? '🎒' : t === 'Thước kẻ' ? '📏' : t === 'Hộp bút' ? '🎨' : '✨'}
                          </div>
                          <p className="font-black text-2xl">{t}</p>
                        </button>
                      ))}
                      <button
                        onClick={() => { setForm({...form, objectType: 'Khác'}); handleNext(); }}
                        className={`group p-8 rounded-[3rem] border-4 text-left transition-all hover:scale-[1.08] active:scale-95 flex flex-col items-center justify-center text-center gap-4 ${form.objectType === 'Khác' ? 'bg-gray-800 border-gray-800 text-white shadow-2xl' : 'bg-white border-dashed border-gray-200 hover:border-gray-500 text-gray-400'}`}
                      >
                        <div className="w-20 h-20 rounded-[2rem] bg-gray-50 flex items-center justify-center text-5xl group-hover:bg-gray-100">❓</div>
                        <p className="font-black text-2xl">Đồ vật khác</p>
                      </button>
                    </div>
                    <div className="flex justify-center">
                      <button 
                        onClick={shuffleObjects}
                        className="flex items-center gap-3 px-10 py-5 bg-white border-4 border-blue-100 text-blue-600 font-black rounded-full hover:bg-blue-50 hover:border-blue-300 transition-all active:scale-95 shadow-lg text-xl"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 256 256"><path d="M213.66,101.66l-24,24a8,8,0,0,1-11.32-11.32L196.69,96H160a48.05,48.05,0,0,0-48,48v16a8,8,0,0,1-16,0V144a64.07,64.07,0,0,1,64-64h36.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l24,24A8,8,0,0,1,213.66,101.66ZM96,160H64.31l18.35,18.34a8,8,0,0,1-11.32,11.32l-24-24a8,8,0,0,1,0-11.32l24-24a8,8,0,0,1,11.32,11.32L64.31,144H96a48.05,48.05,0,0,0,48-48V80a8,8,0,0,1,16,0V96A64.07,64.07,0,0,1,96,160Z"></path></svg>
                        Đổi sang bộ đồ vật khác
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-12 animate-in fade-in slide-in-from-right-10 duration-500">
                    <div className="relative">
                      <textarea
                        autoFocus
                        value={form[currentStepInfo.field as keyof WritingState] as string}
                        onChange={e => setForm({...form, [currentStepInfo.field]: e.target.value})}
                        className="w-full p-10 text-3xl font-bold border-[6px] border-blue-50 rounded-[3.5rem] focus:border-blue-400 focus:ring-[12px] focus:ring-blue-50 outline-none transition-all min-h-[220px] bg-white text-gray-800 placeholder:text-gray-200 shadow-inner"
                        placeholder={step === 1 ? "Ví dụ: Anh bạn bút mực tím..." : "Nhập tại đây hoặc chọn gợi ý..."}
                      />
                    </div>

                    <div className="bg-blue-50/40 p-10 rounded-[4rem] border-2 border-blue-100">
                      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6 px-4">
                        <p className="text-lg font-black text-blue-500 uppercase tracking-widest flex items-center gap-4">
                          <span className="w-3 h-3 bg-blue-600 rounded-full animate-ping"></span>
                          Gợi ý {step === 1 ? "tên gọi dí dóm" : `cho ${form.objectType}`}
                        </p>
                        <button 
                          onClick={() => updateVisibleSuggestions(step === 1 ? 'objectNames' : currentStepInfo.field as any)}
                          className="text-blue-600 text-lg font-black hover:text-blue-700 bg-white px-8 py-3 rounded-full transition-all border-2 border-blue-100 shadow-md flex items-center gap-3 active:scale-95"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256"><path d="M224,128a96,96,0,0,1-144.1,83.1l-43.9,11a8,8,0,0,1-9.7-9.7l11-43.9A96,96,0,1,1,224,128Z" opacity="0.2"></path><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM112,88a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16h-32A8,8,0,0,1,112,88Zm0,40a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16h-32A8,8,0,0,1,112,128Zm0,40a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16h-32A8,8,0,0,1,112,168Z"></path></svg>
                          Đổi bộ gợi ý mới
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {visibleSuggestions.map((s, i) => (
                          <button
                            key={i}
                            onClick={() => setForm({...form, [currentStepInfo.field]: s})}
                            className={`p-8 text-left rounded-[2rem] border-4 text-2xl font-black transition-all duration-300 ${form[currentStepInfo.field as keyof WritingState] === s ? 'bg-blue-600 border-blue-600 text-white shadow-2xl scale-[1.03]' : 'bg-white border-blue-50 hover:border-blue-300 text-gray-700 hover:bg-blue-50 shadow-sm'}`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Bar */}
              <div className="mt-20 flex items-center justify-between pt-12 border-t-4 border-blue-50">
                {step > 0 ? (
                  <button onClick={handleBack} className="flex items-center gap-3 px-10 py-6 font-black text-gray-400 hover:text-blue-600 transition-all active:scale-95 text-2xl">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"></path></svg>
                    QUAY LẠI
                  </button>
                ) : <div />}

                {step < steps.length - 1 ? (
                  <button 
                    onClick={handleNext}
                    className="flex items-center gap-4 px-16 py-7 bg-blue-600 text-white font-black rounded-[2.5rem] shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.05] active:scale-95 transition-all text-3xl"
                  >
                    TIẾP THEO
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 256 256"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path></svg>
                  </button>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="flex items-center gap-6 px-16 py-7 bg-gradient-to-br from-blue-600 to-indigo-800 text-white font-black rounded-[2.5rem] shadow-2xl shadow-blue-300 hover:opacity-95 hover:scale-[1.05] active:scale-95 transition-all text-3xl disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin h-10 w-10 text-white" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        ĐANG VIẾT...
                      </>
                    ) : (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 256 256"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"></path></svg>
                        HOÀN THÀNH
                      </>
                    )}
                  </button>
                )}
              </div>
              
              {error && <p className="mt-10 p-8 bg-red-50 text-red-600 rounded-[2.5rem] text-center text-2xl font-black border-4 border-red-100 animate-bounce shadow-lg">{error}</p>}
            </div>
          ) : (
            <div className="p-10 md:p-16 animate-in zoom-in-95 duration-700">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">
                <div>
                  <h2 className="text-5xl md:text-6xl font-black text-blue-900 leading-tight mb-4">Tác phẩm của em ✨</h2>
                  <p className="text-blue-500 font-black text-2xl underline decoration-wavy underline-offset-8">Miêu tả {form.objectName}</p>
                </div>
                <div className="bg-blue-600 text-white px-8 py-4 rounded-3xl text-xl font-black shadow-2xl shadow-blue-200">
                  {form.sentenceCount} CÂU • LỚP {form.grade}
                </div>
              </div>

              {/* Customizable Display Toolbar */}
              <div className="mb-8 p-6 bg-white border-4 border-blue-50 rounded-[2.5rem] flex flex-wrap gap-10 shadow-sm">
                {/* Font Size Control */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest px-2">Cỡ chữ</span>
                  <div className="flex bg-blue-50 p-1 rounded-2xl">
                    {[
                      {label: 'Bé', val: 'text-xl'},
                      {label: 'Vừa', val: 'text-2xl'},
                      {label: 'Lớn', val: 'text-3xl'},
                      {label: 'To', val: 'text-4xl'}
                    ].map(s => (
                      <button 
                        key={s.val}
                        onClick={() => setDisplaySettings({...displaySettings, fontSize: s.val})}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${displaySettings.fontSize === s.val ? 'bg-blue-600 text-white shadow-md' : 'text-blue-400 hover:text-blue-600'}`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Line Height Control */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest px-2">Giãn dòng</span>
                  <div className="flex bg-blue-50 p-1 rounded-2xl">
                    {[
                      {label: 'Hẹp', val: 'leading-normal'},
                      {label: 'Vừa', val: 'leading-relaxed'},
                      {label: 'Rộng', val: 'leading-loose'}
                    ].map(l => (
                      <button 
                        key={l.val}
                        onClick={() => setDisplaySettings({...displaySettings, lineHeight: l.val})}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${displaySettings.lineHeight === l.val ? 'bg-blue-600 text-white shadow-md' : 'text-blue-400 hover:text-blue-600'}`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Family Control */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest px-2">Kiểu chữ</span>
                  <div className="flex bg-blue-50 p-1 rounded-2xl">
                    {[
                      {label: 'Chữ in', val: 'font-standard'},
                      {label: 'Viết tay', val: 'font-handwriting'},
                      {label: 'Nghệ thuật', val: 'font-artistic'}
                    ].map(f => (
                      <button 
                        key={f.val}
                        onClick={() => setDisplaySettings({...displaySettings, fontFamily: f.val})}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${displaySettings.fontFamily === f.val ? 'bg-blue-600 text-white shadow-md' : 'text-blue-400 hover:text-blue-600'}`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="bg-blue-50/20 p-14 md:p-20 rounded-[4rem] border-8 border-white shadow-inner relative overflow-hidden transition-all duration-500 min-h-[400px]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/10 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/10 rounded-full -ml-32 -mb-32 blur-[100px]"></div>
                
                <p 
                  className={`relative ${displaySettings.fontSize} ${displaySettings.lineHeight} ${displaySettings.fontFamily} text-gray-800 font-bold text-justify indent-[100px] transition-all duration-300`}
                >
                  {result}
                </p>
              </div>

              <div className="mt-16 flex flex-col sm:flex-row gap-8">
                <button 
                  onClick={() => {setResult(''); setStep(0); shuffleObjects();}}
                  className="flex-1 py-8 bg-white border-[6px] border-blue-600 text-blue-600 font-black rounded-[3rem] hover:bg-blue-50 transition-all active:scale-95 shadow-xl shadow-blue-50 flex items-center justify-center gap-4 text-3xl"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 256 256"><path d="M224,128a96,96,0,0,1-96,96,95.39,95.39,0,0,1-61.16-22.11L33.37,215.31A16,16,0,0,1,12,204.49V48A16,16,0,0,1,28,32H224a96,96,0,0,1,0,192Zm-16,0a80,80,0,1,0-80,80,79.52,79.52,0,0,0,51-18.49L160.69,171.31A16,16,0,0,1,176,160h32a80,80,0,0,0,0-32Z" opacity="0.2"></path><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM112,88a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16h-32A8,8,0,0,1,112,88Zm0,40a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16h-32A8,8,0,0,1,112,128Zm0,40a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16h-32A8,8,0,0,1,112,168Z"></path></svg>
                  TẢ MÓN KHÁC
                </button>
                <button 
                  onClick={() => {navigator.clipboard.writeText(result); alert("Đã sao chép rồi nhé! Em hãy dán vào vở hoặc chia sẻ với mọi người.");}}
                  className="flex-1 py-8 bg-blue-600 text-white font-black rounded-[3rem] hover:bg-blue-700 transition-all shadow-2xl shadow-blue-300 active:scale-95 flex items-center justify-center gap-4 text-3xl"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 256 256"><path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z"></path></svg>
                  SAO CHÉP BÀI
                </button>
              </div>
            </div>
          )}
        </div>

        <footer className="mt-20 text-center pb-10">
          <p className="text-blue-500 font-black text-xl uppercase tracking-[0.5em] mb-4">🎈 CHÚC EM HỌC TẬP THẬT TỐT 🎈</p>
          <p className="text-gray-400 text-sm font-bold italic">Bút Vàng - Đồng hành cùng học sinh Tiểu học Việt Nam</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
