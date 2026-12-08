import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

interface CodeEditorSimulatorProps {
  activeIndex: number;
}

const highlightSyntax = (code: string): string => {
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const comments: string[] = [];
  if (html.includes('*/')) {
    html = html.replace(/(\/\*\*[\s\S]*?\*\/|\/\*[\s\S]*?\*\/|\/\/.+$)/gm, (match) => {
      comments.push(`<span class="code-comment">${match}</span>`);
      return `___COMMENT_${comments.length - 1}___`;
    });
  } else if (html.startsWith('/*')) {
    comments.push(`<span class="code-comment">${html}</span>`);
    html = '___COMMENT_0___';
  }

  const strings: string[] = [];
  html = html.replace(/("[^"]*"?|'[^']*'?)/g, (match) => {
    strings.push(`<span class="code-string">${match}</span>`);
    return `___STRING_${strings.length - 1}___`;
  });

  html = html.replace(/\b(const|let|var|function|return|import|export)\b/g, '<span class="code-keyword">$1</span>');
  html = html.replace(/(<span class="code-keyword">const<\/span>\s+)([a-zA-Z0-9_$]+)/g, '$1<span class="code-function">$2</span>');
  html = html.replace(/\b(title|details)(:)/g, '<span class="code-property">$1</span>$2');
  html = html.replace(/([{}()[\];,])/g, '<span class="code-bracket">$1</span>');

  html = html.replace(/___STRING_(\d+)___/g, (_, id) => strings[parseInt(id, 10)] || '');
  html = html.replace(/___COMMENT_(\d+)___/g, (_, id) => comments[parseInt(id, 10)] || '');

  return html;
};

const SERVICE_SPECS = [
  {
    file: 'webAppDevelopment.ts',
    fnName: 'webAppDevelopment',
    titleKey: 'ui_design_subheading',
    descKey: 'ui_design_description',
    details: ['ui_detail_1', 'ui_detail_2', 'ui_detail_3'],
  },
  {
    file: 'uxUiDesign.ts',
    fnName: 'uxUiDesign',
    titleKey: 'front_develop_subheading',
    descKey: 'front_develop_description',
    details: ['front_detail_1', 'front_detail_2', 'front_detail_3'],
  },
  {
    file: 'modeling3D.ts',
    fnName: 'modeling3D',
    titleKey: 'back_develop_subheading',
    descKey: 'back_develop_description',
    details: ['modeling_detail_1', 'modeling_detail_2', 'modeling_detail_3'],
  },
  {
    file: 'qaManualTesting.ts',
    fnName: 'qaManualTesting',
    titleKey: 'testing_subheading',
    descKey: 'testing_description',
    details: ['qa_detail_1', 'qa_detail_2', 'qa_detail_3'],
  },
] as const;

const CodeEditorSimulator: React.FC<CodeEditorSimulatorProps> = ({ activeIndex }) => {
  const { t } = useTranslation();
  const [currentText, setCurrentText] = useState('');

  const spec = SERVICE_SPECS[activeIndex % SERVICE_SPECS.length];

  const targetCode = useMemo(() => {
    const title = t(spec.titleKey);
    const desc = t(spec.descKey);
    const detailLines = spec.details
      .map((d, i) => `    "${t(d)}"${i < spec.details.length - 1 ? ',' : ''}`)
      .join('\n');

    return (
      `/**\n` +
      ` * ${title}\n` +
      ` *\n` +
      ` * ${desc}\n` +
      ` */\n` +
      `export const ${spec.fnName} = {\n` +
      `  title: "${title}",\n` +
      `  details: [\n` +
      `${detailLines}\n` +
      `  ]\n` +
      `};`
    );
  }, [spec, t]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCurrentText(targetCode);
      return;
    }

    let charIdx = 0;
    setCurrentText('');

    const interval = window.setInterval(() => {
      charIdx = Math.min(targetCode.length, charIdx + 4);
      setCurrentText(targetCode.slice(0, charIdx));
      if (charIdx >= targetCode.length) {
        window.clearInterval(interval);
      }
    }, 14);

    return () => window.clearInterval(interval);
  }, [targetCode]);

  const highlightedHtml = highlightSyntax(currentText);
  const lineCount = Math.max(12, targetCode.split('\n').length + 2);

  return (
    <div className="code-editor-wrapper">
      <div className="code-editor">
        <div className="editor-titlebar">
          <div className="titlebar-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <div className="editor-tab">{spec.file}</div>
        </div>
        <div className="editor-body">
          <div className="line-numbers" aria-hidden="true">
            {Array.from({ length: lineCount }, (_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          <pre className="typed-output">
            <span dangerouslySetInnerHTML={{ __html: highlightedHtml }} />
            <span className="typed-cursor">█</span>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default CodeEditorSimulator;
