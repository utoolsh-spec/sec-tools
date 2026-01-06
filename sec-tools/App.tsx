import React, { useState } from 'react';
import Background from './components/Background';
import { ToolCategory, ToolType, ToolDef, Language } from './types';
import { EncodingTool, HashingTool, AESTool, RSATool, GeneratorTool, SMTool, JWTTool, AnalyzerTool } from './components/Tools';
import { Terminal, Shield, Key, FileCode, Lock, Globe, Menu, X, Hash, Ticket, Scan } from 'lucide-react';

const SHELL_TRANS = {
  en: {
    systemOnline: "System Online",
    executing: "Executing module",
    categories: {
      [ToolCategory.ENCODING]: "Encoding & Hashing",
      [ToolCategory.ENCRYPTION]: "Encryption",
      [ToolCategory.GENERATORS]: "Generators",
    },
    tools: {
      [ToolType.BASE64]: { name: 'Encoder / Decoder', desc: 'Base64 & URL transformations' },
      [ToolType.HASH]: { name: 'Hash Generator', desc: 'MD5, SHA-1, SHA-256, SHA-512' },
      [ToolType.AES]: { name: 'AES Encryption', desc: 'Symmetric key (CBC/ECB/GCM...)' },
      [ToolType.RSA]: { name: 'RSA Encryption', desc: 'Asymmetric key pairs & crypto' },
      [ToolType.SM]: { name: 'SM Series', desc: 'SM2/SM3/SM4 Standards' },
      [ToolType.PASSWORD]: { name: 'Key Generator', desc: 'Secure Passwords & UUIDs' },
      [ToolType.URL]: { name: 'Encoder / Decoder', desc: 'Base64 & URL transformations' },
      [ToolType.UUID]: { name: 'Key Generator', desc: 'Secure Passwords & UUIDs' },
      [ToolType.JWT]: { name: 'JWT Debugger', desc: 'Decode, Sign & None Attack' },
      [ToolType.ANALYZER]: { name: 'Analyzer', desc: 'Identify Hash & Cipher types' },
    }
  },
  zh: {
    systemOnline: "系统在线",
    executing: "正在执行模块",
    categories: {
      [ToolCategory.ENCODING]: "编码与哈希",
      [ToolCategory.ENCRYPTION]: "加密解密",
      [ToolCategory.GENERATORS]: "生成器",
    },
    tools: {
      [ToolType.BASE64]: { name: '编码转换', desc: 'Base64 与 URL 转换' },
      [ToolType.HASH]: { name: '哈希生成', desc: 'MD5, SHA 等摘要算法' },
      [ToolType.AES]: { name: 'AES 加密', desc: '对称加密 (支持多模式/填充)' },
      [ToolType.RSA]: { name: 'RSA 加密', desc: '非对称密钥对与加密' },
      [ToolType.SM]: { name: '国密系列', desc: 'SM2/SM3/SM4 国家标准' },
      [ToolType.PASSWORD]: { name: '密钥生成', desc: '安全密码与 UUID' },
      [ToolType.URL]: { name: '编码转换', desc: 'Base64 与 URL 转换' },
      [ToolType.UUID]: { name: '密钥生成', desc: '安全密码与 UUID' },
      [ToolType.JWT]: { name: 'JWT 调试器', desc: '解码、签名与 None 攻击' },
      [ToolType.ANALYZER]: { name: '加密识别', desc: '自动识别哈希与密文类型' },
    }
  }
};

const TOOLS_CONFIG: Omit<ToolDef, 'name' | 'description'>[] = [
  { id: ToolType.BASE64, category: ToolCategory.ENCODING, icon: Globe },
  { id: ToolType.HASH, category: ToolCategory.ENCODING, icon: Hash },
  { id: ToolType.JWT, category: ToolCategory.ENCODING, icon: Ticket },
  { id: ToolType.ANALYZER, category: ToolCategory.ENCRYPTION, icon: Scan },
  { id: ToolType.AES, category: ToolCategory.ENCRYPTION, icon: Lock },
  { id: ToolType.RSA, category: ToolCategory.ENCRYPTION, icon: FileCode },
  { id: ToolType.SM, category: ToolCategory.ENCRYPTION, icon: Shield },
  { id: ToolType.PASSWORD, category: ToolCategory.GENERATORS, icon: Key },
];

