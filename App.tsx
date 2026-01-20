
import React, { useState, useEffect, useMemo } from 'react';
import { WritingState } from './types';
import { OBJECT_TYPES, SUGGESTIONS_BY_TYPE } from './constants';
import { generateParagraph, generateObjectIllustration } from './geminiService';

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

  // Cấu hình hiển thị kết quả
  const [displaySettings, setDisplaySettings] = useState({
    fontSize: 'text-2xl',
    lineHeight: 'leading-relaxed',
    fontFamily: 'font-standard'
  });

  const [visibleSuggestions, setVisibleSuggestions] = useState<string[]>([]);
  const [usedSuggestions, setUsedSuggestions] = useState<Record<string, string[]>>({});
  const [result, setResult] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(false);
  const [isImageZoomed, setIsImageZoomed] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [hasApiKey, setHasApiKey] = useState<boolean>(true);

  // Kiểm tra API key khi khởi chạy
  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      if (window.aistudio?.hasSelectedApiKey) {
        // @ts-ignore
        const has = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(has);
      }
    };
    checkKey();
  }, []);

  // Khóa cuộn trang khi ảnh được phóng to
  useEffect(() => {
    if (isImageZoomed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isImageZoomed]);

  const handleOpenKey = async () => {
    // @ts-ignore
    if (window.aistudio?.openSelectKey) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };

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
    setIsImageLoading(true);
    setError('');
    
    try {
      const p = await generateParagraph(form);
      setResult(p);
      
      const img = await generateObjectIllustration(form);
      setImageUrl(img);
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setHasApiKey(false);
        setError("Em cần chọn lại Mã khóa (API Key) từ một dự án có trả phí để tiếp tục nhé!");
      } else {
        setError(err.message || "Có lỗi xảy ra, em thử lại nhé!");
      }
    } finally {
      setIsLoading(false);
      setIsImageLoading(false);
    }
  };

  const regenerateImage = async (e: React.MouseEvent) => {
    e.stopPropagation(); // Không kích hoạt zoom khi nhấn nút này
    setIsImageLoading(true);
    try {
      const img = await generateObjectIllustration(form);
      setImageUrl(img);
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setHasApiKey(false);
        setError("Em cần chọn lại Mã khóa (API Key) từ một dự án có trả phí để tiếp tục nhé!");
      }
    } finally {
      setIsImageLoading(false);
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

  const getEmoji = (type: string) => {
    switch(type) {
      case 'Gấu bông': return '🧸';
      case 'Bút máy': return '🖋️';
      case 'Đồng hồ': return '⏰';
      case 'Cặp sách': return '🎒';
      case 'Thước kẻ': return '📏';
      case 'Hộp bút': return '🎨';
      default: return '✨';
    }
  };

  if (!hasApiKey) {
    return (
      <div className="min-h-screen bg-[#f0f7ff] flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center max-w-2xl border-[12px] border-white">
          <div className="text-8xl mb-8">🔑</div>
          <h2 className="text-4xl font-black text-blue-900 mb-6">Chào mừng em đến với Bút Vàng!</h2>
          <p className="text-gray-600 text-xl mb-10 leading-relaxed">
            Để bắt đầu sáng tạo những đoạn văn hay và hình ảnh đẹp, em hãy nhấn nút bên dưới để thiết lập nhé.
            <br /><br />
            <span className="text-sm italic text-blue-400">
              Lưu ý: Em cần chọn một API key từ dự án Google Cloud có bật tính năng thanh toán.
            </span>
          </p>
          <button 
            onClick={handleOpenKey}
            className="px-12 py-6 bg-blue-600 text-white font-black rounded-3xl text-2xl hover:bg-blue-700 transition-all shadow-xl active:scale-95 w-full"
          >
            THIẾT LẬP NGAY
          </button>
        </div>
      </div>
    );
  }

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
              {/* Thanh cài đặt phía trên */}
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

              {/* Thanh tiến trình */}
              <div className="flex gap-3 mb-16">
                {steps.map((_, i) => (
                  <div key={i} className={`h-3 flex-1 rounded-full transition-all duration-1000 ${i <= step ? 'bg-blue-600 shadow-md scale-y-125' : 'bg-gray-100'}`} />
                ))}
              </div>

              {/* Nội dung chính */}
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
                            {getEmoji(t)}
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

              {/* Điều hướng */}
              <div className="mt-20 flex items-center justify-between pt-12 border-t-4 border-blue-50">
                {step > 0 ? (
                  <button onClick={handleBack} className="flex items-center gap-3 px-10 py-6 font-black text-gray-400 hover:text-blue-600 transition-all active:scale-95 text-2xl">
                    QUAY LẠI
                  </button>
                ) : <div />}

                {step < steps.length - 1 ? (
                  <button 
                    onClick={handleNext}
                    className="flex items-center gap-4 px-16 py-7 bg-blue-600 text-white font-black rounded-[2.5rem] shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.05] active:scale-95 transition-all text-3xl"
                  >
                    TIẾP THEO
                  </button>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="flex items-center gap-6 px-16 py-7 bg-gradient-to-br from-blue-600 to-indigo-800 text-white font-black rounded-[2.5rem] shadow-2xl shadow-blue-300 hover:opacity-95 hover:scale-[1.05] active:scale-95 transition-all text-3xl disabled:opacity-50"
                  >
                    {isLoading ? "ĐANG VIẾT..." : "HOÀN THÀNH"}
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

              {/* Tùy chỉnh hiển thị */}
              <div className="mb-8 p-6 bg-white border-4 border-blue-50 rounded-[2.5rem] flex flex-wrap gap-10 shadow-sm">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest px-2">Cỡ chữ</span>
                  <div className="flex bg-blue-50 p-1 rounded-2xl">
                    {[{label: 'Bé', val: 'text-xl'}, {label: 'Vừa', val: 'text-2xl'}, {label: 'Lớn', val: 'text-3xl'}, {label: 'To', val: 'text-4xl'}].map(s => (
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

                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest px-2">Kiểu chữ</span>
                  <div className="flex bg-blue-50 p-1 rounded-2xl">
                    {[{label: 'Chữ in', val: 'font-standard'}, {label: 'Viết tay', val: 'font-handwriting'}, {label: 'Nghệ thuật', val: 'font-artistic'}].map(f => (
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
              
              <div className="flex flex-col lg:flex-row gap-12">
                {/* Đoạn văn */}
                <div className="flex-[3] bg-blue-50/20 p-14 md:p-20 rounded-[4rem] border-8 border-white shadow-inner relative overflow-hidden transition-all duration-500 min-h-[400px]">
                  <p className={`relative ${displaySettings.fontSize} ${displaySettings.lineHeight} ${displaySettings.fontFamily} text-gray-800 font-bold text-justify indent-[100px]`}>
                    {result}
                  </p>
                </div>

                {/* Khu vực minh họa */}
                <div className="flex-1 flex flex-col gap-6 items-center">
                  <div 
                    onClick={() => imageUrl && !isImageLoading && setIsImageZoomed(true)}
                    className={`w-full aspect-square bg-white p-4 rounded-[3rem] shadow-2xl border-b-[12px] border-blue-100 relative group overflow-hidden transition-all duration-500 hover:rotate-1 ${imageUrl && !isImageLoading ? 'cursor-zoom-in active:scale-95' : ''}`}
                  >
                    {isImageLoading ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-blue-50 rounded-[2rem] gap-4">
                        <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full"></div>
                        <p className="font-black text-blue-400 animate-pulse">ĐANG VẼ...</p>
                      </div>
                    ) : imageUrl ? (
                      <>
                        <img src={imageUrl} alt={form.objectName} className="w-full h-full object-cover rounded-[2rem] shadow-inner transition-transform group-hover:scale-110 duration-700" />
                        <button 
                          onClick={regenerateImage}
                          className="absolute bottom-6 right-6 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-90 z-10"
                        >
                          🔄
                        </button>
                        <div className="absolute top-4 left-4 bg-blue-600/80 text-white px-4 py-1 rounded-full text-xs font-black backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity">
                          Nhấn để phóng to 🔍
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 rounded-[2rem] text-center p-6">
                        <span className="text-6xl mb-4">{getEmoji(form.objectType)}</span>
                        <p className="text-gray-400 font-bold mb-4 text-sm">Chưa có hình minh họa</p>
                        <button onClick={regenerateImage} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition-all text-xs">Tạo hình</button>
                      </div>
                    )}
                  </div>
                  <p className="text-sm font-black text-blue-300 uppercase tracking-widest text-center">Minh họa {form.objectName}</p>
                </div>
              </div>

              {/* Lớp phủ phóng to ảnh */}
              {isImageZoomed && imageUrl && (
                <div 
                  className="fixed inset-0 z-[100] bg-blue-900/60 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300 cursor-zoom-out"
                  onClick={() => setIsImageZoomed(false)}
                >
                  <div 
                    className="relative max-w-full max-h-full aspect-square bg-white p-4 md:p-8 rounded-[3rem] md:rounded-[5rem] shadow-[0_0_100px_rgba(0,0,0,0.3)] border-[12px] md:border-[20px] border-white overflow-hidden animate-in zoom-in-90 slide-in-from-bottom-10 duration-500"
                    onClick={(e) => e.stopPropagation()} // Nhấn vào khung trắng không đóng
                  >
                    <img 
                      src={imageUrl} 
                      alt={form.objectName} 
                      onClick={() => setIsImageZoomed(false)} // Nhấn vào ảnh để thu nhỏ
                      className="w-full h-full object-contain rounded-[1.5rem] md:rounded-[3rem] shadow-inner cursor-zoom-out transition-transform hover:scale-[1.02] duration-500"
                    />
                    <button 
                      className="absolute top-6 right-6 md:top-10 md:right-10 bg-red-500 text-white w-12 h-12 md:w-16 md:h-16 rounded-full shadow-2xl hover:bg-red-600 transition-all hover:scale-110 active:scale-90 flex items-center justify-center text-2xl md:text-3xl font-bold"
                      onClick={() => setIsImageZoomed(false)}
                    >
                      ✕
                    </button>
                    <div className="absolute bottom-8 md:bottom-12 left-0 right-0 text-center pointer-events-none">
                      <p className="inline-block bg-white/90 backdrop-blur text-blue-900 px-10 py-4 rounded-full font-black text-xl md:text-3xl shadow-2xl border-4 border-blue-100">
                        {form.objectName} ✨
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-16 flex flex-col sm:flex-row gap-8">
                <button 
                  onClick={() => {setResult(''); setImageUrl(''); setStep(0); shuffleObjects();}}
                  className="flex-1 py-8 bg-white border-[6px] border-blue-600 text-blue-600 font-black rounded-[3rem] hover:bg-blue-50 transition-all active:scale-95 shadow-xl text-3xl"
                >
                  TẢ MÓN KHÁC
                </button>
                <button 
                  onClick={() => {navigator.clipboard.writeText(result); alert("Đã sao chép! Em dán vào vở nhé.");}}
                  className="flex-1 py-8 bg-blue-600 text-white font-black rounded-[3rem] hover:bg-blue-700 transition-all shadow-2xl active:scale-95 text-3xl"
                >
                  SAO CHÉP BÀI
                </button>
              </div>
            </div>
          )}
        </div>

        <footer className="mt-20 text-center pb-10">
          <p className="text-blue-500 font-black text-xl uppercase tracking-[0.5em] mb-4">🎈 CHÚC EM HỌC TẬP THẬT TỐT 🎈</p>
          <p className="text-gray-400 text-sm font-bold italic">Bút Vàng - Đồng hành cùng học sinh Việt Nam</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
