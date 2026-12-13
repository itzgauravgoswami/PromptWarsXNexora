"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  Camera,
  CheckCircle2,
  FileImage,
  Loader2,
  MapPin,
  Mic,
  MessageSquareText,
  Sparkles,
  Square,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  DEMO_SCENARIO_HINDI,
  DEMO_SCENARIO_LOCATION,
  DEMO_SCENARIO_TEXT,
} from "@/config/constants";
import { useLifeBridge } from "@/hooks/use-lifebridge-store";
import {
  incidentSubmissionSchema,
  sanitizeFilename,
  validateImageFile,
} from "@/lib/validation";
import { z } from "zod";
import { analyzeIncident } from "@/services/mock-ai";
import type { InputMode } from "@/types";
import { AppShell } from "@/components/layout/AppShell";

interface UploadedPreview {
  id: string;
  name: string;
  size: number;
  url: string;
}

const SAMPLE_PROMPTS = [
  {
    label: "Flood (English)",
    text: DEMO_SCENARIO_TEXT,
    location: DEMO_SCENARIO_LOCATION,
  },
  {
    label: "Flood (Hindi)",
    text: DEMO_SCENARIO_HINDI,
    location: "Kankarbagh, Patna, Bihar",
  },
  {
    label: "Cyclone (Gujarati)",
    text: "સુરતમાં વાવાઝોડું અને જોરદાર પવન ફૂંકાઈ રહ્યો છે, ઘણા વૃક્ષો પડ્યા છે અને વીજળી નથી.",
    location: "Adajan, Surat, Gujarat",
  },
  {
    label: "Heatwave",
    text: "Extreme heatwave at 45°C, elderly family member feels dizzy and we have no clean drinking water.",
    location: "Vastrapur, Ahmedabad, Gujarat",
  },
  {
    label: "Earthquake",
    text: "Strong earthquake shaking felt, cracks appeared on building walls and residents are evacuating.",
    location: "Sarita Vihar, New Delhi",
  },
];

const VULNERABLE_OPTIONS = [
  "Children & Students",
  "Elderly Residents",
  "Injured / Medical Need",
  "Alone",
];

const ESSENTIAL_OPTIONS = [
  "Drinking Water",
  "Food",
  "Safe Shelter",
  "Medical Aid",
];

const SIMULATED_SCREENSHOT_TEXT =
  "Forwarded WhatsApp Alert: Waterlogging rising rapidly near Kurla West school gate, buses cannot pass and students are waiting inside.";

