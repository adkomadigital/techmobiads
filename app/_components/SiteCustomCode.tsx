import { Element, type DOMNode, default as parse } from "html-react-parser";
import Script from "next/script";

const referrerPolicies = [
  "no-referrer",
  "no-referrer-when-downgrade",
  "origin",
  "origin-when-cross-origin",
  "same-origin",
  "strict-origin",
  "strict-origin-when-cross-origin",
  "unsafe-url",
] as const;
const fetchPriorities = ["high", "low", "auto"] as const;

export default function SiteCustomCode({
  code,
  placement,
}: {
  code: string;
  placement: "head" | "body";
}) {
  let scriptIndex = 0;
  const strategy = placement === "head" ? "beforeInteractive" : "afterInteractive";
  const snippet = /^\s*</.test(code) ? code : `<script>${code}</script>`;

  return (
    <>
      {parse(snippet, {
        replace(node: DOMNode) {
          if (!(node instanceof Element) || node.name !== "script") return;

          const index = scriptIndex++;
          const scriptContents = node.children
            .map((child) => (child.type === "text" ? child.data : ""))
            .join("");
          const attributes = node.attribs;
          const crossOrigin =
            attributes.crossorigin === "anonymous" ||
            attributes.crossorigin === "use-credentials"
              ? attributes.crossorigin
              : undefined;
          const referrerPolicy = referrerPolicies.find(
            (policy) => policy === attributes.referrerpolicy
          );
          const fetchPriority = fetchPriorities.find(
            (priority) => priority === attributes.fetchpriority
          );

          return (
            <Script
              id={attributes.id || `site-custom-${placement}-${index}`}
              strategy={strategy}
              src={attributes.src}
              type={attributes.type}
              async={"async" in attributes}
              defer={"defer" in attributes}
              noModule={"nomodule" in attributes}
              charSet={attributes.charset}
              nonce={attributes.nonce}
              integrity={attributes.integrity}
              crossOrigin={crossOrigin}
              referrerPolicy={referrerPolicy}
              fetchPriority={fetchPriority}
            >
              {attributes.src ? undefined : scriptContents}
            </Script>
          );
        },
      })}
    </>
  );
}
