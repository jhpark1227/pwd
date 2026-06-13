import type { PostDetail } from 'src/types'
import { mockRecordMap, ROOT_PAGE_ID } from './recordMap'

export const mockPost: PostDetail = {
  id: ROOT_PAGE_ID,
  title: 'React + Notion 블로그 구축기',
  date: { start_date: '2024-03-15' },
  type: ['Post'],
  slug: 'mock-post',
  tags: ['React', 'Notion', 'TypeScript', 'Frontend'],
  category: ['개발'],
  summary: 'React와 Notion을 활용한 블로그 시스템 구축 과정을 소개합니다.',
  author: [{ id: 'user-1', name: 'junhyeok', profile_photo: undefined }],
  status: ['Public'],
  createdTime: '2024-03-15T00:00:00.000Z',
  fullWidth: false,
  thumbnail: undefined,
  recordMap: mockRecordMap,
}
