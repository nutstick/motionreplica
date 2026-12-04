import { createHash } from "node:crypto";
import { blueprints } from "../lib/blueprints";
import { previewCanvasSize, previewDocument } from "../lib/preview-document";
import type { MotionTake, MotionTrack } from "../lib/motion-take";

// Uses the same local browser CLI as the UI checks. Only this generation step
// discovers animation effects; the shipped inspector reads the saved data.
// Run with the dev server available at MOTION_PREVIEW_URL (default localhost).
const session = "motion-generator";
async function browser(args: string[], input?: string) {
  const child = Bun.spawn(["agent-browser", "--session", session, ...args], {
    stdin: input ? new Blob([input]) : "ignore",
    stdout: "pipe",
    stderr: "pipe",
  });
  const output = await new Response(child.stdout).text();
  const error = await new Response(child.stderr).text();
  if (await child.exited) throw new Error(error || output);
  return output;
}

async function record({
  source,
  slug,
  width,
  height,
}: {
  source: string;
  slug: string;
  width: number;
  height: number;
}) {
  const iframe = document.createElement("iframe");
  iframe.style.cssText = `width:${width}px;height:${height}px;position:fixed;left:0;top:0;z-index:99999;background:white`;
  const ready = new Promise<void>((resolve) => {
    iframe.onload = () => resolve();
  });
  iframe.srcdoc = source;
  document.body.append(iframe);
  await ready;
  const doc = iframe.contentDocument!;
  const win = iframe.contentWindow! as Window & typeof globalThis;
  const wait = () =>
    new Promise<void>((resolve) => win.requestAnimationFrame(() => resolve()));
  try {
    await wait();
    await wait();
    const initial = new Set(doc.querySelectorAll("*"));
    const captured = new Set<Animation>(doc.getAnimations());
    // Capture short WAAPI effects at creation, before they finish or detach.
    const animate = win.Element.prototype.animate;
    win.Element.prototype.animate = function (
      ...args: Parameters<Element["animate"]>
    ) {
      const animation = animate.apply(this, args);
      captured.add(animation);
      return animation;
    };
    const query = (selector: string) => {
      const element = doc.querySelector<HTMLElement>(selector);
      if (!element) throw new Error(`${slug}: missing trigger ${selector}`);
      return element;
    };
    const key = (selector: string) =>
      query(selector).dispatchEvent(
        new win.KeyboardEvent("keydown", { key: " ", bubbles: true }),
      );
    const click = (selector = "button") => query(selector).click();
    if (["sideways-headline", "quiet-loader"].includes(slug)) {
      // These examples animate on load.
    } else if (
      ["magnetic-editorial", "magnetic-cta", "cursor-magnet-label"].includes(
        slug,
      )
    ) {
      const region = query(".magnet-region");
      const bounds = region.getBoundingClientRect();
      region.dispatchEvent(
        new win.PointerEvent("pointermove", {
          pointerType: "mouse",
          clientX: bounds.right,
          clientY: bounds.top,
          bubbles: true,
        }),
      );
    } else if (slug === "luminous-prompt-sheet") {
      click('.yps-pill[data-sheet="trading"]');
    } else if (slug === "lift-to-pay") {
      click(".ltp-knob");
    } else if (slug === "frosted-glass-sound-modal") {
      click(".glass-close");
    } else if (slug === "sidebar-active-state") {
      query(".sidebar-row:nth-of-type(2)").focus();
    } else if (slug === "hover-underline-travel") {
      query(".travel-link").focus();
    } else if (slug === "input-focus-ring") {
      query("input").focus();
    } else if (slug === "button-press-and-release") {
      const rule = [...doc.styleSheets]
        .flatMap((sheet) => [...sheet.cssRules])
        .find(
          (rule) =>
            rule instanceof win.CSSStyleRule &&
            rule.selectorText === ".press-button:active",
        ) as CSSStyleRule;
      query(".press-button").style.cssText = rule.style.cssText;
    } else if (slug === "drag-handle-pickup") {
      key(".pickup-handle");
    } else if (slug.includes("hold") || slug === "long-press-radial-progress") {
      key(".hold-action");
    } else if (slug === "drag-and-drop-landing-zone") {
      const dataTransfer = new win.DataTransfer();
      dataTransfer.setData("application/x-motion-item", "sample");
      query(".drop-zone").dispatchEvent(
        new win.DragEvent("dragover", {
          bubbles: true,
          cancelable: true,
          dataTransfer,
        }),
      );
    } else if (slug === "swipe-action-reveal") {
      click(".swipe-row button");
    } else if (slug === "copy-confirmation") {
      // Exercise only the authored visual state; never write to the clipboard.
      query(".copy-button").dataset.copied = "true";
    } else if (
      ["morphing-tabs", "segmented-control-indicator"].includes(slug)
    ) {
      click("#project-tab-1");
    } else if (slug === "inline-validation-shake") {
      query("form").dispatchEvent(
        new win.Event("submit", { bubbles: true, cancelable: true }),
      );
    } else {
      click();
    }
    // Flush CSS transitions before their first frame; no time sampling required.
    for (const animation of doc.getAnimations()) captured.add(animation);
    await wait();
    for (const animation of doc.getAnimations()) captured.add(animation);
    function selector(target: Element): string {
      if (target.tagName === "MAIN") return "main";
      const parent = target.parentElement;
      if (!parent) throw new Error(`${slug}: detached target`);
      const index =
        [...parent.children]
          .filter((child) => child.tagName === target.tagName)
          .indexOf(target) + 1;
      return `${selector(parent)} > ${target.tagName.toLowerCase()}:nth-of-type(${index})`;
    }
    const colorTokens = [
      "--stage-bg",
      "--stage-ink",
      "--stage-link",
      "--stage-brand",
      "--stage-muted",
    ];
    const probe = doc.createElement("span");
    doc.body.append(probe);
    const canvas = doc.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true })!;
    const colorKey = (color: string) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data].join(",");
    };
    const colors = colorTokens.map((token) => {
      probe.style.color = `var(${token})`;
      return [
        colorKey(win.getComputedStyle(probe).color),
        `var(${token})`,
      ] as const;
    });
    probe.remove();
    const tracks: MotionTrack[] = [];
    for (const animation of captured) {
      const effect = animation.effect as KeyframeEffect | null;
      const target = effect?.target;
      if (!effect || !target || !target.closest("main")) continue;
      const timing = effect.getTiming();
      const duration =
        Number(timing.duration) * (slug === "button-press-and-release" ? 2 : 1);
      if (!Number.isFinite(duration) || duration <= 0) continue;
      const frames = effect.getKeyframes().map((frame) =>
        Object.fromEntries(
          Object.entries(frame)
            .filter(([key]) => key !== "computedOffset")
            .map(([key, value]) => {
              if (key === "offset" && value === null)
                value = frame.computedOffset;
              if (
                typeof value === "string" &&
                /color|^(fill|stroke)$/i.test(key)
              ) {
                const keyColor = colorKey(value);
                if (slug === "sidebar-active-state") {
                  const style = win.getComputedStyle(target);
                  const token = ["--section-color", "--sidebar-muted", "--sidebar-accent"].find(name => {
                    const color = style.getPropertyValue(name).trim();
                    return color && colorKey(color) === keyColor;
                  });
                  if (token) return [key, `var(${token})`];
                }
                const token = colors.find(([color]) => color === keyColor);
                if (token) value = token[1];
              }
              return [key, value];
            }),
        ),
      );
      if (slug === "button-press-and-release" && frames.length === 2) {
        frames[0] = { ...frames[0], offset: 0, easing: "ease-out" };
        frames[1] = { ...frames[1], offset: 0.5, easing: "ease-out" };
        frames.push({ ...frames[0], offset: 1 });
      }
      const properties = [
        ...new Set(
          frames.flatMap((frame) =>
            Object.keys(frame).filter(
              (key) => !["offset", "easing", "composite"].includes(key),
            ),
          ),
        ),
      ];
      const name =
        [...target.classList].find((name) => !name.startsWith("is-")) ??
        target.tagName.toLowerCase();
      const names: Record<string, string> = {
        toggle__thumb: "Thumb",
        toggle__track: "Track",
        "demo-tab-indicator": "Selection indicator",
        "headline-track": "Headline",
        "hold-meter": "Hold progress",
        "yps-scrim": "Portfolio scrim",
        "yps-sheet": "Prompt sheet",
        "yps-aura": "Ambient radial glow",
        "yps-hero": "Hero mascot emblem",
        "yps-sat-1": "Orbit badge (top-left)",
        "yps-sat-2": "Orbit badge (mid-left)",
        "yps-sat-3": "Orbit badge (top-right)",
        "yps-sat-4": "Orbit badge (bottom-right)",
        "yps-title": "Heading blur reveal",
        "yps-sub": "Subtitle blur reveal",
        "yps-cta": "Primary pill CTA",
        "ltp-knob": "Lift knob → orb → check",
        "ltp-aurora": "Rising aurora",
        "ltp-rest-header": "Rest amount header",
        "ltp-chevrons": "Lift chevrons",
        "ltp-arrow": "Arrow icon",
        "ltp-orb-halo": "Orb halo glow",
        "ltp-hint-lift": "Lift hint",
        "ltp-hint-release": "Release hint",
        "ltp-word": "Sending word",
        "ltp-sending-sub": "Sending subtitle",
        "ltp-wave-top": "Edge glow (top)",
        "ltp-wave-sides": "Edge glow (sides)",
        "ltp-wave-bottom": "Edge glow (bottom)",
        "ltp-check-path": "Checkmark stroke",
        "ltp-paid-amount": "Receipt amount",
        "ltp-paid-to": "Recipient receipt",
        "ltp-paid-date": "Timestamp",
        "ltp-done": "Done pill",
      };
      tracks.push({
        id: tracks.length,
        selector: selector(target),
        element: names[name] ?? name.replaceAll(/[_-]+/g, " "),
        properties,
        duration,
        delay: Math.max(0, timing.delay ?? 0),
        offset: 0,
        easing:
          timing.easing && timing.easing !== "linear"
            ? timing.easing
            : String(
                frames.find(
                  (frame) => frame.easing && frame.easing !== "linear",
                )?.easing ?? "linear",
              ),
        effectEasing:
          slug === "button-press-and-release"
            ? "linear"
            : (timing.easing ?? "linear"),
        frames,
        pseudoElement: effect.pseudoElement,
        loop: timing.iterations === Infinity,
        ...(target.children.length === 0 && target.textContent?.trim()
          ? { textContent: target.textContent }
          : {}),
        ...(!initial.has(target)
          ? {
              create: {
                parent: selector(target.parentElement!),
                html: target.outerHTML,
              },
            }
          : {}),
      });
    }
    if (!tracks.length) throw new Error(`${slug}: no tracks recorded`);
    return tracks;
  } finally {
    iframe.remove();
  }
}

