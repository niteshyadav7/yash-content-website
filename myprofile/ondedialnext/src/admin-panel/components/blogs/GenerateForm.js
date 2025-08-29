import { Loader2, Send } from "lucide-react";
import Papa from "papaparse";
import { toast } from "react-toastify";
import CampaignList from "./CampaignList";

export default function GenerateForm({
  formData,
  categories,
  setFormData,
  handleSubmit,
  selectedFormat,
  setSelectedFormat,
  csvProgress,
  isLoading,
  failedTitles,
  campaigns,
  downloadPDF,
}) {
  return (
    <div className="border-2 shadow-lg rounded-lg p-8 bg-white dark:bg-gray-900">
      <h2 className="text-3xl font-semibold text-gray-800 dark:text-white mb-4">
        Blog Generation Form
      </h2>
      <p className="text-gray-500 mb-6">All fields are required.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Tone Select */}
        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Tone *
          </label>
          <select
            value={formData.tone}
            onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
            className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
          >
            <option value="">Select tone</option>
            <option value="professional">Professional</option>
            <option value="casual">Casual</option>
            <option value="technical">Technical</option>
            <option value="creative">Creative</option>
          </select>
        </div>

        {/* Length Select */}
        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Length *
          </label>
          <select
            value={formData.length}
            onChange={(e) =>
              setFormData({ ...formData, length: e.target.value })
            }
            className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
          >
            <option value="">Select length</option>
            <option value="short">Short (500–800 words)</option>
            <option value="medium">Medium (800–1200 words)</option>
            <option value="long">Long (1200–2000 words)</option>
          </select>
        </div>

        {/* CSV Upload */}
        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Upload CSVs (max 5)
          </label>
          <input
            type="text"
            readOnly
            placeholder="Select CSV files..."
            value={formData.csvFiles.map((f) => f.name).join(", ")}
            onClick={() => document.getElementById("hiddenInput").click()}
            className="border border-gray-300 rounded-md p-3 w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
          />

          <input
            id="hiddenInput"
            type="file"
            accept=".csv"
            multiple
            className="hidden"
            onChange={(e) => {
              const newFiles = e.target.files
                ? Array.from(e.target.files).slice(0, 5)
                : [];

              if (newFiles.length) {
                setFormData((p) => ({
                  ...p,
                  csvFiles: [...p.csvFiles, ...newFiles].slice(0, 5),
                }));

                newFiles.forEach((file) => {
                  Papa.parse(file, {
                    header: true,
                    skipEmptyLines: true,
                    complete: (results) => {
                      const parsed = results.data
                        .map((row) => {
                          const v = row[Object.keys(row)[0]];
                          return v ? String(v).trim() : null;
                        })
                        .filter(Boolean);

                      if (parsed.length) {
                        toast.success(
                          `✅ Uploaded ${parsed.length} titles from ${file.name}`
                        );
                      } else {
                        toast.warning(`⚠️ No titles found in ${file.name}`);
                      }
                    },
                  });
                });
              }

              e.target.value = "";
            }}
          />
        </div>

        {/* Output Format */}
        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Output Format
          </label>
          <select
            value={selectedFormat}
            onChange={(e) => setSelectedFormat(e.target.value)}
            className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
          >
            <option value="markdown">Markdown</option>
            <option value="html">HTML</option>
            <option value="text">Text</option>
          </select>
        </div>

        {/* Custom Prompt */}
        <textarea
          value={formData.customPrompt}
          onChange={(e) =>
            setFormData({ ...formData, customPrompt: e.target.value })
          }
          placeholder="Optional custom prompt"
          className="border border-gray-300 rounded-md p-3 w-full min-h-[80px] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
        />

        {/* CSV Progress (if loading) */}
        {isLoading && (
          <div>
            {csvProgress.map((p) => {
              const percent = p.total
                ? Math.round((p.done / p.total) * 100)
                : 0;
              return (
                <div key={p.fileName} className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
                    <span>{p.fileName}</span>
                    <span>{percent}%</span>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded">
                    <div
                      className="bg-blue-500 h-2 rounded"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Campaign List */}
        <CampaignList campaigns={campaigns} downloadPDF={downloadPDF} />

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-500 text-white py-3 rounded-md flex items-center justify-center hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Add to Campaign Queue
            </>
          )}
        </button>

        {/* Retry Failed Titles Button */}
        {failedTitles.length > 0 && !isLoading && (
          <button className="w-full bg-red-500 text-white py-3 rounded-md mt-4 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all">
            Retry Failed Titles ({failedTitles.length})
          </button>
        )}
      </form>
    </div>
  );
}
