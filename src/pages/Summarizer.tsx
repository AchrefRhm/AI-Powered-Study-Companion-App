import React, { useState } from 'react';
import { FileText, Upload, Wand2, BookOpen, Copy, Download } from 'lucide-react';

const Summarizer = () => {
  const [inputText, setInputText] = useState('');
  const [summary, setSummary] = useState('');
  const [keyPoints, setKeyPoints] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [summaryLength, setSummaryLength] = useState('medium');

  const handleSummarize = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    
    // Simulate AI summarization
    setTimeout(() => {
      const mockSummary = generateMockSummary(inputText, summaryLength);
      const mockKeyPoints = generateMockKeyPoints(inputText);
      
      setSummary(mockSummary);
      setKeyPoints(mockKeyPoints);
      setIsLoading(false);
    }, 2000);
  };

  const generateMockSummary = (text: string, length: string) => {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const targetLength = length === 'short' ? Math.ceil(sentences.length * 0.2) : 
                       length === 'medium' ? Math.ceil(sentences.length * 0.4) : 
                       Math.ceil(sentences.length * 0.6);
    
    return sentences.slice(0, targetLength).join('. ') + '.';
  };

  const generateMockKeyPoints = (text: string) => {
    const words = text.toLowerCase().split(/\s+/);
    const keyTerms = words.filter(word => word.length > 6).slice(0, 5);
    
    return [
      `Main concept: ${keyTerms[0] || 'Primary topic'}`,
      `Important detail: ${keyTerms[1] || 'Secondary point'}`,
      `Key finding: ${keyTerms[2] || 'Critical information'}`,
      `Conclusion: ${keyTerms[3] || 'Final thoughts'}`,
    ];
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const sampleTexts = [
    {
      title: "Scientific Article",
      content: "Photosynthesis is a process used by plants and other organisms to convert light energy into chemical energy that can later be released to fuel the organism's metabolic activities. This chemical energy is stored in carbohydrate molecules, such as sugars, which are synthesized from carbon dioxide and water. In most cases, oxygen is also released as a waste product. Most plants, most algae, and cyanobacteria perform photosynthesis; such organisms are called photoautotrophs. Photosynthesis is largely responsible for producing and maintaining the oxygen content of the Earth's atmosphere, and supplies most of the energy necessary for life on Earth."
    },
    {
      title: "Historical Text",
      content: "The American Revolution was a political revolution that separated England's North American colonies from Great Britain and led to the formation of the United States of America. The American Revolutionary War lasted from 1775 to 1783 and ended with the Treaty of Paris. The revolution began with the rejection of the authority of the British Parliament to govern the colonies from overseas without representation. The Boston Tea Party, the Boston Massacre, and the Intolerable Acts were among the key events that led to the war."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <FileText className="mr-3 h-8 w-8 text-green-500" />
          AI Text Summarizer
        </h1>
        <p className="text-gray-600 mt-2">
          Transform lengthy documents into concise summaries and extract key insights instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Input Text</h2>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100">
                  <Upload className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your text here or upload a document..."
              className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            />
            
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Summary Length
                  </label>
                  <select
                    value={summaryLength}
                    onChange={(e) => setSummaryLength(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="short">Short</option>
                    <option value="medium">Medium</option>
                    <option value="long">Detailed</option>
                  </select>
                </div>
              </div>
              
              <div className="text-sm text-gray-500">
                {inputText.length} characters
              </div>
            </div>
            
            <button
              onClick={handleSummarize}
              disabled={!inputText.trim() || isLoading}
              className="w-full mt-4 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Analyzing text...
                </div>
              ) : (
                <div className="flex items-center">
                  <Wand2 className="mr-2 h-5 w-5" />
                  Generate Summary
                </div>
              )}
            </button>
          </div>
          
          {/* Sample Texts */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Try Sample Texts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sampleTexts.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(sample.content)}
                  className="p-4 text-left border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <h4 className="font-medium text-gray-900 mb-2">{sample.title}</h4>
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {sample.content.substring(0, 150)}...
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BookOpen className="mr-2 h-5 w-5" />
              Summary
            </h3>
            
            {summary ? (
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-green-900">Generated Summary</h4>
                    <button
                      onClick={() => copyToClipboard(summary)}
                      className="p-1 text-green-600 hover:text-green-800"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-green-800 text-sm">{summary}</p>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-blue-900">Key Points</h4>
                    <button
                      onClick={() => copyToClipboard(keyPoints.join('\n'))}
                      className="p-1 text-blue-600 hover:text-blue-800"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="text-blue-800 text-sm space-y-1">
                    {keyPoints.map((point, index) => (
                      <li key={index}>• {point}</li>
                    ))}
                  </ul>
                </div>
                
                <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="mr-2 h-4 w-4" />
                  Download Summary
                </button>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Your summary will appear here</p>
                <p className="text-sm mt-2">Enter text and click "Generate Summary" to get started</p>
              </div>
            )}
          </div>
          
          {/* Statistics */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Original words:</span>
                <span className="font-medium">{inputText.split(/\s+/).filter(w => w.length > 0).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Summary words:</span>
                <span className="font-medium">{summary.split(/\s+/).filter(w => w.length > 0).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Compression:</span>
                <span className="font-medium text-green-600">
                  {inputText && summary ? 
                    Math.round((1 - summary.length / inputText.length) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summarizer;