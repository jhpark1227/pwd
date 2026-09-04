/**
 * 챗봇 위젯 전용 토큰.
 *
 * light 값은 시안(개발 토큰)의 hex 를 그대로 사용한다.
 * Primary #2563EB / Primary Dark #1D4ED8 / Text #111827
 * Sub Text #6B7280 / Border #E5E7EB / Background #FFFFFF
 *
 * dark 값은 같은 역할을 유지하도록 파생시킨 값이다.
 */
export const chatbot = {
  light: {
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    onPrimary: '#FFFFFF',
    headerBg: '#2563EB',

    background: '#FFFFFF',
    text: '#111827',
    subText: '#6B7280',
    border: '#E5E7EB',

    botBubbleBg: '#F3F4F6',
    botBubbleText: '#111827',
    userBubbleBg: '#2563EB',
    userBubbleText: '#FFFFFF',

    quickReplyBg: '#FFFFFF',
    quickReplyHoverBg: '#EFF6FF',
    quickReplyBorder: '#BFDBFE',
    quickReplyText: '#2563EB',

    avatarBg: '#E0E7FF',
    avatarIcon: '#2563EB',

    tooltipBg: '#1F2937',
    tooltipText: '#FFFFFF',

    online: '#22C55E',

    launcherShadow: '0 8px 20px rgba(37, 99, 235, 0.35)',
    panelShadow: '0 16px 40px rgba(17, 24, 39, 0.16)',
    tooltipShadow: '0 6px 16px rgba(17, 24, 39, 0.24)',
  },
  dark: {
    primary: '#3B82F6',
    primaryHover: '#2563EB',
    onPrimary: '#FFFFFF',
    headerBg: '#1E40AF',

    background: '#111827',
    text: '#F3F4F6',
    subText: '#9CA3AF',
    border: '#374151',

    botBubbleBg: '#1F2937',
    botBubbleText: '#E5E7EB',
    userBubbleBg: '#3B82F6',
    userBubbleText: '#FFFFFF',

    quickReplyBg: '#111827',
    quickReplyHoverBg: '#1E293B',
    quickReplyBorder: '#1E3A8A',
    quickReplyText: '#93C5FD',

    avatarBg: '#1E3A8A',
    avatarIcon: '#BFDBFE',

    tooltipBg: '#374151',
    tooltipText: '#FFFFFF',

    online: '#22C55E',

    launcherShadow: '0 8px 20px rgba(0, 0, 0, 0.5)',
    panelShadow: '0 16px 40px rgba(0, 0, 0, 0.55)',
    tooltipShadow: '0 6px 16px rgba(0, 0, 0, 0.5)',
  },
}

export type ChatbotColors = typeof chatbot.light
