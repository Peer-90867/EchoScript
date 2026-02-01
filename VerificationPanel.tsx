/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Code, Copy, Check } from 'lucide-react';
import Button from './Button';

type Method = 'adsense' | 'adstxt' | 'metatag';

const VerificationPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [method, setMethod] = useState<Method>('adsense');
  const [checked, setChecked] = useState(false);
  const [copied, setCopied] = useState(false);

  const snippets = {
    adsense: `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6852247392792091" crossorigin="anonymous"></script>`,
    adstxt: `google.com, pub-6852247392792091, DIRECT, f08c47fec0942fa0`,
    metatag: `<meta name="google-adsense-account" content="ca-pub-6852247392792091">`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippets[method]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mb-8">
      {/* Header */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="text-slate-500 dark:text-slate-400">
            <Code size={20} />
          </div>
          <span className="font-medium text-slate-800 dark:text-slate-100">Verify site ownership</span>
        </div>
        <div className="text-slate-400">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {/* Content */}
      {isOpen && (
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm">
          <p className="text-slate-600 dark:text-slate-400 mb-4">Select verification method:</p>
          
          <div className="flex flex-wrap gap-6 mb-6">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="radio" 
                name="v-method" 
                checked={method === 'adsense'} 
                onChange={() => setMethod('adsense')}
                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300" 
              />
              <span className={`transition-colors ${method === 'adsense' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-slate-600 dark:text-slate-400'}`}>AdSense code snippet</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="radio" 
                name="v-method" 
                checked={method === 'adstxt'} 
                onChange={() => setMethod('adstxt')}
                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300" 
              />
              <span className={`transition-colors ${method === 'adstxt' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-slate-600 dark:text-slate-400'}`}>Ads.txt snippet</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="radio" 
                name="v-method" 
                checked={method === 'metatag'} 
                onChange={() => setMethod('metatag')}
                className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-slate-300" 
              />
              <span className={`transition-colors ${method === 'metatag' ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-slate-600 dark:text-slate-400'}`}>Meta tag</span>
            </label>
          </div>

          <div className="mb-6 leading-relaxed text-slate-600 dark:text-slate-400">
            {method === 'adsense' && (
              <>To get your site ready to show ads, copy and paste this code between the &lt;head&gt;&lt;/head&gt; tags on each page of your site. <a href="#" className="text-indigo-600 dark:text-indigo-400 underline">Learn more about the AdSense code.</a></>
            )}
            {method === 'adstxt' && (
              <>To get your site ready to show ads, copy and paste the text below into each ads.txt file and upload to your site's root directory. If you have an existing ads.txt file, just paste the text into each file. <a href="#" className="text-indigo-600 dark:text-indigo-400 underline">Learn more about creating an ads.txt file.</a></>
            )}
            {method === 'metatag' && (
              <>To get your site ready to show ads, copy and paste this HTML &lt;meta&gt; tag between the &lt;head&gt;&lt;/head&gt; tags on each page of your site. <a href="#" className="text-indigo-600 dark:text-indigo-400 underline">Learn more about using HTML &lt;meta&gt; tag to connect the site.</a></>
            )}
          </div>

          {/* Code Block */}
          <div className="relative bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mb-6">
            <code className="block break-all font-mono text-slate-700 dark:text-slate-300">
              {snippets[method]}
            </code>
            <button 
              onClick={handleCopy}
              className="absolute bottom-4 right-4 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          {/* Verification Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
            <label className="flex items-center gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" 
              />
              <span className="text-slate-700 dark:text-slate-300">
                {method === 'adsense' && "I've placed the code"}
                {method === 'adstxt' && "I've published the ads.txt file"}
                {method === 'metatag' && "I've placed the HTML <meta> tag"}
              </span>
            </label>
            <Button 
              disabled={!checked}
              onClick={() => alert("Verification request sent!")}
              className="px-8"
            >
              Verify
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerificationPanel;