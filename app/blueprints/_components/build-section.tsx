'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { CodeTarget, MotionBlueprint } from '../../../lib/blueprints';
import { easeOut } from '../../../lib/motion-timing';
import { HighlightedCode } from '../../_components/highlighted-code';
import { CopyButton } from '../../_components/copy-button';

type ImplementationTab = CodeTarget | 'prompt';

const tabs: { key: ImplementationTab; label: string; filename: string }[] = [
  { key: 'html-css', label: 'HTML + CSS', filename: 'index.html' },
  { key: 'scss', label: 'SCSS', filename: 'blueprint.scss' },
  { key: 'shadcn', label: 'shadcn', filename: 'Blueprint.tsx' },
  { key: 'react-motion', label: 'React', filename: 'Blueprint.tsx' },
  {
    key: 'react-native',
    label: 'React Native',
    filename: 'Blueprint.native.tsx',
  },
  { key: 'prompt', label: 'Prompt', filename: 'prompt.md' },
];

function tabSource(blueprint: MotionBlueprint, tab: ImplementationTab) {
  return tab === 'prompt' ? blueprint.prompt : blueprint.code[tab];
}

export function BuildSection({ blueprint }: { blueprint: MotionBlueprint }) {
  const [tab, setTab] = useState<ImplementationTab>('html-css');
  const reduceMotion = useReducedMotion();
  const source = tabSource(blueprint, tab);
  const activeTab = tabs.find((item) => item.key === tab) ?? tabs[0];

  return (
    <motion.section className="blueprint-build" aria-labelledby="build-heading">
      <div className="section-heading">
        <div>
          <h2 id="build-heading">Build it</h2>
          <p>Choose a target and adapt the source to your interface.</p>
        </div>
        <span>{source.split('\n').length} lines</span>
      </div>

      {tab === 'scss' && (
        <p className="implementation-note">
          Styles only. Use with the markup and event handling in the HTML + CSS
          tab.
        </p>
      )}
      <div className="build-workspace">
        <div
          className="code-tabs"
          role="tablist"
          aria-label="Implementation target"
        >
          {tabs.map((item) => (
            <motion.button
              className="code-tab"
              type="button"
              role="tab"
              id={`tab-${item.key}`}
              aria-controls="blueprint-tab-panel"
              aria-selected={tab === item.key}
              key={item.key}
              whileTap={{ scale: 0.97 }}
              tabIndex={tab === item.key ? 0 : -1}
              onKeyDown={(event) => {
                const index = tabs.findIndex(
                  (candidate) => candidate.key === item.key,
                );
                const next =
                  event.key === 'ArrowRight'
                    ? (index + 1) % tabs.length
                    : event.key === 'ArrowLeft'
                      ? (index - 1 + tabs.length) % tabs.length
                      : event.key === 'Home'
                        ? 0
                        : event.key === 'End'
                          ? tabs.length - 1
                          : -1;
                if (next < 0) return;
                event.preventDefault();
                setTab(tabs[next].key);
                document.getElementById(`tab-${tabs[next].key}`)?.focus();
              }}
              onClick={() => setTab(item.key)}
            >
              <span>{item.label}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            className="build-code-panel"
            id="blueprint-tab-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            key={tab}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.16, ease: easeOut }}
          >
            <div className="code-toolbar">
              <span>
                <i aria-hidden="true" />
                {activeTab.filename}
              </span>
              <CopyButton
                text={source}
                label={tab === 'prompt' ? 'Copy prompt' : 'Copy code'}
              />
            </div>
            <pre className="code-block">
              <code>
                <HighlightedCode source={source} />
              </code>
            </pre>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
