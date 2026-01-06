import React, { useState, useEffect } from 'react';
import { Card, TextArea, Button, Input } from './ui/Shared';
import * as Crypto from '../services/cryptoService';
import { ArrowRightLeft, Lock, Unlock, RefreshCw, Wand2, Key, ShieldCheck, AlertTriangle, Scan, Search, Hash } from 'lucide-react';
import { Language } from '../types';

const TRANS = {
  en: {
    input: "Input",
    output: "Output",
    encode: "Encode",
    decode: "Decode",
    base64: "Base64",
    url: "URL",
    hashInput: "Input Text",
    hashOutput: "Hash Output",
    aesPayload: "Payload",
    secretKey: "Secret Key",
    result: "Result",
    encrypt: "Encrypt",
    decrypt: "Decrypt",
    pubKey: "Public Key (Hex)",
    privKey: "Private Key (Hex)",
    msgCipher: "Message / Ciphertext",
    genKeys: "Generate New Key Pair",
    generating: "Generating...",
    encPub: "Encrypt (with Public)",
    decPriv: "Decrypt (with Private)",
    randPass: "Random Password / Secret",
    length: "Length",
    gen: "Generate",
    uuid: "UUID v4",
    uniqueId: "Unique ID",
    genUuid: "Generate UUID",
    smTitle: "SM Series (National Standard)",
    smDesc: "SM2 (Asymmetric), SM3 (Hash), SM4 (Symmetric)",
    charset: "Charset",
    jwtToken: "JWT Token",
    header: "Header",
    payload: "Payload",
    signature: "Signature",
    noneAttack: "Attack: Alg=None",
    signToken: "Sign Token",
    jwtSecretPlaceholder: "Enter secret to sign (leave empty for None attack)",
    analyzeInput: "Paste Ciphertext / Hash",
    analyzeTitle: "Encryption Analyzer",
    analyzeBtn: "Analyze",
    noMatch: "No specific pattern detected (could be raw data or unknown custom encryption)",
    prob: "Probability",
    mode: "Mode",
    padding: "Padding",
    sm3Input: "Text to Hash",
    sm4KeyNote: "Key (Will hash to 128-bit if not hex)",
    sm2Mode: "Cipher Mode",
  },
  zh: {
    input: "输入内容",
    output: "输出结果",
    encode: "编码",
    decode: "解码",
    base64: "Base64",
    url: "URL",
    hashInput: "输入文本",
    hashOutput: "哈希值",
    aesPayload: "消息内容",
    secretKey: "密钥 (Secret Key)",
    result: "结果",
    encrypt: "加密",
    decrypt: "解密",
    pubKey: "公钥 (Hex)",
    privKey: "私钥 (Hex)",
    msgCipher: "消息 / 密文",
    genKeys: "生成新密钥对",
    generating: "生成中...",
    encPub: "公钥加密",
    decPriv: "私钥解密",
    randPass: "随机密码 / 密钥",
    length: "长度",
    gen: "生成",
    uuid: "UUID v4",
    uniqueId: "唯一标识符",
    genUuid: "生成 UUID",
    smTitle: "国密系列 (National Standard)",
    smDesc: "SM2 (非对称), SM3 (摘要), SM4 (对称)",
    charset: "字符集",
    jwtToken: "JWT 令牌 (Token)",
    header: "头部 (Header)",
    payload: "载荷 (Payload)",
    signature: "签名 (Signature)",
    noneAttack: "攻击: 算法设为 None",
    signToken: "签名令牌",
    jwtSecretPlaceholder: "输入密钥以签名 (None 攻击时留空)",
    analyzeInput: "粘贴密文 / 哈希值",
    analyzeTitle: "加密方式识别",
    analyzeBtn: "识别",
    noMatch: "未检测到特定特征 (可能是原始数据或未知的自定义加密)",
    prob: "可能性",
    mode: "模式",
    padding: "填充方式",
    sm3Input: "输入文本进行哈希",
    sm4KeyNote: "密钥 (非Hex将自动Hash处理)",
    sm2Mode: "加密模式",
  }
};

interface ToolProps {
  lang: Language;
}

