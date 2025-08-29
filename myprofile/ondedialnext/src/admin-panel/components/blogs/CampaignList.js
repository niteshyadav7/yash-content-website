import { FileDown } from "lucide-react";
import { motion } from "framer-motion";

export default function CampaignList({ campaigns, downloadPDF }) {
  if (!campaigns.length) return null;

  return (
    <div className="mt-12 space-y-12">
      {campaigns.map((camp, idx) => {
        const allDone = camp.csvProgress.every((p) => p.status === "done");
        const status = camp.running
          ? "In Progress"
          : allDone
          ? "Completed"
          : "Pending";

        return (
          <div
            key={camp.id}
            className="border rounded-lg p-4 bg-white dark:bg-gray-900 shadow space-y-4"
          >
            <div className="flex justify-between text-sm">
              <span>Campaign #{idx + 1}</span>
              <span>{status}</span>
            </div>
            {camp.csvProgress.map((p) => {
              const percent = p.total
                ? Math.round((p.done / p.total) * 100)
                : 0;

              return (
                <div key={p.fileName} className="mb-2 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>{p.fileName}</span>
                    <motion.span
                      key={percent}
                      initial={{ opacity: 0, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {percent}%{" "}
                      {p.status === "in-progress"
                        ? `(${p.done}/${p.total})`
                        : p.status === "done"
                        ? `(${p.done}/${p.total})`
                        : ""}
                    </motion.span>
                  </div>

                  <div className="w-full bg-gray-200 h-2 rounded overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percent}%` }}
                      transition={{ duration: 0.4 }}
                      className="h-2 rounded"
                      style={{
                        background: "linear-gradient(to right,#3b82f6,#8b5cf6)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
            {camp.blogs.length > 0 && (
              <button
                onClick={() => downloadPDF(camp.blogs)}
                className="mt-1 w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded flex justify-center items-center"
              >
                <FileDown className="h-4 w-4 mr-2" /> Download All as PDF
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
