import type { ExtendedRecordMap } from 'notion-types'

export const ROOT_PAGE_ID = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'

const BASE = {
  version: 1,
  alive: true,
  created_by_table: 'notion_user' as const,
  created_by_id: 'user-mock-id',
  last_edited_by_table: 'notion_user' as const,
  last_edited_by_id: 'user-mock-id',
  space_id: 'space-mock-id',
  created_time: 1710000000000,
  last_edited_time: 1710000000000,
}

const block = (id: string, type: string, parentId: string, parentTable: string, extra: object = {}) => ({
  role: 'reader' as const,
  value: { id, type, parent_id: parentId, parent_table: parentTable, ...BASE, ...extra },
})

export const mockRecordMap: ExtendedRecordMap = {
  block: {
    [ROOT_PAGE_ID]: block(ROOT_PAGE_ID, 'page', 'collection-mock-id', 'collection', {
      properties: { title: [['React + Notion 블로그 구축기']] },
      content: [
        'b1000001', 'b1000002', 'b1000003',
        'b1000004', 'b1000005', 'b1000006',
        'b1000007', 'b1000008', 'b1000009',
        'b1000010', 'b1000011',
      ],
    }),

    b1000001: block('b1000001', 'header', ROOT_PAGE_ID, 'block', {
      properties: { title: [['왜 Notion을 블로그로 쓰는가']] },
    }),
    b1000002: block('b1000002', 'text', ROOT_PAGE_ID, 'block', {
      properties: {
        title: [
          ['Notion은 문서 작성에 최적화된 도구입니다. '],
          ['마크다운보다 직관적이고', [['b']]],
          [', 별도의 CMS 없이도 구조화된 콘텐츠를 관리할 수 있습니다.'],
        ],
      },
    }),
    b1000003: block('b1000003', 'text', ROOT_PAGE_ID, 'block', {
      properties: {
        title: [
          ['특히 '],
          ['react-notion-x', [['c']]],
          [' 라이브러리를 활용하면 Notion의 RecordMap을 그대로 React 컴포넌트로 렌더링할 수 있어, 별도의 파싱 로직 없이 풍부한 UI를 구현할 수 있습니다.'],
        ],
      },
    }),

    b1000004: block('b1000004', 'sub_header', ROOT_PAGE_ID, 'block', {
      properties: { title: [['기술 스택']] },
    }),
    b1000005: block('b1000005', 'bulleted_list', ROOT_PAGE_ID, 'block', {
      properties: { title: [['React 19 + Vite — 빠른 개발 환경']] },
    }),
    b1000006: block('b1000006', 'bulleted_list', ROOT_PAGE_ID, 'block', {
      properties: { title: [['styled-components — CSS-in-JS 스타일링']] },
    }),
    b1000007: block('b1000007', 'bulleted_list', ROOT_PAGE_ID, 'block', {
      properties: { title: [['react-notion-x — Notion 렌더러']] },
    }),
    b1000008: block('b1000008', 'bulleted_list', ROOT_PAGE_ID, 'block', {
      properties: { title: [['TypeScript — 타입 안정성']] },
    }),

    b1000009: block('b1000009', 'sub_header', ROOT_PAGE_ID, 'block', {
      properties: { title: [['주요 구현 포인트']] },
    }),
    b1000010: block('b1000010', 'numbered_list', ROOT_PAGE_ID, 'block', {
      properties: { title: [['백엔드 API에서 RecordMap을 받아 react-notion-x로 렌더링']] },
    }),
    b1000011: block('b1000011', 'numbered_list', ROOT_PAGE_ID, 'block', {
      properties: { title: [['styled-components ThemeProvider로 라이트/다크 모드 지원']] },
    }),
  } as ExtendedRecordMap['block'],
  collection: {},
  collection_view: {},
  notion_user: {},
  collection_query: {},
  signed_urls: {},
}