// --- Encoding Tool ---
export const EncodingTool: React.FC<ToolProps> = ({ lang }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'BASE64' | 'URL'>('BASE64');
  const [direction, setDirection] = useState<'ENCODE' | 'DECODE'>('ENCODE');
  const [charset, setCharset] = useState<'UTF-8' | 'GBK'>('UTF-8');
  const t = TRANS[lang];

  useEffect(() => {
    let res = '';
    if (mode === 'BASE64') {
      res = direction === 'ENCODE' ? Crypto.toBase64(input) : Crypto.fromBase64(input);
    } else {
      if (direction === 'ENCODE') {
        res = Crypto.urlEncode(input);
      } else {
        res = Crypto.urlDecode(input, charset);
      }
    }
    setOutput(res);
  }, [input, mode, direction, charset]);

  return (
    <Card title={`${mode === 'BASE64' ? t.base64 : t.url} ${lang === 'en' ? 'Converter' : '转换器'}`} className="h-full">
      <div className="flex flex-wrap gap-4 mb-4 items-center">
        <div className="flex bg-cyber-slate/50 p-1 rounded">
          <button onClick={() => setMode('BASE64')} className={`px-3 py-1 text-xs font-mono uppercase ${mode === 'BASE64' ? 'bg-cyber-primary text-black' : 'text-gray-400'}`}>{t.base64}</button>
          <button onClick={() => setMode('URL')} className={`px-3 py-1 text-xs font-mono uppercase ${mode === 'URL' ? 'bg-cyber-primary text-black' : 'text-gray-400'}`}>{t.url}</button>
        </div>
        <div className="flex bg-cyber-slate/50 p-1 rounded">
          <button onClick={() => setDirection('ENCODE')} className={`px-3 py-1 text-xs font-mono uppercase ${direction === 'ENCODE' ? 'bg-cyber-primary text-black' : 'text-gray-400'}`}>{t.encode}</button>
          <button onClick={() => setDirection('DECODE')} className={`px-3 py-1 text-xs font-mono uppercase ${direction === 'DECODE' ? 'bg-cyber-primary text-black' : 'text-gray-400'}`}>{t.decode}</button>
        </div>
        
        {mode === 'URL' && direction === 'DECODE' && (
             <div className="flex items-center space-x-2 bg-cyber-slate/50 p-1 rounded border border-cyber-primary/20 animate-in fade-in duration-300">
                <span className="text-[10px] uppercase text-gray-500 px-2 font-display">{t.charset}:</span>
                <button onClick={() => setCharset('UTF-8')} className={`px-2 py-0.5 text-[10px] font-mono uppercase transition-colors ${charset === 'UTF-8' ? 'text-cyber-primary' : 'text-gray-400 hover:text-white'}`}>UTF-8</button>
                <div className="w-px h-3 bg-gray-700"></div>
                <button onClick={() => setCharset('GBK')} className={`px-2 py-0.5 text-[10px] font-mono uppercase transition-colors ${charset === 'GBK' ? 'text-cyber-primary' : 'text-gray-400 hover:text-white'}`}>GBK</button>
            </div>
        )}
      </div>
      <TextArea lang={lang} label={t.input} placeholder={lang === 'en' ? "Type here..." : "在此输入..."} value={input} onChange={(e) => setInput(e.target.value)} />
      <div className="flex justify-center my-2 text-cyber-primary/50">
        <ArrowRightLeft size={20} />
      </div>
      <TextArea lang={lang} label={t.output} readOnly value={output} copyable />
    </Card>
  );
};

