"use server";

import { updateTag } from "next/cache";
import { SITE_SETTINGS_CACHE_TAG } from "@/src/server/config/site-settings";
import { requireAdminSession } from "@/src/server/utils/admin-session";

export async function refreshSiteSettings() {
  await requireAdminSession();
  updateTag(SITE_SETTINGS_CACHE_TAG);
}
