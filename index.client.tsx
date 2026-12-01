import type { PluginClientContext } from "@getpaseo/plugin/client";
import { SideChatPanel } from "./client/side-chat-panel";
import { installSelectionBar } from "./client/web";
import { createAnnotationPreferences } from "./client/annotation-preferences";
import { installAnnotationSettings } from "./client/annotation-settings";
import { sharedSettingsLanguage, type SettingsLocale } from "./client/settings-language";
import { annotationCopy } from "./client/copy";
import { installPluginCardName } from "./client/plugin-card-name";

export default function contribute(client: PluginClientContext) {
  const language = sharedSettingsLanguage();
  const preferences = createAnnotationPreferences(client, language);
  const removeSettings = installAnnotationSettings(client, preferences, language);
  const registerPanel = (locale: SettingsLocale) => client.addWorkspacePanel({
    id: "side-chat",
    title: annotationCopy[locale].side.sideChatPanelTitle,
    icon: "MessagesSquare",
    context: "agent",
    locations: ["explorer", "workspace"],
    Component: SideChatPanel,
  });
  let removePanel = registerPanel(language.getSnapshot());
  const unsubscribeLanguage = language.subscribe(() => {
    removePanel();
    removePanel = registerPanel(language.getSnapshot());
  });
  const removeBar = installSelectionBar(client, preferences, language);
  const removeCardName = installPluginCardName();
  return () => {
    unsubscribeLanguage();
    removeCardName();
    removeBar();
    removePanel(); removeSettings(); preferences.dispose();
  };
}
