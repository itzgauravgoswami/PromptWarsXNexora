"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { STORAGE_KEYS } from "@/config/constants";
import { TRANSLATIONS, type TranslationDictionary } from "@/config/i18n";
import {
  DEFAULT_PREFERENCES,
  INITIAL_ANALYSES,
  INITIAL_INCIDENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  INITIAL_RESOURCES,
} from "@/data/mock-data";
import { loadFromStorage, removeFromStorage, saveToStorage } from "@/lib/storage";
import { preferencesSchema } from "@/lib/validation";
import { generateStructuredReport } from "@/services/mock-ai";
import type {
  Incident,
  IncidentAnalysis,
  IncidentStatus,
  LanguageCode,
  NotificationItem,
  Resource,
  StructuredReport,
  UrgencyLevel,
  UserPreferences,
} from "@/types";

interface LifeBridgeContextValue {
  hydrated: boolean;
  incidents: Incident[];
  analyses: Record<string, IncidentAnalysis>;
  reports: StructuredReport[];
  resources: Resource[];
  notifications: NotificationItem[];
  preferences: UserPreferences;
  t: TranslationDictionary;
  addIncidentAndAnalysis: (
    analysis: IncidentAnalysis,
    inputMode: Incident["inputMode"]
  ) => void;
  updateIncidentStatus: (id: string, status: IncidentStatus) => void;
  updateIncidentUrgency: (id: string, urgency: UrgencyLevel) => void;
  updateIncidentNotes: (id: string, notes: string, isVerified?: boolean) => void;
  toggleActionCompletion: (incidentId: string, actionId: string) => void;
  verifyAnalysis: (
    incidentId: string,
    isVerified: boolean,
    reviewerNotes: string
  ) => void;
  saveReportFromAnalysis: (analysis: IncidentAnalysis) => StructuredReport;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  setLanguage: (lang: LanguageCode) => void;
  resetDemoData: () => void;
}

const LifeBridgeContext = createContext<LifeBridgeContextValue | null>(null);

