import type { Translation } from './en.tsx';

const zhHans: Translation = {
    static: {
        index_lang: 'zh-hans',
        index_dir: 'ltr',
        index_title: "AVIF TO PNG 转换器：100% 免费、无限转换、快速处理 & 无需注册 | avif-to-png.org",
        index_description: "AVIF TO PNG 提供 100% 免费、快速、无限制的 AVIF 到高质量 PNG 的转换服务，无需注册——所有处理都在您的浏览器中完成，确保隐私安全。",
        index_keywords: "AVIF 转 PNG, AVIF 转换 PNG, AVIF TO PNG 转换器, 在线 AVIF 转换器, 免费 AVIF 转 PNG, AVIF 转 PNG 工具, 批量转换 AVIF, AVIF to PNG online",
        whatIsThis: "AVIF TO PNG 是一个用户友好的在线转换器，可实现从 AVIF 到 PNG 的无缝转换，提供完全免费、无限制的转换，且无需注册。只需几次点击，即可轻松将单个或多个文件转换为高质量的 PNG。所有处理都在您的浏览器中进行，以确保 100% 的隐私。对于开发人员、设计师或任何人来说，AVIF TO PNG 都是快速、可靠且真正免费的解决方案。",
        themeToggle_title: "切换主题",
        howToGuide: {
            title: "如何使用 AVIF TO PNG？",
            subtitle: "三步轻松完成 AVIF 到 PNG 的转换",
            steps: [
                {
                    title: "添加文件",
                    description: "点击‘选择图片’按钮，或直接将您的一个或多个 AVIF 文件拖拽到 AVIF TO PNG 的上传区域。我们的工具支持批量处理，节省您的宝贵时间。"
                },
                {
                    title: "自动转换",
                    description: "文件添加后，AVIF TO PNG 的转换将自动开始。我们的引擎会以最优设置将 AVIF 转为高质量的 PNG 格式，无需复杂操作。"
                },
                {
                    title: "下载使用",
                    description: "转换完成后，您可以一键‘下载全部’，也可以在预览区单独下载每个文件。整个过程快速、流畅且完全免费。"
                }
            ]
        },
        featureDeepDive: {
            title: "为什么选择 AVIF TO PNG？",
            subtitle: "为 AVIF 转 PNG 量身打造的强大功能",
            features: [
                {
                    title: "无损质量与最佳兼容性",
                    description: "AVIF TO PNG 致力于将您的 AVIF 文件以最高标准无损转换为广泛兼容的 PNG 格式。这意味着在转换过程中，原始图片中的每一个像素细节、色彩深度和透明度信息都将得到完美保留，确保输出图像与源文件在视觉上毫无差异。同时，此转换有效解决了 AVIF 格式在许多旧版设备、操作系统以及部分应用程序中存在的兼容性障碍，从而让您的图片能够在任何环境下畅行无阻，无需担心显示问题或额外的格式转换步骤。"
                },
                {
                    title: "绝对的隐私安全",
                    description: "我们深知您的数据隐私至关重要，并将其置于首位。在 AVIF TO PNG 平台，所有图片转换操作都严格限定在您的本地浏览器环境中完成。这意味着您的原始图片文件及其任何相关数据，从始至终都不会被上传到我们的服务器，也绝不会在网络上进行传输。因此，您可以完全安心地处理任何敏感或私密的图片，彻底消除了数据泄露、未经授权访问或滥用的风险，确保您的个人信息和文件内容得到最高级别的保护。"
                },
                {
                    title: "专为效率而生的批量处理",
                    description: "为了彻底告别传统图片处理中繁琐的单文件操作模式，我们的工具在设计之初就将批量处理能力作为核心优化目标。AVIF TO PNG 允许您一次性上传并同时转换大量的 AVIF 文件，无论是单张还是多张图片，都能高效地进行处理。这一强大的批量转换功能极大地提升了您的工作效率，节省了宝贵的时间，让您能够更专注于创意和内容本身，而不是耗费精力在重复性的格式转换任务上。"
                }
            ]
        },
        useCases: {
            title: "AVIF TO PNG 的常见使用场景",
            subtitle: "了解在何种情况下，将 AVIF 转换为 PNG 是您的最佳选择。",
            cases: [
                {
                    title: "网站开发与旧版浏览器兼容",
                    content: "为确保您的网站图片在所有用户的浏览器（尤其是旧版本）上都能正常显示，开发者可以使用 AVIF TO PNG 将 AVIF 图片转换为兼容性更强的 PNG 格式作为后备方案。"
                },
                {
                    title: "图像编辑与专业设计",
                    content: "许多专业设计软件（如旧版Photoshop）可能不支持 AVIF。使用 AVIF TO PNG 将图片转为无损的 PNG 格式，是您将图片导入设计软件并开始工作流程的关键一步。"
                },
                {
                    title: "内容分享与社交媒体",
                    content: "在社交平台或聊天应用中分享图片时，PNG 是一个安全的通用格式。进行转换可以避免因 AVIF 格式不兼容而导致图片无法查看的问题。"
                },
                {
                    title: "高质量打印与数字存档",
                    content: "对于需要高质量打印或长期数字存档的图片，PNG 作为行业标准，是比新兴的 AVIF 更可靠的选择。通过转换，能确保图像数据的完整性和长久可用性。"
                }
            ]
        }
    },
    interactive: {
        store_imageDeletedNotification: "已删除图片: {fileName}",
        store_convertingImagesNotification: "正在转换 {number} 张图片，请耐心等候",
        store_conversionFailedNotification: "该图片转换失败: {fileName}",
        store_unsupportedFileTypeNotification: "有不支持的图片格式，已剔除: {fileName}",
        store_fileReadErrorNotification: "无法读取该图片，已剔除: {fileName}",
        store_reconvertingNotification: "正在重新转换图片: {fileName}",
        store_formatOptionJpg: "JPG",
        store_formatOptionPngLossless: "PNG (无损)",
        store_formatOptionWebpLossy: "WebP (有损)",
        store_formatOptionWebpLossless: "WebP (无损)",
        store_formatOptionAvifLossy: "AVIF (有损)",
        store_formatOptionAvifLossless: "AVIF (无损)",
        previewSection_title: "预览与下载",
        previewSection_downloadAllButton: "下载全部",
        previewSection_deleteAllButton: "全部删除",
        previewSection_placeholder: "暂无图片",
        previewSection_statusPending: "待转换",
        previewSection_statusConverting: "正在转换...",
        previewSection_statusFailed: "转换失败，请刷新网页重试",
        previewSection_statusCompleted: "转换完成",
        previewSection_noCompletedFilesNotification: "没有已完成转换的图片可以下载",
        previewSection_downloadStartedNotification: "开始下载 {fileCount} 个文件",
        previewSection_listEmptyNotification: "列表已经为空",
        previewSection_allDeletedNotification: "已清空所有图片",
        previewSection_zipCreationNotification: "正在创建ZIP...",
        previewSection_zipCreationWithSkipsNotification: "正在创建 ZIP: 有未完成图片，将被跳过。",
        previewSection_zipCreationErrorNotification: "在创建 ZIP 时发生了错误。",
        previewSection_waitConversionNotification: "请等待图片完成转换",
        previewSection_downloadingFileNotification: "开始下载: {fileName}",
        previewSection_originalSizeLabel: "原大小:",
        previewSection_convertedSizeLabel: "转换后:",
        previewSection_downloadTitle: "下载",
        previewSection_previewTitle: "预览",
        previewSection_deleteTitle: "删除",
        previewSection_comparisonTab: "效果对比",
        previewSection_settingsTab: "单独设置",
        previewSection_originalImageLabel: "原始图片",
        previewSection_completedImageLabel: "转换后图片",
        previewSection_formatLabel: "格式:",
        previewSection_resolutionLabel: "分辨率:",
        previewSection_viewLargerButton: "新标签页查看大图",
        previewSection_qualityLabel: "压缩质量",
        previewSection_sizeLabel: "分辨率调整",
        previewSection_outputFormatLabel: "输出格式",
        previewSection_reconvertButton: "重新转换此图片",
        globalControls_qualityLabel: "全局压缩质量",
        globalControls_qualityLabelExplanation: "此选项仅仅在目标格式为 JPG、WebP (有损)和 AVIF (有损)时生效。",
        globalControls_sizeLabel: "全局分辨率调整",
        globalControls_formatLabel: "全局输出格式",
        globalControls_reconvertAllButton: "应用并转换全部",
        globalControls_restoreDefaultsButton: "恢复默认设置",
        globalControls_noImagesNotification: "请先添加图片",
        globalControls_reconvertingAllNotification: "正在使用全局设置重新转换所有 {imageCount} 张图片",
        globalControls_restoredNotification: "全局参数已恢复为默认值",
        addSection_title: "添加图片",
        addArea_dragDropTitle: "拖放图片至此区域",
        addArea_supportedFormats: "支持 AVIF、JPG、PNG、WebP、HEIC 格式",
        addArea_selectButton: "选择图片",
        addArea_tips: "*可一次添加多张图片",
        ui_viewExplanationTitle: "了解这些选项",
    }
};

export default zhHans;