const App: React.FC = () => {
  const [activeToolId, setActiveToolId] = useState<ToolType>(ToolType.BASE64);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<Language>('en');

  const t = SHELL_TRANS[lang];

  const toggleLang = () => setLang(prev => prev === 'en' ? 'zh' : 'en');

  const renderTool = () => {
    switch (activeToolId) {
      case ToolType.BASE64: return <EncodingTool lang={lang} />;
      case ToolType.URL: return <EncodingTool lang={lang} />;
      case ToolType.HASH: return <HashingTool lang={lang} />;
      case ToolType.JWT: return <JWTTool lang={lang} />;
      case ToolType.ANALYZER: return <AnalyzerTool lang={lang} />;
      case ToolType.AES: return <AESTool lang={lang} />;
      case ToolType.RSA: return <RSATool lang={lang} />;
      case ToolType.SM: return <SMTool lang={lang} />;
      case ToolType.PASSWORD: return <GeneratorTool lang={lang} />;
      case ToolType.UUID: return <GeneratorTool lang={lang} />;
      default: return <EncodingTool lang={lang} />;
    }
  };

  const getToolInfo = (id: ToolType) => t.tools[id];

  return (
    <div className="min-h-screen text-gray-300 font-sans selection:bg-cyber-primary selection:text-black">
      <Background />
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-cyber-black/90 border-b border-cyber-slate backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center space-x-2">
            <Terminal className="text-cyber-primary" />
            <span className="font-display font-bold tracking-widest text-white">SEC_TOOLKIT</span>
        </div>
        <div className="flex items-center space-x-4">
            <button onClick={toggleLang} className="text-xs font-mono text-cyber-primary border border-cyber-primary/50 px-2 py-1 rounded">
                {lang === 'en' ? 'EN' : '中'}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-cyber-primary">
                {mobileMenuOpen ? <X /> : <Menu />}
            </button>
        </div>
      </div>

      <div className="flex h-screen overflow-hidden">
        
        {/* Sidebar */}
        <aside className={`
            fixed inset-y-0 left-0 z-40 w-72 bg-cyber-black/95 backdrop-blur-xl border-r border-cyber-slate transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:bg-cyber-black/40
            ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="p-6 hidden md:flex items-center space-x-3 mb-6">
            <div className="p-2 bg-cyber-primary/10 rounded border border-cyber-primary/50">
                <Terminal className="text-cyber-primary w-6 h-6" />
            </div>
            <div>
                <h1 className="font-display font-bold text-xl text-white tracking-widest">SEC_TOOLKIT</h1>
                <p className="text-[10px] text-cyber-primary uppercase tracking-widest animate-pulse">{t.systemOnline}</p>
            </div>
          </div>

          <div className="px-4 py-2 space-y-8 overflow-y-auto h-[calc(100vh-100px)]">
            {Object.values(ToolCategory).map((cat) => (
                <div key={cat}>
                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 px-2 font-display">{t.categories[cat]}</h3>
                    <div className="space-y-1">
                        {TOOLS_CONFIG.filter(t => t.category === cat).map(tool => {
                            const info = getToolInfo(tool.id);
                            return (
                                <button
                                    key={tool.id}
                                    onClick={() => { setActiveToolId(tool.id); setMobileMenuOpen(false); }}
                                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded border transition-all duration-200 group text-sm
                                        ${activeToolId === tool.id 
                                            ? 'bg-cyber-primary/10 border-cyber-primary text-white shadow-[0_0_15px_rgba(0,255,65,0.2)]' 
                                            : 'border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                                        }
                                    `}
                                >
                                    <tool.icon size={18} className={activeToolId === tool.id ? 'text-cyber-primary' : 'group-hover:text-cyber-primary transition-colors'} />
                                    <div className="text-left">
                                        <div className="font-bold">{info.name}</div>
                                        <div className="text-[10px] opacity-70 truncate max-w-[140px]">{info.desc}</div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto relative p-4 md:p-8 pt-8 md:pt-12">
            
            {/* Desktop Lang Switcher */}
            <div className="hidden md:block absolute top-6 right-8 z-50">
                <button 
                    onClick={toggleLang} 
                    className="flex items-center space-x-2 text-cyber-primary hover:text-white transition-colors bg-cyber-black/50 border border-cyber-primary/30 px-3 py-1.5 rounded-sm hover:bg-cyber-primary/10"
                >
                    <Globe size={14} />
                    <span className="text-xs font-mono font-bold">{lang === 'en' ? 'EN / 中文' : '中文 / EN'}</span>
                </button>
            </div>

            <div className="max-w-4xl mx-auto space-y-6 pb-20">
                {/* Header */}
                <header className="mb-8 border-b border-cyber-slate/50 pb-4">
                    <h2 className="text-3xl font-display font-bold text-white uppercase tracking-wider flex items-center">
                        <span className="text-cyber-primary mr-3">{'{'}</span>
                        {getToolInfo(activeToolId)?.name}
                        <span className="text-cyber-primary ml-3">{'}'}</span>
                    </h2>
                    <p className="text-gray-400 mt-2 font-mono text-sm">
                        {'>'} {t.executing}: <span className="text-cyber-accent">{activeToolId}</span>...
                    </p>
                </header>

                {/* Tool Canvas */}
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {renderTool()}
                </div>
            </div>
            
            {/* Footer */}
            <footer className="absolute bottom-4 right-8 text-[10px] text-gray-600 font-mono">
                SEC_TOOLKIT_V1.0 // ENCRYPTED_CONNECTION // <span className="text-cyber-primary">SECURE</span>
            </footer>
        </main>
      </div>
    </div>
  );
};

export default App;