type ReportFormValues = z.infer<typeof incidentSubmissionSchema>;

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function ReportFormClient() {
  const router = useRouter();
  const { t, addIncidentAndAnalysis } = useLifeBridge();

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ReportFormValues>({
    resolver: zodResolver(incidentSubmissionSchema),
    defaultValues: {
      description: "",
      locationText: "",
      inputMode: "text",
    },
  });

  const activeTab = useWatch({ control, name: "inputMode" });
  const description = useWatch({ control, name: "description" }) ?? "";
  const locationText = useWatch({ control, name: "locationText" }) ?? "";

  const setActiveTab = (mode: InputMode) => setValue("inputMode", mode);
  const setDescription = (val: string) =>
    setValue("description", val, { shouldValidate: true });
  const setLocationText = (val: string) =>
    setValue("locationText", val, { shouldValidate: true });

  const [coordinates, setCoordinates] = useState<
    { lat: number; lng: number } | undefined
  >(undefined);
  const [gpsStatus, setGpsStatus] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // 4 Quick Assessment Questions state
  const [isDeteriorating, setIsDeteriorating] = useState<
    "yes" | "no" | "unsure"
  >("unsure");
  const [vulnerableGroups, setVulnerableGroups] = useState<string[]>([]);
  const [lackedEssentials, setLackedEssentials] = useState<string[]>([]);
  const [trappedOrInjured, setTrappedOrInjured] = useState(false);

  const toggleSelection = (
    item: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  // Image / Screenshot state
  const [images, setImages] = useState<UploadedPreview[]>([]);
  const [screenshots, setScreenshots] = useState<UploadedPreview[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const screenshotInputRef = useRef<HTMLInputElement>(null);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [transcriptMode, setTranscriptMode] = useState<"speech" | "simulated" | null>(null);
  const voiceSupported = useSyncExternalStore(
    () => () => {},
    () =>
      typeof window !== "undefined" &&
      typeof navigator !== "undefined" &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof MediaRecorder !== "undefined",
    () => true
  );
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Revoke object URLs on unmount
  useEffect(() => {
    return () => {
      images.forEach((img) => URL.revokeObjectURL(img.url));
      screenshots.forEach((img) => URL.revokeObjectURL(img.url));
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFiles = (
    fileList: FileList | null,
    target: "image" | "screenshot"
  ) => {
    if (!fileList || fileList.length === 0) return;
    const accepted: UploadedPreview[] = [];

    Array.from(fileList).forEach((file) => {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast.error(`${sanitizeFilename(file.name)}: ${validation.error}`);
        return;
      }
      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: sanitizeFilename(file.name),
        size: file.size,
        url: URL.createObjectURL(file),
      });
    });

    if (accepted.length === 0) return;

    if (target === "image") {
      setImages((prev) => [...prev, ...accepted]);
      toast.success(`${accepted.length} image(s) attached.`);
    } else {
      setScreenshots((prev) => [...prev, ...accepted]);
      if (!description.trim()) {
        setDescription(SIMULATED_SCREENSHOT_TEXT);
      }
      toast.success(
        "Screenshot attached. Simulated text extraction populated (not real OCR)."
      );
    }
  };

  const removePreview = (id: string, target: "image" | "screenshot") => {
    const setter = target === "image" ? setImages : setScreenshots;
    setter((prev) => {
      const found = prev.find((item) => item.id === id);
      if (found) URL.revokeObjectURL(found.url);
      return prev.filter((item) => item.id !== id);
    });
  };

  const startRecording = async () => {
    if (!voiceSupported) {
      toast.error("Voice recording is not supported in this browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();

      // Optional browser SpeechRecognition when available
      const win = window as unknown as {
        SpeechRecognition?: new () => BrowserSpeechRecognition;
        webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
      };
      const SpeechRec = win.SpeechRecognition ?? win.webkitSpeechRecognition;
      if (SpeechRec) {
        const rec = new SpeechRec();
        rec.lang = "en-IN";
        rec.continuous = true;
        rec.interimResults = false;
        rec.onresult = (evt) => {
          const chunks: string[] = [];
          for (let i = 0; i < evt.results.length; i++) {
            const first = evt.results[i]?.[0];
            if (first?.transcript) chunks.push(first.transcript);
          }
          if (chunks.length > 0) {
            setDescription(chunks.join(" ").trim());
            setTranscriptMode("speech");
          }
        };
        rec.onerror = () => {
          // Fallback handled on stop
        };
        recognitionRef.current = rec;
        rec.start();
      }

      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);
    } catch {
      toast.error(
        "Microphone permission was denied or unavailable. You can type or paste a transcript below."
      );
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
        recognitionRef.current = null;
      }
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (!description.trim()) {
        setDescription(
          "Simulated voice transcript: Water levels are rising near the school and roads are blocked."
        );
        setTranscriptMode("simulated");
        toast.success("Recording saved. Simulated transcript added (SpeechRecognition unavailable).");
      } else {
        toast.success("Recording and browser speech transcription saved.");
      }
    }
  };

  const deleteRecording = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setRecordingSeconds(0);
  };

  const handleRequestLocation = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsStatus("Geolocation is not supported in this browser.");
      return;
    }
    setGpsStatus("Requesting browser location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lng = Number(pos.coords.longitude.toFixed(4));
        setCoordinates({ lat, lng });
        if (!locationText.trim()) {
          setLocationText(`Lat ${lat}, Lng ${lng}`);
        }
        setGpsStatus(`Location captured (${lat}, ${lng})`);
        toast.success("Location coordinates added.");
      },
      () => {
        setGpsStatus("Location permission declined. Please enter location manually.");
      },
      { timeout: 8000 }
    );
  };

  const handleLoadDemoScenario = () => {
    setActiveTab("text");
    setDescription(DEMO_SCENARIO_TEXT);
    setLocationText(DEMO_SCENARIO_LOCATION);
    toast.success("Demo flood scenario loaded.");
  };

  const onValidSubmit = async (data: ReportFormValues) => {
    setIsAnalyzing(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 750));
      const analysis = await analyzeIncident({
        description: data.description,
        locationText: data.locationText,
        inputMode: data.inputMode,
        coordinates,
        imageNames: images.map((i) => i.name),
        audioDurationSeconds: recordingSeconds || undefined,
        assessment: {
          isDeteriorating,
          vulnerableGroups,
          lackedEssentials,
          trappedOrInjured,
        },
      });

      addIncidentAndAnalysis(analysis, data.inputMode);
      toast.success("Situation structured with simulated AI.");
      router.push(`/analyze/${analysis.incidentId}`);
    } catch {
      toast.error("Unable to complete analysis. Please try again.");
      setIsAnalyzing(false);
    }
  };

  const onInvalidSubmit = () => {
    const firstError =
      errors.description?.message ??
      errors.locationText?.message ??
      "Please check your input and try again.";
    toast.error(firstError);
  };

  const tabs: Array<{
    id: InputMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "text", label: t.report.textTab, icon: MessageSquareText },
    { id: "image", label: t.report.imageTab, icon: FileImage },
    { id: "voice", label: t.report.voiceTab, icon: Mic },
    { id: "screenshot", label: t.report.screenshotTab, icon: Camera },
  ];

  return (
    <AppShell
      breadcrumbs={[
        { label: t.nav.dashboard, href: "/dashboard" },
        { label: t.report.title },
      ]}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header + Demo Scenario CTA */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#17212F] sm:text-3xl">
              {t.report.title}
            </h1>
            <p className="mt-1 text-sm text-[#667085]">{t.report.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={handleLoadDemoScenario}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#159B91]/40 bg-[#159B91]/10 px-4 py-2.5 text-sm font-semibold text-[#0E746C] hover:bg-[#159B91]/20 transition-colors"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{t.common.tryDemoScenario}</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit(onValidSubmit, onInvalidSubmit)}
          className="rounded-2xl border border-[#E7EAF0] bg-white p-5 sm:p-6 shadow-xs space-y-6"
        >
          {/* Multimodal Tabs */}
          <div
            role="tablist"
            aria-label="Input mode"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl bg-[#F7F8FA] p-1.5 border border-[#E7EAF0]"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                    selected
                      ? "bg-white text-[#193B68] shadow-xs"
                      : "text-[#667085] hover:text-[#17212F]"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab-specific multimodal tools */}
          {activeTab === "image" && (
            <div className="space-y-3">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  handleFiles(e.dataTransfer.files, "image");
                }}
                className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                  dragActive
                    ? "border-[#3678E8] bg-blue-50/40"
                    : "border-[#E7EAF0] bg-[#F7F8FA]"
                }`}
              >
                <Upload
                  className="mx-auto h-7 w-7 text-[#667085]"
                  aria-hidden="true"
                />
                <p className="mt-2 text-sm font-medium text-[#17212F]">
                  Drag and drop scene photos here, or browse files
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  JPEG, PNG, or WebP up to 5 MB each. Previews stay local in your
                  browser.
                </p>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="sr-only"
                  onChange={(e) => handleFiles(e.target.files, "image")}
                />
                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  className="mt-3 rounded-xl border border-[#E7EAF0] bg-white px-4 py-2 text-xs font-semibold text-[#193B68] hover:bg-[#F7F8FA]"
                >
                  Select Images
                </button>
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {images.map((img) => (
                    <div
                      key={img.id}
                      className="relative overflow-hidden rounded-xl border border-[#E7EAF0] bg-[#F7F8FA]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.url}
                        alt={`Uploaded preview ${img.name}`}
                        className="h-28 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removePreview(img.id, "image")}
                        aria-label={`Remove ${img.name}`}
                        className="absolute right-1.5 top-1.5 rounded-full bg-white/90 p-1 text-[#DC4545] shadow-xs hover:bg-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <p className="truncate px-2 py-1 text-[11px] text-[#667085]">
                        {img.name}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "voice" && (
            <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-sm font-semibold text-[#17212F]">
                    Browser Voice Recorder
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Microphone access is only requested when you click Start
                    Recording.
                  </p>
                </div>
                {voiceSupported ? (
                  <div className="flex items-center gap-2">
                    {!isRecording ? (
                      <button
                        type="button"
                        onClick={startRecording}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#193B68] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E52]"
                      >
                        <Mic className="h-3.5 w-3.5" />
                        <span>Start Recording</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopRecording}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#DC4545] px-4 py-2 text-xs font-semibold text-white"
                      >
                        <Square className="h-3.5 w-3.5" />
                        <span>Stop ({recordingSeconds}s)</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-xs font-medium text-[#B54708]">
                    MediaRecorder unavailable in this browser. Type your message
                    below.
                  </span>
                )}
              </div>

              {isRecording && (
                <div className="flex items-center gap-2 text-xs font-medium text-[#DC4545]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DC4545] animate-pulse" />
                  <span>Recording audio... {recordingSeconds}s</span>
                </div>
              )}

              {audioUrl && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E7EAF0] bg-white p-3">
                  <audio controls src={audioUrl} className="h-9 max-w-full" />
                  <button
                    type="button"
                    onClick={deleteRecording}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC4545] hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete Recording</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "screenshot" && (
            <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-sm font-semibold text-[#17212F]">
                    Upload Message or Social Post Screenshot
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Supports WhatsApp, SMS, or public notice screenshots. Text
                    extraction below is a local demo simulation (not live OCR).
                  </p>
                </div>
                <input
                  ref={screenshotInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => handleFiles(e.target.files, "screenshot")}
                />
                <button
                  type="button"
                  onClick={() => screenshotInputRef.current?.click()}
                  className="rounded-xl border border-[#E7EAF0] bg-white px-4 py-2 text-xs font-semibold text-[#193B68] hover:bg-[#F7F8FA]"
                >
                  Upload Screenshot
                </button>
              </div>

              {screenshots.map((shot) => (
                <div
                  key={shot.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#E7EAF0] bg-white p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.url}
                      alt={`Screenshot preview ${shot.name}`}
                      className="h-12 w-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#17212F]">
                        {shot.name}
                      </p>
                      <p className="text-[11px] text-[#159B91]">
                        Simulated extraction applied to description
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removePreview(shot.id, "screenshot")}
                    aria-label={`Remove ${shot.name}`}
                    className="rounded-lg p-1.5 text-[#DC4545] hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Situation Description */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="situation-description"
                className="text-sm font-semibold text-[#17212F]"
              >
                Situation Description (English or हिंदी)
              </label>
              <div className="flex items-center gap-3 text-xs text-[#667085]">
                <span>{description.length} / 2000</span>
                {description.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setDescription("")}
                    className="font-medium text-[#3678E8] hover:underline"
                  >
                    {t.report.clearButton}
                  </button>
                )}
              </div>
            </div>

            <textarea
              id="situation-description"
              rows={5}
              maxLength={2000}
              {...register("description")}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? "description-error" : undefined}
              placeholder={t.report.placeholder}
              className="w-full rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-3.5 text-sm text-[#17212F] placeholder:text-[#667085] focus:border-[#3678E8] focus:bg-white focus:outline-none"
            />
            {errors.description && (
              <p
                id="description-error"
                role="alert"
                className="text-xs font-medium text-[#DC4545]"
              >
                {errors.description.message}
              </p>
            )}
            {transcriptMode === "simulated" && (
              <p className="text-[11px] text-[#667085]">
                Simulated voice transcript inserted (live SpeechRecognition not active).
              </p>
            )}

            {/* Sample Prompts */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-medium text-[#667085]">
                {t.report.examplesLabel}:
              </span>
              {SAMPLE_PROMPTS.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => {
                    setDescription(sample.text);
                    setLocationText(sample.location);
                  }}
                  className="rounded-lg border border-[#E7EAF0] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#193B68] hover:bg-white transition-colors"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label
              htmlFor="location-input"
              className="text-sm font-semibold text-[#17212F]"
            >
              {t.report.locationLabel}
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="location-input"
                type="text"
                {...register("locationText")}
                placeholder={t.report.locationPlaceholder}
                className="flex-1 rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] px-3.5 py-2.5 text-sm text-[#17212F] placeholder:text-[#667085] focus:border-[#3678E8] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleRequestLocation}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E7EAF0] bg-white px-4 py-2.5 text-xs font-semibold text-[#17212F] hover:bg-[#F7F8FA]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#3678E8]" aria-hidden="true" />
                <span>{t.report.useGps}</span>
              </button>
            </div>
            {gpsStatus && (
              <p className="flex items-center gap-1.5 text-xs text-[#667085]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#159B91]" />
                <span>{gpsStatus}</span>
              </p>
            )}
          </div>

          {/* Quick Assessment Questions 2, 3, 4 */}
          <div className="rounded-xl border border-[#E7EAF0] bg-[#F7F8FA] p-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#17212F]">
                  {t.report.qDeteriorating}
                </span>
                <div className="flex gap-2">
                  {(["yes", "no", "unsure"] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setIsDeteriorating(opt)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                        isDeteriorating === opt
                          ? "border-[#193B68] bg-[#193B68] text-white"
                          : "border-[#E7EAF0] bg-white text-[#17212F]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50/60 p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={trappedOrInjured}
                  onChange={(e) => setTrappedOrInjured(e.target.checked)}
                  className="h-4 w-4 rounded border-red-300 text-[#DC4545]"
                />
                <span className="text-xs font-semibold text-[#B42318]">
                  {t.report.qTrappedOrInjured}
                </span>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#17212F]">
                  {t.report.qWhoWithYou}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {VULNERABLE_OPTIONS.map((item) => {
                    const active = vulnerableGroups.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleSelection(item, setVulnerableGroups)}
                        aria-pressed={active}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? "border-[#159B91] bg-[#159B91]/15 text-[#0E746C]"
                            : "border-[#E7EAF0] bg-white text-[#667085]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#17212F]">
                  {t.report.qLackedEssentials}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ESSENTIAL_OPTIONS.map((item) => {
                    const active = lackedEssentials.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleSelection(item, setLackedEssentials)}
                        aria-pressed={active}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          active
                            ? "border-[#3678E8] bg-[#3678E8]/15 text-[#193B68]"
                            : "border-[#E7EAF0] bg-white text-[#667085]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E7EAF0] pt-4">
            <p className="text-xs text-[#667085]">
              Uses deterministic local AI simulation. Do not submit real
              life-threatening emergencies here—call authorized emergency
              services.
            </p>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193B68] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#132E52] disabled:opacity-70 transition-colors shrink-0"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t.report.analyzingText}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>{t.report.analyzeButton}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
