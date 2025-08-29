"use client";
import { useState, useEffect, useCallback } from "react";
import Papa from "papaparse";
import { motion } from "framer-motion";
import { marked } from "marked";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GenerateForm from "./GenerateForm";
import Image from "next/image";

export default function GeneratePage() {
  const [formData, setFormData] = useState({
    category: "",
    tone: "",
    length: "",
    image: "",
    csvFiles: [],
    customPrompt: "",
  });

  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [csvProgress, setCsvProgress] = useState([]);
  const [failedTitles, setFailedTitles] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [selectedFormat, setSelectedFormat] = useState("markdown");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("https://backend.miamixplore.org/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data.data))
      .catch(() => toast.error("Failed to load categories"));
  }, []);

  useEffect(() => {
    if (formData.csvFiles.length > 0) {
      const initProg = formData.csvFiles.map((f) => ({
        fileName: f.name,
        total: 0,
        done: 0,
        status: "waiting",
      }));
      setCsvProgress(initProg);
    } else {
      setCsvProgress([]);
    }
  }, [formData.csvFiles]);

  const stripMarkdownSyntax = (text) =>
    text
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/[*_`~>[\]()\-]/g, "")
      .replace(/\n{2,}/g, "\n\n")
      .trim();

  const formatContent = (blog) => {
    const title = blog.title?.trim() || "";
    const content = blog.content?.trim() || "";
    switch (selectedFormat) {
      case "html":
        return marked.parse(content);
      case "markdown":
        return `# ${title}\n\n${content}`;
      case "text":
        return `${title}\n\n${stripMarkdownSyntax(content)}`;
      default:
        return `${title}\n\n${content}`;
    }
  };

  const downloadPDF = async (blogs) => {
    const html2pdf = (await import("html2pdf.js")).default;
    const container = document.createElement("div");
    blogs.forEach((blog) => {
      const blogDiv = document.createElement("div");
      blogDiv.innerHTML =
        selectedFormat === "html"
          ? formatContent(blog)
          : `<pre>${formatContent(blog)}</pre>`;
      container.appendChild(blogDiv);
      container.appendChild(document.createElement("hr"));
    });

    html2pdf()
      .from(container)
      .set({
        margin: 10,
        filename: "generated_blogs.pdf",
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4" },
      })
      .save();
  };
  const runCampaign = useCallback(
    async (campaignId) => {
      setCampaigns((prev) =>
        prev.map((c) => (c.id === campaignId ? { ...c, running: true } : c))
      );

      const campaign = campaigns.find((c) => c.id === campaignId);
      if (!campaign) return;

      const retryFailedTitles = async (failedTitles) => {
        for (let i = 0; i < failedTitles.length; i++) {
          const title = failedTitles[i];
          const prompt = campaign.formData.customPrompt
            ? campaign.formData.customPrompt
            : `Write a detailed blog post on the topic: "${title}".\nTone: ${campaign.formData.tone}.\nLength: ${campaign.formData.length}.\nCategory: ${campaign.formData.category}.`;

          try {
            const res = await fetch(
              "https://backend.miamixplore.org/api/blogs/generate",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  formData: {
                    ...campaign.formData,
                    customPrompt: prompt,
                    selectedFormat,
                  },
                  topics: [title],
                }),
              }
            );
            const data = await res.json();
            if (
              !res.ok ||
              !data?.results?.length ||
              !data.results[0]?.success
            ) {
              toast.error(`❌ Blog retry failed: ${title}`);
            } else {
              toast.success(`📝 Blog re-generated: ${data.results[0].title}`);
              setCampaigns((prev) =>
                prev.map((c) =>
                  c.id === campaignId
                    ? {
                        ...c,
                        blogs: [...c.blogs, data.results[0]],
                        failedTitles: c.failedTitles.filter((t) => t !== title),
                      }
                    : c
                )
              );
            }
          } catch (err) {
            toast.error(`❌ Blog retry failed: ${title} - ${err.message}`);
          }
        }
      };

      // Process all CSV files
      for (let f = 0; f < campaign.formData.csvFiles.length; f++) {
        const file = campaign.formData.csvFiles[f];

        setCampaigns((prev) =>
          prev.map((c) =>
            c.id === campaignId
              ? {
                  ...c,
                  csvProgress: c.csvProgress.map((p, i) =>
                    i === f ? { ...p, status: "in-progress" } : p
                  ),
                }
              : c
          )
        );

        const titles = await new Promise((resolve) => {
          Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
              const parsed = results.data
                .map((row) =>
                  row[Object.keys(row)[0]]
                    ? String(row[Object.keys(row)[0]]).trim()
                    : null
                )
                .filter(Boolean);
              resolve(parsed);
            },
          });
        });

        if (!titles.length) {
          toast.warning(`⚠️ No titles found in ${file.name}`);
          setCampaigns((prev) =>
            prev.map((c) =>
              c.id === campaignId
                ? {
                    ...c,
                    csvProgress: c.csvProgress.map((p, i) =>
                      i === f ? { ...p, total: 0, done: 0, status: "done" } : p
                    ),
                  }
                : c
            )
          );
          continue;
        }

        setCampaigns((prev) =>
          prev.map((c) =>
            c.id === campaignId
              ? {
                  ...c,
                  csvProgress: c.csvProgress.map((p, i) =>
                    i === f ? { ...p, total: titles.length, done: 0 } : p
                  ),
                }
              : c
          )
        );

        const newBlogs = [];
        const failed = [];

        for (let i = 0; i < titles.length; i++) {
          const title = titles[i];
          const prompt = campaign.formData.customPrompt
            ? campaign.formData.customPrompt
            : `Write a detailed blog post on the topic: "${title}".\nTone: ${campaign.formData.tone}.\nLength: ${campaign.formData.length}.\nCategory: ${campaign.formData.category}.`;

          try {
            const res = await fetch(
              "https://backend.miamixplore.org/api/blogs/generate",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  formData: {
                    ...campaign.formData,
                    customPrompt: prompt,
                    selectedFormat,
                  },
                  topics: [title],
                }),
              }
            );
            const data = await res.json();
            if (
              !res.ok ||
              !data?.results?.length ||
              !data.results[0]?.success
            ) {
              failed.push(title);
              toast.error(`❌ Blog failed: ${title}`);
            } else {
              newBlogs.push({
                title: data.results[0].title,
                content: data.results[0].content,
                image: data.results[0].image,
              });
              toast.success(`📝 Blog generated: ${data.results[0].title}`);
            }
          } catch (err) {
            failed.push(title);
            toast.error(`❌ Blog failed: ${title} - ${err.message}`);
          }

          setCampaigns((prev) =>
            prev.map((c) =>
              c.id === campaignId
                ? {
                    ...c,
                    csvProgress: c.csvProgress.map((p, idx) =>
                      idx === f ? { ...p, done: i + 1 } : p
                    ),
                  }
                : c
            )
          );
        }

        setCampaigns((prev) =>
          prev.map((c) =>
            c.id === campaignId
              ? {
                  ...c,
                  csvProgress: c.csvProgress.map((p, idx) =>
                    idx === f ? { ...p, status: "done" } : p
                  ),
                  blogs: [...c.blogs, ...newBlogs],
                  failedTitles: [...c.failedTitles, ...failed],
                }
              : c
          )
        );
      }

      setCampaigns((prev) =>
        prev.map((c) => (c.id === campaignId ? { ...c, running: false } : c))
      );

      // After all titles processed, retry the failed ones
      if (campaign.failedTitles.length > 0) {
        toast.info("⚠️ Retrying failed titles...");
        await retryFailedTitles(campaign.failedTitles);
      }

      toast.success("✅ Campaign Finished");
    },
    [campaigns, selectedFormat, setCampaigns, token]
  );

  useEffect(() => {
    let delayTimeout;
    const startNextCampaign = async () => {
      const isRunning = campaigns.some((c) => c.running);
      if (isRunning) return;
      const next = campaigns.find((c) =>
        c.csvProgress.some((p) => p.status !== "done")
      );
      if (!next) return;
      const anyStarted = campaigns.some((c) => c.running || c.blogs.length > 0);

      if (anyStarted) {
        await new Promise((resolve) => {
          delayTimeout = setTimeout(resolve, 60000);
        });
      }
      runCampaign(next.id);
    };
    startNextCampaign();
    return () => clearTimeout(delayTimeout);
  }, [campaigns, runCampaign]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.category || !formData.tone || !formData.length) {
      toast.error("⚠️ Please fill in Category, Tone, and Length.");
      return;
    }
    if (!formData.csvFiles.length) {
      toast.error("⚠️ Please upload at least one CSV file.");
      return;
    }
    if (campaigns.length >= 5) {
      toast.warning("⚠️ Maximum of 5 campaigns reached");
      return;
    }

    setCampaigns((prev) => [
      ...prev,
      {
        id: Date.now(),
        formData,
        csvProgress,
        blogs: [],
        failedTitles: [],
        running: false,
      },
    ]);

    setFormData({
      category: "",
      tone: "",
      length: "",
      image: "",
      csvFiles: [],
      customPrompt: "",
    });
    setCsvProgress([]);
    setFailedTitles([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950 dark:via-gray-900 dark:to-purple-950">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
          className="max-w-2xl mx-auto"
        >
          <GenerateForm
            formData={formData}
            categories={categories}
            setFormData={setFormData}
            handleSubmit={handleSubmit}
            selectedFormat={selectedFormat}
            setSelectedFormat={setSelectedFormat}
            csvProgress={csvProgress}
            isLoading={isLoading}
            failedTitles={failedTitles}
            campaigns={campaigns}
            downloadPDF={downloadPDF}
            formatContent={formatContent}
            runCampaign={runCampaign}
          />
          {campaigns.map(
            (camp, idx) =>
              camp.blogs.length > 0 && (
                <div key={camp.id} className="space-y-8 mt-4">
                  <h2 className="text-xl font-bold">
                    Generated Blogs (Campaign #{idx + 1})
                  </h2>
                  {camp.blogs.map((blog, i) => (
                    <div
                      key={i}
                      className="border rounded-lg p-4 bg-white dark:bg-gray-900 shadow"
                    >
                      {blog.image && (
                        <Image
                          src={"https://backend.miamixplore.org" + blog.image}
                          alt={blog.title}
                          width={600}
                          height={400}
                          className="rounded-md mb-4"
                        />
                      )}

                      <h3 className="text-lg font-bold mb-2">{blog.title}</h3>

                      {selectedFormat === "html" ? (
                        <div
                          className="prose text-sm"
                          dangerouslySetInnerHTML={{
                            __html: formatContent(blog),
                          }}
                        />
                      ) : (
                        <pre className="whitespace-pre-wrap text-sm">
                          {formatContent(blog)}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              )
          )}
        </motion.div>
      </div>
    </div>
  );
}
