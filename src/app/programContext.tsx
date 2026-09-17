import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import wrapPrograms from "./data/wrapPrograms.json";

export type WrapProgram = {
  advertiserId: number;
  advertiserName: string;
  programId: number;
  programName: string;
  campaignCount: number;
  completedCount: number;
};

const PROGRAMS = wrapPrograms.programs as WrapProgram[];

const STORAGE_KEY = "datalab-selected-program-id";
const DEFAULT_PROGRAM_ID = 24470; // Preply — matches wrap demo selection

type ProgramContextValue = {
  programs: WrapProgram[];
  selectedProgramId: number;
  selectedProgram: WrapProgram;
  setSelectedProgramId: (programId: number) => void;
};

const ProgramContext = createContext<ProgramContextValue | null>(null);

function readStoredProgramId(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRAM_ID;
    const id = Number(raw);
    if (PROGRAMS.some((p) => p.programId === id)) return id;
  } catch {
    /* ignore */
  }
  return DEFAULT_PROGRAM_ID;
}

export function ProgramProvider({ children }: { children: ReactNode }) {
  const [selectedProgramId, setSelectedProgramIdState] = useState(DEFAULT_PROGRAM_ID);

  useEffect(() => {
    setSelectedProgramIdState(readStoredProgramId());
  }, []);

  const setSelectedProgramId = useCallback((programId: number) => {
    setSelectedProgramIdState(programId);
    try {
      localStorage.setItem(STORAGE_KEY, String(programId));
    } catch {
      /* ignore */
    }
  }, []);

  const selectedProgram =
    PROGRAMS.find((p) => p.programId === selectedProgramId) ?? PROGRAMS[0];

  const value = useMemo(
    () => ({
      programs: PROGRAMS,
      selectedProgramId: selectedProgram.programId,
      selectedProgram,
      setSelectedProgramId,
    }),
    [selectedProgram, setSelectedProgramId],
  );

  return <ProgramContext.Provider value={value}>{children}</ProgramContext.Provider>;
}

export function useProgram() {
  const ctx = useContext(ProgramContext);
  if (!ctx) throw new Error("useProgram must be used within ProgramProvider");
  return ctx;
}

export function getWrapPrograms() {
  return PROGRAMS;
}