const requestedSlug = process.env.MOTION_BLUEPRINT_SLUG;
const targets = requestedSlug
  ? blueprints.filter((item) => item.slug === requestedSlug)
  : blueprints;
if (!targets.length) throw new Error(`Unknown blueprint: ${requestedSlug}`);
const output: Record<string, MotionTake> = requestedSlug
  ? await Bun.file("lib/generated/motion-takes.json").json()
  : {};
await browser([
  "open",
  process.env.MOTION_PREVIEW_URL ?? "http://localhost:3000",
]);
try {
  for (const blueprint of targets) {
    const source = previewDocument(blueprint.code["html-css"]);
    const result = await browser(
      ["eval", "--stdin"],
      `(${record.toString()})(${JSON.stringify({ source, slug: blueprint.slug, ...previewCanvasSize(blueprint.preview) })})`,
    );
    const tracks = JSON.parse(result) as MotionTrack[];
    output[blueprint.slug] = {
      sourceHash: createHash("sha256").update(source).digest("hex"),
      tracks,
    };
    console.log(`${blueprint.slug}: ${tracks.length} tracks`);
  }
  await Bun.write(
    "lib/generated/motion-takes.json",
    JSON.stringify(output, null, 2) + "\n",
  );
} finally {
  await browser(["close"]);
}
