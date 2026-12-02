import type { BbPluginApi } from "@get-bb/plugin-sdk";

const SLOT_KEY = "compact-nav/icons";

export default function compactNav(bb: BbPluginApi) {
  bb.onInstall(async () => {
    // The header is the navigation's headerComponent now, so one preference
    // turns both on (sidebar.headerProvider no longer exists).
    const { preferences } = await bb.sdk.system.uiPreferences.list();
    await bb.sdk.system.uiPreferences.set({
      key: "sidebar.navigationProvider",
      value: SLOT_KEY,
      expectedRevision: preferences["sidebar.navigationProvider"].revision,
    });
  });
}
