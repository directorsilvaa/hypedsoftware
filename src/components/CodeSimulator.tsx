import { useState, useEffect, useCallback } from 'react';
import './CodeSimulator.css';

interface CodeSnippet {
  type: string;
  text: string;
}

interface LanguageCode {
  language: string;
  filename: string;
  icon: string;
  snippets: CodeSnippet[];
}

const CodeSimulator = () => {
  const [displayedCode, setDisplayedCode] = useState('');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [currentLangIndex, setCurrentLangIndex] = useState(0);

  const languages: LanguageCode[] = [
    {
      language: 'TypeScript',
      filename: 'api.service.ts',
      icon: '⚡',
      snippets: [
        { type: 'keyword', text: 'interface ' },
        { type: 'type', text: 'ApiResponse' },
        { type: 'bracket', text: '<' },
        { type: 'type', text: 'T' },
        { type: 'bracket', text: '> {' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '  data' },
        { type: 'operator', text: ': ' },
        { type: 'type', text: 'T' },
        { type: 'operator', text: ';' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '  status' },
        { type: 'operator', text: ': ' },
        { type: 'type', text: 'number' },
        { type: 'operator', text: ';' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: '}' },
        { type: 'newline', text: '\n\n' },
        { type: 'keyword', text: 'async function ' },
        { type: 'function', text: 'fetchData' },
        { type: 'bracket', text: '<' },
        { type: 'type', text: 'T' },
        { type: 'bracket', text: '>(' },
        { type: 'variable', text: 'url' },
        { type: 'operator', text: ': ' },
        { type: 'type', text: 'string' },
        { type: 'bracket', text: ')' },
        { type: 'operator', text: ': ' },
        { type: 'type', text: 'Promise' },
        { type: 'bracket', text: '<' },
        { type: 'type', text: 'ApiResponse' },
        { type: 'bracket', text: '<' },
        { type: 'type', text: 'T' },
        { type: 'bracket', text: '>> {' },
        { type: 'newline', text: '\n' },
        { type: 'keyword', text: '  const ' },
        { type: 'variable', text: 'res' },
        { type: 'operator', text: ' = ' },
        { type: 'keyword', text: 'await ' },
        { type: 'function', text: 'fetch' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'url' },
        { type: 'bracket', text: ');' },
        { type: 'newline', text: '\n' },
        { type: 'keyword', text: '  return ' },
        { type: 'variable', text: 'res' },
        { type: 'operator', text: '.' },
        { type: 'function', text: 'json' },
        { type: 'bracket', text: '();' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: '}' },
      ],
    },
    {
      language: 'Python',
      filename: 'ml_model.py',
      icon: '🐍',
      snippets: [
        { type: 'keyword', text: 'import ' },
        { type: 'module', text: 'tensorflow ' },
        { type: 'keyword', text: 'as ' },
        { type: 'variable', text: 'tf' },
        { type: 'newline', text: '\n' },
        { type: 'keyword', text: 'from ' },
        { type: 'module', text: 'sklearn.model_selection ' },
        { type: 'keyword', text: 'import ' },
        { type: 'function', text: 'train_test_split' },
        { type: 'newline', text: '\n\n' },
        { type: 'keyword', text: 'class ' },
        { type: 'class', text: 'NeuralNetwork' },
        { type: 'bracket', text: ':' },
        { type: 'newline', text: '\n' },
        { type: 'keyword', text: '    def ' },
        { type: 'function', text: '__init__' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'self' },
        { type: 'comma', text: ', ' },
        { type: 'variable', text: 'layers' },
        { type: 'bracket', text: '):' },
        { type: 'newline', text: '\n' },
        { type: 'variable', text: '        self' },
        { type: 'operator', text: '.' },
        { type: 'property', text: 'model' },
        { type: 'operator', text: ' = ' },
        { type: 'variable', text: 'tf' },
        { type: 'operator', text: '.' },
        { type: 'module', text: 'keras' },
        { type: 'operator', text: '.' },
        { type: 'function', text: 'Sequential' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'layers' },
        { type: 'bracket', text: ')' },
        { type: 'newline', text: '\n\n' },
        { type: 'keyword', text: '    def ' },
        { type: 'function', text: 'train' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'self' },
        { type: 'comma', text: ', ' },
        { type: 'variable', text: 'X' },
        { type: 'comma', text: ', ' },
        { type: 'variable', text: 'y' },
        { type: 'bracket', text: '):' },
        { type: 'newline', text: '\n' },
        { type: 'variable', text: '        self' },
        { type: 'operator', text: '.' },
        { type: 'property', text: 'model' },
        { type: 'operator', text: '.' },
        { type: 'function', text: 'fit' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'X' },
        { type: 'comma', text: ', ' },
        { type: 'variable', text: 'y' },
        { type: 'bracket', text: ')' },
      ],
    },
    {
      language: 'Rust',
      filename: 'server.rs',
      icon: '🦀',
      snippets: [
        { type: 'keyword', text: 'use ' },
        { type: 'module', text: 'actix_web' },
        { type: 'operator', text: '::' },
        { type: 'bracket', text: '{' },
        { type: 'type', text: 'web, App, HttpServer' },
        { type: 'bracket', text: '};' },
        { type: 'newline', text: '\n\n' },
        { type: 'attribute', text: '#[derive(Serialize)]' },
        { type: 'newline', text: '\n' },
        { type: 'keyword', text: 'struct ' },
        { type: 'type', text: 'Response ' },
        { type: 'bracket', text: '{' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '    message' },
        { type: 'operator', text: ': ' },
        { type: 'type', text: 'String' },
        { type: 'comma', text: ',' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '    status' },
        { type: 'operator', text: ': ' },
        { type: 'type', text: 'u16' },
        { type: 'comma', text: ',' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: '}' },
        { type: 'newline', text: '\n\n' },
        { type: 'keyword', text: 'async fn ' },
        { type: 'function', text: 'health_check' },
        { type: 'bracket', text: '() -> ' },
        { type: 'type', text: 'impl Responder ' },
        { type: 'bracket', text: '{' },
        { type: 'newline', text: '\n' },
        { type: 'module', text: '    web' },
        { type: 'operator', text: '::' },
        { type: 'function', text: 'Json' },
        { type: 'bracket', text: '(' },
        { type: 'type', text: 'Response ' },
        { type: 'bracket', text: '{' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '        message' },
        { type: 'operator', text: ': ' },
        { type: 'string', text: '"OK"' },
        { type: 'operator', text: '.' },
        { type: 'function', text: 'into' },
        { type: 'bracket', text: '(),' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '        status' },
        { type: 'operator', text: ': ' },
        { type: 'number', text: '200' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: '    })' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: '}' },
      ],
    },
    {
      language: 'Go',
      filename: 'handler.go',
      icon: '🔷',
      snippets: [
        { type: 'keyword', text: 'package ' },
        { type: 'module', text: 'main' },
        { type: 'newline', text: '\n\n' },
        { type: 'keyword', text: 'import ' },
        { type: 'bracket', text: '(' },
        { type: 'newline', text: '\n' },
        { type: 'string', text: '    "encoding/json"' },
        { type: 'newline', text: '\n' },
        { type: 'string', text: '    "net/http"' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: ')' },
        { type: 'newline', text: '\n\n' },
        { type: 'keyword', text: 'type ' },
        { type: 'type', text: 'User ' },
        { type: 'keyword', text: 'struct ' },
        { type: 'bracket', text: '{' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '    ID   ' },
        { type: 'type', text: 'int    ' },
        { type: 'string', text: '`json:"id"`' },
        { type: 'newline', text: '\n' },
        { type: 'property', text: '    Name ' },
        { type: 'type', text: 'string ' },
        { type: 'string', text: '`json:"name"`' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: '}' },
        { type: 'newline', text: '\n\n' },
        { type: 'keyword', text: 'func ' },
        { type: 'function', text: 'GetUser' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'w ' },
        { type: 'type', text: 'http.ResponseWriter' },
        { type: 'bracket', text: ') {' },
        { type: 'newline', text: '\n' },
        { type: 'variable', text: '    user' },
        { type: 'operator', text: ' := ' },
        { type: 'type', text: 'User' },
        { type: 'bracket', text: '{' },
        { type: 'number', text: '1' },
        { type: 'comma', text: ', ' },
        { type: 'string', text: '"HYPED"' },
        { type: 'bracket', text: '}' },
        { type: 'newline', text: '\n' },
        { type: 'module', text: '    json' },
        { type: 'operator', text: '.' },
        { type: 'function', text: 'NewEncoder' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'w' },
        { type: 'bracket', text: ').' },
        { type: 'function', text: 'Encode' },
        { type: 'bracket', text: '(' },
        { type: 'variable', text: 'user' },
        { type: 'bracket', text: ')' },
        { type: 'newline', text: '\n' },
        { type: 'bracket', text: '}' },
      ],
    },
  ];

  const currentLang = languages[currentLangIndex];
  const codeSnippets = currentLang.snippets;

  const resetAndNextLang = useCallback(() => {
    setDisplayedCode('');
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setCurrentLangIndex((prev) => (prev + 1) % languages.length);
  }, [languages.length]);

  useEffect(() => {
    const typeCode = () => {
      if (currentLineIndex >= codeSnippets.length) {
        setTimeout(resetAndNextLang, 2500);
        return;
      }

      const currentSnippet = codeSnippets[currentLineIndex];

      if (currentCharIndex < currentSnippet.text.length) {
        setDisplayedCode((prev) => prev + currentSnippet.text[currentCharIndex]);
        setCurrentCharIndex((prev) => prev + 1);
      } else {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }
    };

    const speed =
      codeSnippets[currentLineIndex]?.type === 'newline'
        ? 80
        : codeSnippets[currentLineIndex]?.type === 'comment'
          ? 25
          : 30;

    const timer = setTimeout(typeCode, speed);
    return () => clearTimeout(timer);
  }, [currentLineIndex, currentCharIndex, codeSnippets, resetAndNextLang]);

  const renderCode = () => {
    let result = '';

    for (let i = 0; i <= currentLineIndex && i < codeSnippets.length; i++) {
      const snippet = codeSnippets[i];
      const chars = i === currentLineIndex ? currentCharIndex : snippet.text.length;
      const text = snippet.text.substring(0, chars);
      const escapedText = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

      result += `<span class="code-${snippet.type}">${escapedText}</span>`;
    }

    return result;
  };

  return (
    <div className="code-simulator">
      <div className="code-window">
        <div className="code-header">
          <div className="code-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <span className="code-filename">{currentLang.filename}</span>
          <div className="code-actions">
            <span className="code-icon">{currentLang.icon}</span>
          </div>
        </div>
        <div className="code-body">
          <div className="code-lines">
            {displayedCode.split('\n').map((_, i) => (
              <span key={i} className="line-number">
                {i + 1}
              </span>
            ))}
          </div>
          <pre className="code-content">
            <code dangerouslySetInnerHTML={{ __html: renderCode() }} />
            <span className="cursor-blink">|</span>
          </pre>
        </div>
        <div className="code-footer">
          <span className="code-status">
            <span className="status-dot" />
            {currentLang.language}
          </span>
          <span className="code-info">UTF-8</span>
        </div>
      </div>
      <div className="lang-indicators">
        {languages.map((lang, idx) => (
          <span
            key={lang.language}
            className={`lang-dot ${idx === currentLangIndex ? 'active' : ''}`}
            title={lang.language}
          />
        ))}
      </div>
    </div>
  );
};

export default CodeSimulator;