export function LifeBridgeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hydrated, setHydrated] = useState(false);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [analyses, setAnalyses] =
    useState<Record<string, IncidentAnalysis>>(INITIAL_ANALYSES);
  const [reports, setReports] = useState<StructuredReport[]>(INITIAL_REPORTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [preferences, setPreferences] =
    useState<UserPreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setIncidents(loadFromStorage(STORAGE_KEYS.INCIDENTS, INITIAL_INCIDENTS));
      setAnalyses(loadFromStorage(STORAGE_KEYS.ANALYSES, INITIAL_ANALYSES));
      setReports(loadFromStorage(STORAGE_KEYS.REPORTS, INITIAL_REPORTS));
      setNotifications(
        loadFromStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
      );
      setPreferences(
        loadFromStorage(
          STORAGE_KEYS.PREFERENCES,
          DEFAULT_PREFERENCES,
          preferencesSchema
        )
      );
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage(STORAGE_KEYS.INCIDENTS, incidents);
  }, [hydrated, incidents]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage(STORAGE_KEYS.ANALYSES, analyses);
  }, [hydrated, analyses]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage(STORAGE_KEYS.REPORTS, reports);
  }, [hydrated, reports]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
  }, [hydrated, notifications]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage(STORAGE_KEYS.PREFERENCES, preferences);
    if (typeof document !== "undefined") {
      document.documentElement.lang = preferences.language;
    }
  }, [hydrated, preferences]);

  const addIncidentAndAnalysis = useCallback(
    (analysis: IncidentAnalysis, inputMode: Incident["inputMode"]) => {
      const newIncident: Incident = {
        id: analysis.incidentId,
        title: analysis.title,
        description: analysis.originalDescription,
        category: analysis.category,
        urgency: analysis.urgency,
        status: analysis.urgency === "Critical" ? "Action Required" : "New",
        location: analysis.location,
        reportedAt: analysis.generatedAt,
        inputMode,
        language: analysis.language,
        reviewerNotes: analysis.reviewerNotes,
        isVerified: analysis.isVerified,
        analysisId: analysis.incidentId,
      };

      setIncidents((prev) => {
        const filtered = prev.filter((item) => item.id !== newIncident.id);
        return [newIncident, ...filtered];
      });

      setAnalyses((prev) => ({
        ...prev,
        [analysis.incidentId]: analysis,
      }));

      setNotifications((prev) => [
        {
          id: `NOTIF-${Date.now()}`,
          title: `New ${analysis.urgency} ${analysis.category} Report`,
          message: `${analysis.incidentId}: ${analysis.title}`,
          urgency: analysis.urgency,
          timestamp: analysis.generatedAt,
          read: false,
          incidentId: analysis.incidentId,
        },
        ...prev,
      ]);
    },
    []
  );

  const updateIncidentStatus = useCallback(
    (id: string, status: IncidentStatus) => {
      setIncidents((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    },
    []
  );

  const updateIncidentUrgency = useCallback(
    (id: string, urgency: UrgencyLevel) => {
      setIncidents((prev) =>
        prev.map((item) => (item.id === id ? { ...item, urgency } : item))
      );
      setAnalyses((prev) => {
        const existing = prev[id];
        if (!existing) return prev;
        return { ...prev, [id]: { ...existing, urgency } };
      });
    },
    []
  );

  const updateIncidentNotes = useCallback(
    (id: string, notes: string, isVerified?: boolean) => {
      setIncidents((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                reviewerNotes: notes,
                isVerified: isVerified ?? item.isVerified,
              }
            : item
        )
      );
    },
    []
  );

  const toggleActionCompletion = useCallback(
    (incidentId: string, actionId: string) => {
      setAnalyses((prev) => {
        const current = prev[incidentId];
        if (!current) return prev;
        return {
          ...prev,
          [incidentId]: {
            ...current,
            recommendedActions: current.recommendedActions.map((act) =>
              act.id === actionId
                ? { ...act, completed: !act.completed }
                : act
            ),
          },
        };
      });
    },
    []
  );

  const verifyAnalysis = useCallback(
    (incidentId: string, isVerified: boolean, reviewerNotes: string) => {
      setAnalyses((prev) => {
        const current = prev[incidentId];
        if (!current) return prev;
        return {
          ...prev,
          [incidentId]: {
            ...current,
            isVerified,
            reviewerNotes,
            recommendedActions: current.recommendedActions.map((act) => ({
              ...act,
              verificationStatus: isVerified
                ? "Human Verified"
                : "Preliminary AI Suggestion",
            })),
          },
        };
      });
      setIncidents((prev) =>
        prev.map((item) =>
          item.id === incidentId
            ? { ...item, isVerified, reviewerNotes }
            : item
        )
      );
    },
    []
  );

  const saveReportFromAnalysis = useCallback((analysis: IncidentAnalysis) => {
    const report = generateStructuredReport(analysis);
    setReports((prev) => {
      const filtered = prev.filter((r) => r.incidentId !== report.incidentId);
      return [report, ...filtered];
    });
    return report;
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...patch }));
  }, []);

  const setLanguage = useCallback((language: LanguageCode) => {
    setPreferences((prev) => ({ ...prev, language }));
  }, []);

  const resetDemoData = useCallback(() => {
    Object.values(STORAGE_KEYS).forEach((key) => removeFromStorage(key));
    setIncidents(INITIAL_INCIDENTS);
    setAnalyses(INITIAL_ANALYSES);
    setReports(INITIAL_REPORTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setPreferences(DEFAULT_PREFERENCES);
  }, []);

  const value = useMemo<LifeBridgeContextValue>(
    () => ({
      hydrated,
      incidents,
      analyses,
      reports,
      resources: INITIAL_RESOURCES,
      notifications,
      preferences,
      t: TRANSLATIONS[preferences.language],
      addIncidentAndAnalysis,
      updateIncidentStatus,
      updateIncidentUrgency,
      updateIncidentNotes,
      toggleActionCompletion,
      verifyAnalysis,
      saveReportFromAnalysis,
      markNotificationRead,
      markAllNotificationsRead,
      updatePreferences,
      setLanguage,
      resetDemoData,
    }),
    [
      hydrated,
      incidents,
      analyses,
      reports,
      notifications,
      preferences,
      addIncidentAndAnalysis,
      updateIncidentStatus,
      updateIncidentUrgency,
      updateIncidentNotes,
      toggleActionCompletion,
      verifyAnalysis,
      saveReportFromAnalysis,
      markNotificationRead,
      markAllNotificationsRead,
      updatePreferences,
      setLanguage,
      resetDemoData,
    ]
  );

  return (
    <LifeBridgeContext.Provider value={value}>
      {children}
    </LifeBridgeContext.Provider>
  );
}

export function useLifeBridge(): LifeBridgeContextValue {
  const ctx = useContext(LifeBridgeContext);
  if (!ctx) {
    throw new Error("useLifeBridge must be used within a LifeBridgeProvider");
  }
  return ctx;
}