// --- Hashing Tool ---
export const HashingTool: React.FC<ToolProps> = ({ lang }) => {
  const [input, setInput] = useState('');
  const [algo, setAlgo] = useState<'MD5' | 'SHA1' | 'SHA256' | 'SHA512'>('SHA256');
  const t = TRANS[lang];

  return (
    <Card title={lang === 'en' ? "Hash Generator" : "哈希生成器"} className="h-full">
      <div className="flex flex-wrap gap-2 mb-4">
        {['MD5', 'SHA1', 'SHA256', 'SHA512'].map((t) => (
          <button 
            key={t}
            onClick={() => setAlgo(t as any)} 
            className={`px-3 py-1 border text-xs font-mono ${algo === t ? 'border-cyber-primary text-cyber-primary bg-cyber-primary/10' : 'border-gray-700 text-gray-500'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <TextArea lang={lang} label={t.hashInput} placeholder={lang === 'en' ? "Text to hash..." : "输入文本以生成哈希..."} value={input} onChange={(e) => setInput(e.target.value)} />
      <div className="mt-4">
        <TextArea lang={lang} label={`${algo} ${t.hashOutput}`} readOnly value={Crypto.generateHash(input, algo)} copyable className="text-cyber-accent" />
      </div>
    </Card>
  );
};

// --- AES Tool ---
export const AESTool: React.FC<ToolProps> = ({ lang }) => {
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [mode, setMode] = useState('CBC');
  const [padding, setPadding] = useState('Pkcs7');
  const [output, setOutput] = useState('');
  const t = TRANS[lang];

  const handleEncrypt = () => setOutput(Crypto.aesEncrypt(text, key, mode, padding));
  const handleDecrypt = () => setOutput(Crypto.aesDecrypt(text, key, mode, padding));

  const modes = ['CBC', 'ECB', 'CFB', 'OFB', 'CTR'];
  const paddings = ['Pkcs7', 'ZeroPadding', 'NoPadding', 'Iso10126', 'Iso97971'];

  return (
    <Card title={`AES ${lang === 'en' ? 'Encryption' : '加密'}`} className="h-full">
      <div className="space-y-4">
        <div className="flex gap-4">
            <div className="w-1/2 space-y-1">
                 <label className="text-xs uppercase tracking-widest text-gray-500 font-display">{t.mode}</label>
                 <select 
                    value={mode} 
                    onChange={(e) => setMode(e.target.value)}
                    className="w-full bg-cyber-black/50 border border-cyber-slate text-gray-200 px-3 py-2 font-mono text-xs focus:border-cyber-primary outline-none"
                 >
                    {modes.map(m => <option key={m} value={m}>{m}</option>)}
                 </select>
            </div>
            <div className="w-1/2 space-y-1">
                 <label className="text-xs uppercase tracking-widest text-gray-500 font-display">{t.padding}</label>
                 <select 
                    value={padding} 
                    onChange={(e) => setPadding(e.target.value)}
                    className="w-full bg-cyber-black/50 border border-cyber-slate text-gray-200 px-3 py-2 font-mono text-xs focus:border-cyber-primary outline-none"
                 >
                    {paddings.map(p => <option key={p} value={p}>{p}</option>)}
                 </select>
            </div>
        </div>

        <TextArea lang={lang} label={t.aesPayload} placeholder={lang === 'en' ? "Message to encrypt/decrypt..." : "需要加密或解密的内容..."} value={text} onChange={(e) => setText(e.target.value)} />
        <Input label={t.secretKey} type="password" placeholder={lang === 'en' ? "Enter secret key (passphrase)..." : "输入密钥 (密码短语)..."} value={key} onChange={(e) => setKey(e.target.value)} />
        
        <div className="flex space-x-4">
          <Button onClick={handleEncrypt} className="flex-1" icon={<Lock size={16} />}>{t.encrypt}</Button>
          <Button onClick={handleDecrypt} variant="outline" className="flex-1" icon={<Unlock size={16} />}>{t.decrypt}</Button>
        </div>
        <TextArea lang={lang} label={t.result} readOnly value={output} copyable className="text-cyber-accent" />
      </div>
    </Card>
  );
};

// --- RSA Tool ---
export const RSATool: React.FC<ToolProps> = ({ lang }) => {
    const [pubKey, setPubKey] = useState('');
    const [privKey, setPrivKey] = useState('');
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [loading, setLoading] = useState(false);
    const t = TRANS[lang];

    const generateKeys = async () => {
        setLoading(true);
        try {
            const keys = await Crypto.generateRSAKeyPair();
            setPubKey(keys.publicKey);
            setPrivKey(keys.privateKey);
        } finally {
            setLoading(false);
        }
    };

    const encrypt = async () => {
        if(!pubKey) return setOutput("Error: Public Key missing");
        const res = await Crypto.rsaEncrypt(input, pubKey);
        setOutput(res);
    };

    const decrypt = async () => {
        if(!privKey) return setOutput("Error: Private Key missing");
        const res = await Crypto.rsaDecrypt(input, privKey);
        setOutput(res);
    };

    return (
        <Card title={`RSA ${lang === 'en' ? 'Asymmetric Crypto' : '非对称加密'}`} className="h-full">
            <div className="space-y-4">
                <Button onClick={generateKeys} variant="outline" icon={<RefreshCw size={16} className={loading ? 'animate-spin' : ''} />}>
                    {loading ? t.generating : t.genKeys}
                </Button>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <TextArea lang={lang} label={t.pubKey} value={pubKey} onChange={(e) => setPubKey(e.target.value)} className="text-xs h-32" />
                    <TextArea lang={lang} label={t.privKey} value={privKey} onChange={(e) => setPrivKey(e.target.value)} className="text-xs h-32 text-cyber-danger" />
                </div>

                <div className="border-t border-cyber-slate my-4"></div>

                <TextArea lang={lang} label={t.msgCipher} value={input} onChange={(e) => setInput(e.target.value)} />
                <div className="flex space-x-4">
                    <Button onClick={encrypt} className="flex-1" icon={<Lock size={16} />}>{t.encPub}</Button>
                    <Button onClick={decrypt} variant="outline" className="flex-1" icon={<Unlock size={16} />}>{t.decPriv}</Button>
                </div>
                <TextArea lang={lang} label={t.result} readOnly value={output} copyable className="text-cyber-accent" />
            </div>
        </Card>
    );
}

// --- Generator Tool ---
export const GeneratorTool: React.FC<ToolProps> = ({ lang }) => {
  const [passLength, setPassLength] = useState(16);
  const [useSpecial, setUseSpecial] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [generated, setGenerated] = useState('');
  const t = TRANS[lang];

  const generatePass = () => setGenerated(Crypto.generatePassword(passLength, useSpecial, useNumbers));
  const generateUUID = () => setGenerated(Crypto.generateUUID());

  return (
    <Card title={lang === 'en' ? "Key & Token Generator" : "密钥与令牌生成器"} className="h-full">
      <div className="space-y-6">
        {/* Password Section */}
        <div className="space-y-3">
          <label className="text-sm font-display uppercase text-cyber-primary">{t.randPass}</label>
          <div className="flex items-center space-x-4 bg-cyber-black/30 p-3 border border-cyber-slate">
             <div className="flex flex-col">
                <label className="text-xs text-gray-500">{t.length}</label>
                <input type="number" min="8" max="64" value={passLength} onChange={(e) => setPassLength(Number(e.target.value))} className="bg-transparent text-white border-b border-gray-600 w-16 text-center font-mono" />
             </div>
             <label className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer">
                <input type="checkbox" checked={useNumbers} onChange={(e) => setUseNumbers(e.target.checked)} className="accent-cyber-primary" />
                <span>0-9</span>
             </label>
             <label className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer">
                <input type="checkbox" checked={useSpecial} onChange={(e) => setUseSpecial(e.target.checked)} className="accent-cyber-primary" />
                <span>!@#</span>
             </label>
             <Button onClick={generatePass} className="ml-auto" icon={<Wand2 size={16} />}>{t.gen}</Button>
          </div>
        </div>

        {/* UUID Section */}
        <div className="space-y-3">
          <label className="text-sm font-display uppercase text-cyber-primary">{t.uuid}</label>
          <div className="flex items-center bg-cyber-black/30 p-3 border border-cyber-slate">
              <span className="text-xs text-gray-500 mr-4">{t.uniqueId}</span>
              <Button onClick={generateUUID} variant="outline" className="w-full" icon={<Key size={16} />}>{t.genUuid}</Button>
          </div>
        </div>

        <TextArea lang={lang} label={t.output} value={generated} readOnly copyable className="text-cyber-accent text-lg text-center" />
      </div>
    </Card>
  );
};

// --- JWT Tool ---
export const JWTTool: React.FC<ToolProps> = ({ lang }) => {
  const [token, setToken] = useState('');
  const [header, setHeader] = useState('{}');
  const [payload, setPayload] = useState('{}');
  const [signature, setSignature] = useState('');
  const [secret, setSecret] = useState('');
  const t = TRANS[lang];

  // Parse token when it changes
  useEffect(() => {
    if (!token) {
        setHeader('{}');
        setPayload('{}');
        setSignature('');
        return;
    }

    const parts = token.split('.');
    if (parts.length >= 1) {
        try {
            const h = Crypto.base64UrlDecode(parts[0]);
            setHeader(JSON.stringify(JSON.parse(h), null, 2));
        } catch { }
    }
    if (parts.length >= 2) {
        try {
            const p = Crypto.base64UrlDecode(parts[1]);
            setPayload(JSON.stringify(JSON.parse(p), null, 2));
        } catch { }
    }
    if (parts.length >= 3) {
        setSignature(parts[2]);
    } else {
        setSignature('');
    }
  }, [token]);

  const handleNoneAttack = () => {
    try {
        const hObj = JSON.parse(header);
        hObj.alg = "none";
        const newHeader = JSON.stringify(hObj);
        
        // Generate without signature
        const newToken = Crypto.jwtSign(newHeader, payload, '', 'none');
        setToken(newToken);
    } catch (e) {
        alert("Invalid JSON in Header/Payload");
    }
  };

  const handleSign = () => {
      try {
          // Validate JSON
          JSON.parse(header);
          JSON.parse(payload);
          const newToken = Crypto.jwtSign(header, payload, secret, 'HS256');
          setToken(newToken);
      } catch (e) {
          alert("Invalid JSON");
      }
  }

  return (
    <Card title="JWT Debugger & Attack" className="h-full">
        <div className="space-y-4">
            {/* Token Input */}
            <TextArea 
                lang={lang} 
                label={t.jwtToken} 
                value={token} 
                onChange={(e) => setToken(e.target.value)} 
                className="font-mono text-xs break-all h-24 border-l-4 border-l-cyber-primary"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextArea 
                    lang={lang} 
                    label={t.header} 
                    value={header} 
                    onChange={(e) => setHeader(e.target.value)} 
                    className="text-xs h-40 text-red-400 border-red-900/50" 
                />
                <TextArea 
                    lang={lang} 
                    label={t.payload} 
                    value={payload} 
                    onChange={(e) => setPayload(e.target.value)} 
                    className="text-xs h-40 text-purple-400 border-purple-900/50" 
                />
            </div>

            {signature && (
                 <div className="flex flex-col space-y-1 w-full opacity-60">
                    <label className="text-xs uppercase tracking-widest text-blue-400 font-display">{t.signature}</label>
                    <div className="bg-cyber-black/50 border border-blue-900/50 text-blue-400 p-3 font-mono text-xs break-all">
                        {signature}
                    </div>
                </div>
            )}

            <div className="border-t border-cyber-slate my-2"></div>
            
            <div className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 w-full">
                     <Input 
                        label={t.secretKey} 
                        value={secret} 
                        onChange={(e) => setSecret(e.target.value)} 
                        placeholder={t.jwtSecretPlaceholder}
                     />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Button onClick={handleSign} icon={<RefreshCw size={16}/>}>
                        {t.signToken}
                    </Button>
                    <Button onClick={handleNoneAttack} variant="outline" icon={<AlertTriangle size={16} />} className="text-cyber-danger border-cyber-danger hover:bg-cyber-danger/10">
                        {t.noneAttack}
                    </Button>
                </div>
            </div>
        </div>
    </Card>
  );
};

// --- SM Series Tool ---
export const SMTool: React.FC<ToolProps> = ({ lang }) => {
    const t = TRANS[lang];
    const [tab, setTab] = useState<'SM2' | 'SM3' | 'SM4'>('SM3');

    // SM3 State
    const [sm3Input, setSm3Input] = useState('');

    // SM4 State
    const [sm4Input, setSm4Input] = useState('');
    const [sm4Key, setSm4Key] = useState('');
    const [sm4Mode, setSm4Mode] = useState<'cbc' | 'ecb'>('cbc');
    const [sm4Output, setSm4Output] = useState('');

    // SM2 State
    const [sm2Pub, setSm2Pub] = useState('');
    const [sm2Priv, setSm2Priv] = useState('');
    const [sm2Input, setSm2Input] = useState('');
    const [sm2Output, setSm2Output] = useState('');
    const [sm2Mode, setSm2Mode] = useState<'C1C3C2' | 'C1C2C3'>('C1C3C2');

    const handleSm4 = (dir: 'ENC' | 'DEC') => {
        if(dir === 'ENC') setSm4Output(Crypto.sm4Encrypt(sm4Input, sm4Key, sm4Mode));
        else setSm4Output(Crypto.sm4Decrypt(sm4Input, sm4Key, sm4Mode));
    };

    const handleSm2Gen = () => {
        const kp = Crypto.sm2GenerateKeyPair();
        setSm2Pub(kp.publicKey);
        setSm2Priv(kp.privateKey);
    };

    const handleSm2 = (dir: 'ENC' | 'DEC') => {
        const modeBit = sm2Mode === 'C1C3C2' ? 1 : 0;
        if(dir === 'ENC') setSm2Output(Crypto.sm2Encrypt(sm2Input, sm2Pub, modeBit));
        else setSm2Output(Crypto.sm2Decrypt(sm2Input, sm2Priv, modeBit));
    };

    return (
        <Card title={t.smTitle} className="h-full">
            {/* Tabs */}
            <div className="flex space-x-2 mb-6 border-b border-cyber-slate">
                {(['SM2', 'SM3', 'SM4'] as const).map(m => (
                    <button 
                        key={m}
                        onClick={() => setTab(m)}
                        className={`px-4 py-2 text-sm font-mono border-b-2 transition-colors ${tab === m ? 'border-cyber-primary text-cyber-primary' : 'border-transparent text-gray-500 hover:text-white'}`}
                    >
                        {m}
                    </button>
                ))}
            </div>

            {tab === 'SM3' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                     <p className="text-xs text-gray-400">{t.smDesc.split(',')[1]}</p>
                     <TextArea lang={lang} label={t.sm3Input} value={sm3Input} onChange={(e) => setSm3Input(e.target.value)} />
                     <TextArea lang={lang} label={t.hashOutput} value={Crypto.sm3Hash(sm3Input)} readOnly copyable className="text-cyber-accent" />
                </div>
            )}

            {tab === 'SM4' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                     <p className="text-xs text-gray-400">{t.smDesc.split(',')[2]}</p>
                     <TextArea lang={lang} label={t.aesPayload} value={sm4Input} onChange={(e) => setSm4Input(e.target.value)} />
                     
                     <div className="flex gap-4">
                         <div className="flex-1">
                             <Input label={t.sm4KeyNote} value={sm4Key} onChange={(e) => setSm4Key(e.target.value)} />
                         </div>
                         <div className="w-24 space-y-1">
                            <label className="text-xs uppercase tracking-widest text-gray-500 font-display">{t.mode}</label>
                            <select value={sm4Mode} onChange={(e) => setSm4Mode(e.target.value as any)} className="w-full bg-cyber-black/50 border border-cyber-slate text-gray-200 px-2 py-2 font-mono text-xs focus:border-cyber-primary">
                                <option value="cbc">CBC</option>
                                <option value="ecb">ECB</option>
                            </select>
                         </div>
                     </div>

                     <div className="flex space-x-4">
                        <Button onClick={() => handleSm4('ENC')} className="flex-1" icon={<Lock size={16} />}>{t.encrypt}</Button>
                        <Button onClick={() => handleSm4('DEC')} variant="outline" className="flex-1" icon={<Unlock size={16} />}>{t.decrypt}</Button>
                     </div>
                     <TextArea lang={lang} label={t.result} value={sm4Output} readOnly copyable className="text-cyber-accent" />
                </div>
            )}

            {tab === 'SM2' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                    <p className="text-xs text-gray-400">{t.smDesc.split(',')[0]}</p>
                    <Button onClick={handleSm2Gen} variant="outline" icon={<RefreshCw size={16} />}>{t.genKeys}</Button>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <TextArea lang={lang} label={t.pubKey} value={sm2Pub} onChange={(e) => setSm2Pub(e.target.value)} className="text-xs h-24" />
                        <TextArea lang={lang} label={t.privKey} value={sm2Priv} onChange={(e) => setSm2Priv(e.target.value)} className="text-xs h-24 text-cyber-danger" />
                    </div>

                    <div className="border-t border-cyber-slate my-2"></div>
                    
                    <div className="space-y-1">
                        <label className="text-xs uppercase tracking-widest text-gray-500 font-display">{t.sm2Mode}</label>
                        <div className="flex gap-4">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" checked={sm2Mode === 'C1C3C2'} onChange={() => setSm2Mode('C1C3C2')} className="accent-cyber-primary" />
                                <span className="text-xs font-mono">C1C3C2 (Standard)</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input type="radio" checked={sm2Mode === 'C1C2C3'} onChange={() => setSm2Mode('C1C2C3')} className="accent-cyber-primary" />
                                <span className="text-xs font-mono">C1C2C3 (Legacy)</span>
                            </label>
                        </div>
                    </div>

                    <TextArea lang={lang} label={t.msgCipher} value={sm2Input} onChange={(e) => setSm2Input(e.target.value)} />
                    
                    <div className="flex space-x-4">
                        <Button onClick={() => handleSm2('ENC')} className="flex-1" icon={<Lock size={16} />}>{t.encPub}</Button>
                        <Button onClick={() => handleSm2('DEC')} variant="outline" className="flex-1" icon={<Unlock size={16} />}>{t.decPriv}</Button>
                    </div>
                    
                    <TextArea lang={lang} label={t.result} value={sm2Output} readOnly copyable className="text-cyber-accent" />
                </div>
            )}
        </Card>
    );
}

// --- Analyzer Tool ---
export const AnalyzerTool: React.FC<ToolProps> = ({ lang }) => {
    const [input, setInput] = useState('');
    const [results, setResults] = useState<Crypto.AnalysisResult[]>([]);
    const t = TRANS[lang];

    useEffect(() => {
        if (!input.trim()) {
            setResults([]);
            return;
        }
        const res = Crypto.analyzeCrypto(input);
        setResults(res);
    }, [input]);

    return (
        <Card title={t.analyzeTitle} className="h-full">
            <div className="space-y-6">
                 <TextArea 
                    lang={lang} 
                    label={t.analyzeInput} 
                    placeholder={lang === 'en' ? "e.g. 5d41402abc4b2a76b9719d911017c592" : "例如: 5d41402abc4b2a76b9719d911017c592"}
                    value={input} 
                    onChange={(e) => setInput(e.target.value)} 
                    className="h-24"
                />

                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-cyber-primary/80 font-display flex items-center">
                         <Scan size={14} className="mr-2" />
                         {t.result}
                    </label>
                    
                    <div className="min-h-[200px] bg-cyber-black/30 border border-cyber-slate p-4 rounded-sm relative overflow-hidden">
                        {/* Scan Line Animation */}
                        {input && (
                            <div className="absolute top-0 left-0 w-full h-1 bg-cyber-primary/50 shadow-[0_0_10px_rgba(0,255,65,0.8)] animate-[scan_2s_linear_infinite] pointer-events-none opacity-20"></div>
                        )}

                        {results.length > 0 ? (
                             <div className="space-y-4">
                                {results.map((res, idx) => (
                                    <div key={idx} className="group relative">
                                        <div className="flex justify-between items-end mb-1">
                                            <span className="font-bold text-white font-mono">{res.algo}</span>
                                            <span className="text-xs text-cyber-primary font-mono">{res.probability}%</span>
                                        </div>
                                        <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-cyber-primary shadow-[0_0_8px_rgba(0,255,65,0.6)] transition-all duration-500 ease-out"
                                                style={{ width: `${res.probability}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-[10px] text-gray-500 mt-1 font-mono group-hover:text-gray-300 transition-colors">{res.desc}</p>
                                    </div>
                                ))}
                             </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-gray-600 space-y-2">
                                {input ? (
                                    <>
                                        <Search size={24} />
                                        <p className="text-xs">{t.noMatch}</p>
                                    </>
                                ) : (
                                    <p className="text-xs italic opacity-50">Waiting for input...</p>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes scan {
                    0% { top: 0%; opacity: 0; }
                    10% { opacity: 0.5; }
                    90% { opacity: 0.5; }
                    100% { top: 100%; opacity: 0; }
                }
            `}</style>
        </Card>
    );
};