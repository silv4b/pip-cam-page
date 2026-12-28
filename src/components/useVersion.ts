"use client";

import { useState, useEffect } from "react";

interface VersionInfo {
  version: string;
  url: string;
}

const FALLBACK: VersionInfo = {
  version: "2.0.0",
  url: "https://github.com/silv4b/pip-cam/releases/latest",
};

let cachedVersion: VersionInfo | null = null;
let inflightRequest: Promise<VersionInfo> | null = null;

function fetchLatestVersion(): Promise<VersionInfo> {
  if (cachedVersion) return Promise.resolve(cachedVersion);
  if (inflightRequest) return inflightRequest;

  inflightRequest = fetch(
    "https://api.github.com/repos/silv4b/pip-cam/releases/latest"
  )
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      const resolved: VersionInfo = d?.tag_name
        ? {
            version: String(d.tag_name).replace(/^v/i, ""),
            url: d.html_url || FALLBACK.url,
          }
        : FALLBACK;
      cachedVersion = resolved;
      return resolved;
    })
    .catch(() => FALLBACK)
    .finally(() => {
      inflightRequest = null;
    });

  return inflightRequest;
}

export default function useVersion() {
  const [info, setInfo] = useState<VersionInfo>(cachedVersion ?? FALLBACK);

  useEffect(() => {
    let active = true;
    fetchLatestVersion().then((resolved) => {
      if (active) setInfo(resolved);
    });
    return () => {
      active = false;
    };
  }, []);

  return info;
}
