import type { SettingsLocale } from "./settings-language";
import type { AnnotationKind } from "../shared/preferences";

export interface Copy {
  composer: {
    pluginClosed: string;
    locationUnavailable: string;
    draftNotReadyComment: string;
    commentDraftUnconfirmed: (error: string) => string;
    savingComment: string;
    saved: string;
    retryDelete: string;
    retrySave: string;
    deletingAnnotation: string;
    deleteUnconfirmed: string;
    saveUnconfirmed: (error: string) => string;
    draftNotReadyDelete: string;
    finishComment: string;
    deleteAnnotation: string;
    cancel: string;
    save: string;
    quotedCommentDialog: string;
    addCommentPlaceholder: string;
    addCommentAria: string;
    annotationCount: (count: number) => string;
    edit: string;
    remove: string;
    terminalBufferTitle: (startLine: number, endLine: number | null) => string;
    revealSource: string;
    editQuoteAria: (quoteNumber: number) => string;
    removeQuoteAria: (quoteNumber: number) => string;
    quoteAnnotationsDialog: string;
    closePreview: string;
    sourceOffscreen: string;
    viewAnnotationsAria: (title: string) => string;
    draftPluginClosed: string;
    sourceOrReceiverSwitched: string;
    composerUnresolved: string;
    selectionReceiverTaken: string;
    sourceOrReceiverChanged: string;
    sourceForeignHost: string;
  };
  status: {
    composerLocked: string;
    receiverIdentityChanged: string;
    persistUnconfirmedRetry: string;
    sessionSwitchedConfirm: string;
    sessionSwitchedNotWritten: string;
    quoteSaveUnconfirmed: string;
    quoteKeptInDraft: string;
    quoteDraftFlushUnconfirmed: string;
    commentNotSaved: string;
    quoteGoneCommentUnwritten: string;
    receiverSwitchedComment: string;
    commentUnconfirmed: string;
    commentUnconfirmedError: (error: string) => string;
    contractAmbiguous: (moduleName: string) => string;
    draftSchemaChanged: string;
    commentNotPreserved: string;
    quoteNotPreserved: string;
    draftCannotPreserve: string;
    draftPluginClosed: string;
    draftApiNotFound: string;
    commentFormatUnsafe: string;
    locatorTooLong: string;
    fingerprintUnavailable: string;
    preferenceReadError: (error: string) => string;
    preferenceLoading: string;
    preferenceDisabled: (kindLabel: string) => string;
    preferenceChanging: string;
  };
  source: {
    sourceFiberUnverifiable: string;
    sourceFiberTooDeep: string;
    sourceFiberTooMany: string;
    sourceHookStateAbnormal: string;
    sourceForeignHost: string;
    sourceForeignWorkspace: string;
    sourceTabUnconfirmed: string;
    sourceTabAmbiguous: string;
    sourceTabSwitched: string;
    fileTabUnverifiable: string;
    multiRangeUnsupported: string;
    fileChangedReveal: string;
    markdownChangedReveal: string;
    markdownOffscreen: string;
    terminalApiAmbiguous: string;
    terminalSessionUnverifiable: string;
    terminalSessionChanged: string;
    terminalTabSwitched: string;
    terminalSwitching: string;
    terminalForeignWorkspace: string;
    terminalSelectionTooLong: string;
    terminalBufferChanged: string;
    terminalVerifyFailed: string;
    diffCanvasChanged: string;
    diffModelAmbiguous: string;
    diffCrossFileUnsupported: string;
    diffSelectionChanged: string;
    diffContiguousRequired: string;
    diffTextContractChanged: string;
    diffBothSidesUnsupported: string;
    diffFileAmbiguous: string;
    diffHeaderCodeRejected: string;
    diffDiscontiguousUnsupported: string;
    diffCommitUnverifiable: string;
    diffCompareUnverifiable: string;
    diffCompareChanged: string;
    diffCompareApiChanged: string;
    diffCompareAmbiguous: string;
    returnToWorkspace: string;
    terminalUnavailable: string;
    workspaceSwitched: string;
    sourcePathUnverifiable: string;
    diffOpenedNoLine: string;
    fileOpenedUnverified: string;
    tabOpenFailed: string;
    sourceContractAmbiguous: (moduleName: string) => string;
    pluginClosed: string;
    sourceApiNotFound: string;
  };
  sent: {
    sentAnnotations: string;
    annotationsHeader: string;
    annotationsPending: string;
    annotationCount: (count: number) => string;
    copyAll: string;
    copyUnavailable: string;
    copied: string;
    copyFailed: string;
  };
  side: {
    sideChatTitleFallback: string;
    thinking: string;
    openAsTabAria: string;
    openAsTab: string;
    loadingTurns: string;
    followUpPlaceholder: string;
    sendAria: string;
    send: string;
    mainChatUnavailable: string;
    mainChatNoWorkspace: string;
    sideChatTitle: (label: string) => string;
    sideChatPanelTitle: string;
  };
  kinds: Record<AnnotationKind, string>;
}

export const annotationCopy: Record<SettingsLocale, Copy> = {
  en: {
    composer: {
      pluginClosed: "Annotation plugin is disabled.",
      locationUnavailable: "Source location unavailable",
      draftNotReadyComment: "The draft API is not ready. The comment was not saved.",
      commentDraftUnconfirmed: (error) => `Comment written to the draft. Saving was not confirmed. Retry to confirm. ${error}`,
      savingComment: "Saving comment…",
      saved: "Saved",
      retryDelete: "Retry delete",
      retrySave: "Retry save",
      deletingAnnotation: "Deleting annotation…",
      deleteUnconfirmed: "Delete was not confirmed. The annotation may have been removed. Retrying confirms the same action.",
      saveUnconfirmed: (error) => `Save was not confirmed. The action may have applied. Retrying submits the same action. ${error}`,
      draftNotReadyDelete: "The draft API is not ready. The annotation was not deleted.",
      finishComment: "Finish comment",
      deleteAnnotation: "Delete annotation",
      cancel: "Cancel",
      save: "Save",
      quotedCommentDialog: "Quoted comment",
      addCommentPlaceholder: "Add a comment…",
      addCommentAria: "Add a comment",
      annotationCount: (count) => `${count} annotation${count === 1 ? "" : "s"}`,
      edit: "Edit",
      remove: "Remove",
      terminalBufferTitle: (startLine, endLine) => `Terminal · buffer ${startLine}${endLine === null ? "" : `-${endLine}`}`,
      revealSource: "Reveal source",
      editQuoteAria: (n) => `Edit quote ${n}`,
      removeQuoteAria: (n) => `Remove quote ${n}`,
      quoteAnnotationsDialog: "Quoted annotations",
      closePreview: "Close quote preview",
      sourceOffscreen: "Source is outside the visible area",
      viewAnnotationsAria: (title) => `View ${title}`,
      draftPluginClosed: "Quote plugin is disabled.",
      sourceOrReceiverSwitched: "The source or receiving chat switched. The annotation was not added.",
      composerUnresolved: "Could not determine the composer input for this host. The quote was not added.",
      selectionReceiverTaken: "This selection already has a receiving chat. Select the source again.",
      sourceOrReceiverChanged: "The source or receiving chat changed.",
      sourceForeignHost: "The source does not belong to this plugin host. The annotation was not added.",
    },
    status: {
      composerLocked: "The composer is locked or the session switched.",
      receiverIdentityChanged: "The receiving chat identity changed.",
      persistUnconfirmedRetry: "Saving the annotation was not confirmed. Retry the same action.",
      sessionSwitchedConfirm: "The session switched. Return to the original chat to confirm the annotation.",
      sessionSwitchedNotWritten: "The session switched. The annotation was not written.",
      quoteSaveUnconfirmed: "Saving the quote was not confirmed. Check the composer attachments before acting.",
      quoteKeptInDraft: "The session switched. The quote stayed in the original session draft.",
      quoteDraftFlushUnconfirmed: "The quote was added to the draft, but saving was not confirmed. Do not add it again.",
      commentNotSaved: "The session switched or the composer locked. The comment was not saved. Retry from the original session.",
      quoteGoneCommentUnwritten: "The quote was removed or sent. The comment was not written.",
      receiverSwitchedComment: "The receiving chat switched. The comment was not saved.",
      commentUnconfirmed: "Writing the comment was not confirmed. Your input is preserved. Retry.",
      commentUnconfirmedError: (error) => `Writing the comment was not confirmed. Your input is preserved. ${error}`,
      contractAmbiguous: (moduleName) => `The ${moduleName} contract in this Paseo build is unclear. Using a plain quote.`,
      draftSchemaChanged: "The Paseo draft format changed. Using a plain quote.",
      commentNotPreserved: "Paseo cannot preserve the comment in full. The quote was not modified.",
      quoteNotPreserved: "Paseo cannot preserve the quote in full. Using a plain quote.",
      draftCannotPreserve: "The Paseo draft cannot preserve the quote and comment in full. The quote was not modified.",
      draftPluginClosed: "Quote plugin is disabled.",
      draftApiNotFound: "No Paseo draft API found. Using a plain quote.",
      commentFormatUnsafe: "This quote's comment format cannot be edited safely. The original content is preserved.",
      locatorTooLong: "The source locator is too long. The annotation was not added.",
      fingerprintUnavailable: "This client cannot verify the source fingerprint. Use a secure connection to add source annotations.",
      preferenceReadError: (error) => `Could not load annotation settings. Retry in plugin settings. ${error}`,
      preferenceLoading: "Loading annotation settings. Try again shortly.",
      preferenceDisabled: (kindLabel) => `Annotation type "${kindLabel}" is disabled. Enable it in plugin settings.`,
      preferenceChanging: "Annotation settings are changing. Try again.",
    },
    source: {
      sourceFiberUnverifiable: "Cannot verify the source component.",
      sourceFiberTooDeep: "The source component hierarchy is unexpected.",
      sourceFiberTooMany: "The source component count is unexpected.",
      sourceHookStateAbnormal: "The source component state is unexpected.",
      sourceForeignHost: "The source does not belong to this plugin host.",
      sourceForeignWorkspace: "The source does not belong to this workspace.",
      sourceTabUnconfirmed: "Cannot confirm the tab the source belongs to.",
      sourceTabAmbiguous: "The tab the source belongs to is unclear.",
      sourceTabSwitched: "The source tab switched.",
      fileTabUnverifiable: "The source file tab cannot be verified.",
      multiRangeUnsupported: "Multiple disjoint code selections are not supported yet.",
      fileChangedReveal: "The file content or editor changed. The source location is unavailable.",
      markdownChangedReveal: "The Markdown preview changed. The source location is unavailable.",
      markdownOffscreen: "The Markdown source is still outside the preview viewport.",
      terminalApiAmbiguous: "The terminal selection API is unclear.",
      terminalSessionUnverifiable: "Cannot verify the terminal session.",
      terminalSessionChanged: "The terminal session changed.",
      terminalTabSwitched: "The terminal tab switched.",
      terminalSwitching: "The terminal is switching. Select the output again.",
      terminalForeignWorkspace: "The terminal does not belong to this workspace.",
      terminalSelectionTooLong: "The terminal selection is too long to verify.",
      terminalBufferChanged: "The terminal buffer or session changed. The source location is unavailable.",
      terminalVerifyFailed: "Terminal source verification failed.",
      diffCanvasChanged: "The Diff canvas API changed.",
      diffModelAmbiguous: "The Diff source model API is unclear.",
      diffCrossFileUnsupported: "Cross-file Diff selections are not supported yet.",
      diffSelectionChanged: "The Diff selection changed.",
      diffContiguousRequired: "Select contiguous Diff code lines.",
      diffTextContractChanged: "The Diff selection text contract changed.",
      diffBothSidesUnsupported: "Selections covering both sides of a Diff are not supported yet.",
      diffFileAmbiguous: "The Diff file identity is unclear.",
      diffHeaderCodeRejected: "Select Diff source code. Hunk headings cannot be added.",
      diffDiscontiguousUnsupported: "Non-contiguous Diff source lines are not supported yet.",
      diffCommitUnverifiable: "Cannot verify the Diff commit source.",
      diffCompareUnverifiable: "Cannot verify the workspace Diff comparison source.",
      diffCompareChanged: "The workspace Diff source changed.",
      diffCompareApiChanged: "The workspace Diff comparison API changed.",
      diffCompareAmbiguous: "The workspace Diff comparison source is unclear.",
      returnToWorkspace: "Return to the original workspace to reveal the source.",
      terminalUnavailable: "The terminal session or buffer changed. The source location is unavailable.",
      workspaceSwitched: "The workspace switched.",
      sourcePathUnverifiable: "The source path cannot be verified.",
      diffOpenedNoLine: "Opened the Diff. The source line location is unavailable.",
      fileOpenedUnverified: "Opened the file. The source location is unverified.",
      tabOpenFailed: "Cannot open the source tab.",
      sourceContractAmbiguous: (moduleName) => `The ${moduleName} selection API in this Paseo build cannot be verified.`,
      pluginClosed: "Annotation plugin is disabled.",
      sourceApiNotFound: "No workspace source selection API found.",
    },
    sent: {
      sentAnnotations: "Sent annotations",
      annotationsHeader: "Annotations",
      annotationsPending: "Annotations",
      annotationCount: (count) => `${count} annotation${count === 1 ? "" : "s"}`,
      copyAll: "Copy all",
      copyUnavailable: "Select the text to copy",
      copied: "Copied",
      copyFailed: "Copy failed",
    },
    side: {
      sideChatTitleFallback: "Side chat",
      thinking: "Thinking…",
      openAsTabAria: "Open the side chat as a tab",
      openAsTab: "Open as tab",
      loadingTurns: "Loading…",
      followUpPlaceholder: "Ask a follow-up…",
      sendAria: "Send to the side chat",
      send: "Send",
      mainChatUnavailable: "The main chat is not available.",
      mainChatNoWorkspace: "The main chat has no workspace.",
      sideChatTitle: (label) => `Side chat: ${label || "quote"}`,
      sideChatPanelTitle: "Side chat",
    },
    kinds: {
      chat: "Chat selections",
      file: "Files and read-only code",
      diff: "Diff selections",
      markdown: "Markdown preview",
      terminal: "Terminal output",
    },
  },
  zh: {
    composer: {
      pluginClosed: "注释插件已关闭。",
      locationUnavailable: "原文位置不可用",
      draftNotReadyComment: "草稿接口尚未就绪，评论尚未保存。",
      commentDraftUnconfirmed: (error) => `评论已写入草稿，持久保存未确认，可重试。${error}`,
      savingComment: "正在保存评论…",
      saved: "已保存",
      retryDelete: "重试删除",
      retrySave: "重试保存",
      deletingAnnotation: "正在删除注释…",
      deleteUnconfirmed: "删除结果未确认，注释可能已移除。重试会确认同一操作。",
      saveUnconfirmed: (error) => `保存结果未确认，操作可能已生效。重试会提交同一操作。${error}`,
      draftNotReadyDelete: "草稿接口尚未就绪，注释未删除。",
      finishComment: "完成评论",
      deleteAnnotation: "删除注释",
      cancel: "取消",
      save: "保存",
      quotedCommentDialog: "引用评论",
      addCommentPlaceholder: "添加评论...",
      addCommentAria: "添加评论",
      annotationCount: (count) => `${count} 条注释`,
      edit: "编辑",
      remove: "移除",
      terminalBufferTitle: (startLine, endLine) => `终端 · 缓冲区 ${startLine}${endLine === null ? "" : `-${endLine}`}`,
      revealSource: "定位原文",
      editQuoteAria: (n) => `编辑引用 ${n}`,
      removeQuoteAria: (n) => `移除引用 ${n}`,
      quoteAnnotationsDialog: "引用注释",
      closePreview: "关闭引用预览",
      sourceOffscreen: "原文在可视区域外",
      viewAnnotationsAria: (title) => `查看 ${title}`,
      draftPluginClosed: "引用插件已关闭。",
      sourceOrReceiverSwitched: "原文或接收对话已切换，注释未添加。",
      composerUnresolved: "无法确定当前主机的输入框，引用未添加。",
      selectionReceiverTaken: "此选区已指定接收对话，请重新选择原文。",
      sourceOrReceiverChanged: "原文或接收对话已变化。",
      sourceForeignHost: "原文不属于当前插件主机，注释未添加。",
    },
    status: {
      composerLocked: "输入框已锁定或会话已切换。",
      receiverIdentityChanged: "接收对话身份已变化。",
      persistUnconfirmedRetry: "注释持久保存未确认，请重试同一操作。",
      sessionSwitchedConfirm: "会话已切换，请返回原对话确认注释。",
      sessionSwitchedNotWritten: "会话已切换，注释未写入。",
      quoteSaveUnconfirmed: "引用保存结果未确认，请检查输入框附件后再操作。",
      quoteKeptInDraft: "会话已切换，引用保留在原会话的草稿中。",
      quoteDraftFlushUnconfirmed: "引用已加入草稿，持久保存未确认，请勿重复添加。",
      commentNotSaved: "会话已切换或输入框已锁定，评论尚未保存。返回原会话后可重试。",
      quoteGoneCommentUnwritten: "引用已移除或发送，评论未写入。",
      receiverSwitchedComment: "接收对话已切换，评论未保存。",
      commentUnconfirmed: "评论写入结果未确认，输入内容已保留，可重试。",
      commentUnconfirmedError: (error) => `评论写入结果未确认，输入内容已保留。${error}`,
      contractAmbiguous: (moduleName) => `当前 Paseo 的 ${moduleName} 契约不明确，使用普通引用。`,
      draftSchemaChanged: "Paseo 草稿格式已变化，使用普通引用。",
      commentNotPreserved: "Paseo 无法完整保留评论，引用未修改。",
      quoteNotPreserved: "Paseo 无法完整保留引用，使用普通引用。",
      draftCannotPreserve: "Paseo 草稿无法完整保留引用和评论，引用未修改。",
      draftPluginClosed: "引用插件已关闭。",
      draftApiNotFound: "未找到 Paseo 草稿接口，使用普通引用。",
      commentFormatUnsafe: "此引用的评论格式无法安全编辑，原内容已保留。",
      locatorTooLong: "原文定位信息过长，注释未添加。",
      fingerprintUnavailable: "当前客户端无法验证原文指纹，请使用安全连接。现在无法添加原文注释。",
      preferenceReadError: (error) => `注释设置读取失败：${error}。请在插件设置中重试。`,
      preferenceLoading: "正在读取注释设置，请稍后重试。",
      preferenceDisabled: (kindLabel) => `${kindLabel}注释已关闭，可在插件设置中开启。`,
      preferenceChanging: "注释设置正在变化，请重试。",
    },
    source: {
      sourceFiberUnverifiable: "无法验证原文组件。",
      sourceFiberTooDeep: "原文组件层级异常。",
      sourceFiberTooMany: "原文组件数量异常。",
      sourceHookStateAbnormal: "原文组件状态异常。",
      sourceForeignHost: "原文不属于当前插件主机。",
      sourceForeignWorkspace: "原文不属于当前工作区。",
      sourceTabUnconfirmed: "无法确认原文所属标签。",
      sourceTabAmbiguous: "原文所属标签不明确。",
      sourceTabSwitched: "原文标签已切换。",
      fileTabUnverifiable: "原文文件标签无法验证。",
      multiRangeUnsupported: "暂不支持多个不连续的代码选区。",
      fileChangedReveal: "文件内容或编辑器已变化，原文位置不可用。",
      markdownChangedReveal: "Markdown 预览已变化，原文位置不可用。",
      markdownOffscreen: "Markdown 原文仍在预览可见区域外。",
      terminalApiAmbiguous: "终端选择接口不明确。",
      terminalSessionUnverifiable: "无法验证终端所属会话。",
      terminalSessionChanged: "终端会话已变化。",
      terminalTabSwitched: "终端标签已切换。",
      terminalSwitching: "终端正在切换，请重新选择输出。",
      terminalForeignWorkspace: "终端不属于当前工作区。",
      terminalSelectionTooLong: "终端选区过长，无法验证定位。",
      terminalBufferChanged: "终端缓冲区或会话已变化，原文位置不可用。",
      terminalVerifyFailed: "终端原文校验失败。",
      diffCanvasChanged: "Diff 画布接口已变化。",
      diffModelAmbiguous: "Diff 原文模型接口不明确。",
      diffCrossFileUnsupported: "暂不支持跨文件 Diff 选区。",
      diffSelectionChanged: "Diff 选区已变化。",
      diffContiguousRequired: "请选择连续的 Diff 代码行。",
      diffTextContractChanged: "Diff 选区文本契约已变化。",
      diffBothSidesUnsupported: "暂不支持同时包含 Diff 两侧的选区。",
      diffFileAmbiguous: "Diff 文件身份不明确。",
      diffHeaderCodeRejected: "请选择 Diff 原文代码，区块标题无法添加。",
      diffDiscontiguousUnsupported: "暂不支持不连续的 Diff 原文行。",
      diffCommitUnverifiable: "无法验证 Diff 提交来源。",
      diffCompareUnverifiable: "无法验证工作区 Diff 比较来源。",
      diffCompareChanged: "工作区 Diff 来源已变化。",
      diffCompareApiChanged: "工作区 Diff 比较接口已变化。",
      diffCompareAmbiguous: "工作区 Diff 比较来源不明确。",
      returnToWorkspace: "请返回原工作区后定位原文。",
      terminalUnavailable: "终端会话或缓冲区已变化，原文位置不可用。",
      workspaceSwitched: "工作区已切换。",
      sourcePathUnverifiable: "原文路径无法验证。",
      diffOpenedNoLine: "已打开 Diff，原文行位置不可用。",
      fileOpenedUnverified: "已打开文件，原文位置未验证。",
      tabOpenFailed: "无法打开原文标签。",
      sourceContractAmbiguous: (moduleName) => `当前 Paseo 的 ${moduleName} 选择接口无法验证。`,
      pluginClosed: "注释插件已关闭。",
      sourceApiNotFound: "未找到工作区原文选择接口。",
    },
    sent: {
      sentAnnotations: "已发送的注释",
      annotationsHeader: "注释",
      annotationsPending: "注释",
      annotationCount: (count) => `${count} 条注释`,
      copyAll: "复制全文",
      copyUnavailable: "请选择全文复制",
      copied: "已复制",
      copyFailed: "复制失败",
    },
    side: {
      sideChatTitleFallback: "侧边聊天",
      thinking: "思考中…",
      openAsTabAria: "在标签页中打开侧边聊天",
      openAsTab: "在标签页打开",
      loadingTurns: "正在加载…",
      followUpPlaceholder: "继续提问…",
      sendAria: "发送到侧边聊天",
      send: "发送",
      mainChatUnavailable: "主对话不可用。",
      mainChatNoWorkspace: "主对话没有工作区。",
      sideChatTitle: (label) => `侧边聊天：${label || "引用"}`,
      sideChatPanelTitle: "侧边聊天",
    },
    kinds: {
      chat: "聊天选区",
      file: "文件与只读代码",
      diff: "Diff 选区",
      markdown: "Markdown 预览",
      terminal: "终端输出",
    },
  },
};
