"use client";

import { useEffect, useState, useMemo } from "react";
import { useExperiment } from "@/hooks/use-experiment";
import { SNIPPETS, EXPOSURE_TIMES } from "@/lib/constants";
import ReactDiffViewer, { DiffMethod } from "react-diff-viewer-continued";
import Prism from "prismjs";

import "prismjs/themes/prism.css";
import "prismjs/components/prism-javascript";

const BG = "#ffffff";
const GUTTER_BG = "#f8f9fa";
const DIVIDER_COLOR = "#d1d5db";
const GUTTER_TEXT = "#303843";
const WORD_ADDED = "#d4f5e2";
const WORD_REMOVED = "#fde0e0";

export function FlashPage() {
  const { setPhase, currentTrialIndex, isPractice, randomizedOrder } = useExperiment();
  const [isVisible, setIsVisible] = useState(false);
  const isDiffTrial = !isPractice && currentTrialIndex >= 4;
  // const isDiffTrial = true;

  const snippetData = useMemo(() => {
    if (isPractice) return SNIPPETS[0];
    const snippetIdx = randomizedOrder[currentTrialIndex % 4];
    return SNIPPETS[snippetIdx];
  }, [isPractice, currentTrialIndex, randomizedOrder]);

  const duration = useMemo(() => {
    if (isPractice) return 1000;
    return EXPOSURE_TIMES[currentTrialIndex % 4];
  }, [isPractice, currentTrialIndex]);

  const syntaxHighlight = useMemo(() => (str: string) => {
    if (!str) return <span />;
    return (
      <span
        dangerouslySetInnerHTML={{
          __html: Prism.highlight(str, Prism.languages.javascript, "javascript"),
        }}
      />
    );
  }, []);

  useEffect(() => {
    setIsVisible(false);
    const prepareTimer = setTimeout(() => {
      setIsVisible(true);
      if (duration !== null) {
        const flashTimer = setTimeout(() => {
          setIsVisible(false);
          setTimeout(() => setPhase("QUESTIONS"), 250);
        }, duration);
        return () => clearTimeout(flashTimer);
      }
    }, 600);
    return () => clearTimeout(prepareTimer);
  }, [currentTrialIndex, duration, setPhase]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-slate-50 p-4">

      <style>{`
        .diff-wrap table {
          border-collapse: collapse;
          width: 100%;
        }
        .diff-wrap table tr td:nth-child(4) {
          border-left: 1px solid ${DIVIDER_COLOR} !important;
        }
        .diff-wrap table tr td {
          background-color: transparent !important;
        }
        .diff-wrap table tr td:nth-child(1),
        .diff-wrap table tr td:nth-child(2),
        .diff-wrap table tr td:nth-child(4),
        .diff-wrap table tr td:nth-child(5) {
          background-color: ${GUTTER_BG} !important;
        }
        .diff-wrap table tr td:nth-child(1),
        .diff-wrap table tr td:nth-child(4) {
          padding-left: 12px !important;
          padding-right: 6px !important;
        }
        .diff-wrap table tr td:nth-child(2),
        .diff-wrap table tr td:nth-child(5) {
          padding-left: 6px !important;
          padding-right: 10px !important;
        }
        .diff-wrap table tr td:nth-child(3),
        .diff-wrap table tr td:nth-child(6) {
          padding-left: 20px !important;
        }
      `}</style>

      <div
        className="diff-wrap w-full max-w-9xl rounded-lg overflow-hidden shadow-sm flex items-start"
        style={{ border: `1px solid ${DIVIDER_COLOR}`, background: BG }}
      >
        <div className={`w-full transition-opacity duration-0 ${isVisible ? "opacity-100" : "opacity-0"}`}>

          {isDiffTrial ? (
            /* PHASE 2: LIGHT SPLIT DIFF VIEW */
            <ReactDiffViewer
              oldValue={snippetData?.original || ""}
              newValue={snippetData?.modified || ""}
              splitView={true}
              compareMethod={DiffMethod.WORDS}
              renderContent={syntaxHighlight}
              hideLineNumbers={false}
              useDarkTheme={false}
              styles={{
                variables: {
                  light: {
                    diffViewerBackground: BG,
                    diffViewerColor: "#27272a",
                    addedBackground: "transparent",
                    removedBackground: "transparent",
                    addedColor: "#27272a",
                    removedColor: "#27272a",
                    wordAddedBackground: WORD_ADDED,
                    wordRemovedBackground: WORD_REMOVED,
                    gutterBackground: GUTTER_BG,
                    addedGutterBackground: GUTTER_BG,
                    removedGutterBackground: GUTTER_BG,
                    gutterColor: GUTTER_TEXT,
                    addedGutterColor: GUTTER_TEXT,
                    removedGutterColor: GUTTER_TEXT,
                    highlightBackground: "transparent",
                    highlightGutterBackground: GUTTER_BG,
                    codeFoldBackground: BG,
                    emptyLineBackground: BG,
                  },
                },
                diffContainer: { width: "100%" },
                titleBlock: { display: "none" },
                codeFold: { display: "none" },
                codeFoldGutter: { display: "none" },
                gutter: {
                  minWidth: "40px",
                  padding: "0 10px",
                  textAlign: "right",
                  userSelect: "none",
                  fontSize: "14px",
                  color: GUTTER_TEXT,
                },
                content: {
                  width: "50%",
                  padding: "2px 32px",
                },
                marker: {
                width: "25px",         
                fontSize: "18px",      
                padding: "0 5px",      
              },
                contentText: {
                  fontSize: "16px",
                  lineHeight: "22px",
                  fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
                  color: "#27272a",
                },
              }}
            />
          ) : (
            /* PHASE 1: SINGLE SNIPPET VIEW */
            <div className="p-8 w-full flex items-center justify-center">
              <pre className="m-0">
                <code
                  style={{
                    fontSize: "14px",
                    lineHeight: "28px",
                    fontFamily: "'Fira Code', 'Cascadia Code', Consolas, monospace",
                    color: "#27272a",
                  }}
                >
                  {syntaxHighlight(snippetData?.original || "")}
                </code>
              </pre>
            </div>
          )}

        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-6">
        {duration === null && isVisible && (
          <button
            onClick={() => setPhase("QUESTIONS")}
            className="px-8 py-2 border-2 border-slate-900 text-slate-900 text-xl font-bold hover:bg-slate-900 hover:text-white transition-all"
          >
            {isPractice ? "CONTINUE" : "DONE REVIEWING"}
          </button>
        )}
        {!isPractice && (
          <div className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
            Trial {currentTrialIndex + 1} / 8
          </div>
        )}
      </div>
    </div>
  );
}